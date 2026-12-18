import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const sourceRoot = process.argv[2] || '/run/media/dhruv/Files/NaariHomeStay';
const projectRoot = process.cwd();
const publicRoot = path.join(projectRoot, 'public');
const imageRoot = path.join(publicRoot, 'images');
const videoRoot = path.join(publicRoot, 'videos', 'reels');
const dataRoot = path.join(projectRoot, 'src', 'data');

const folders = [
    ['kind deluxe', 'king-deluxe', 10],
    ['family suite', 'family-suite', 10],
    ['couple bedroom', 'couples-deluxe', 10],
    ['twin bedroom', 'twin-bedroom', 10],
    ['Apartment style', 'apartment-style', 10],
    ['family vacation', 'family-vacation-suite', 10],
    ['Grand bedroom', 'grand-bedroom', 8],
    ['outside image', 'exterior', 14],
];

const imageExts = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const videoExts = new Set(['.mp4', '.mov', '.m4v', '.webm']);
const mkdir = (dir) => fs.mkdirSync(dir, { recursive: true });
// Use a fast media signature rather than reading multi-gigabyte source files into memory.
// The source folder contains repeated exports with matching byte size and dimensions.
const hashFile = (file, meta = null) => {
    const stat = fs.statSync(file);
    const shape = meta ? `${meta.width}x${meta.height}` : '';
    return crypto.createHash('sha1').update(`${stat.size}:${shape}`).digest('hex').slice(0, 12);
};
const filesIn = (dir, extensions) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return filesIn(full, extensions);
    return extensions.has(path.extname(entry.name).toLowerCase()) ? [full] : [];
});
const identify = (file) => {
    try {
        const [width, height] = execFileSync('identify', ['-format', '%w %h', file], { encoding: 'utf8' }).trim().split(/\s+/).map(Number);
        return { width, height, area: width * height };
    } catch {
        return { width: 0, height: 0, area: 0 };
    }
};
const videoMeta = (file) => {
    try {
        const raw = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,duration', '-of', 'csv=p=0', file], { encoding: 'utf8' }).trim().split(',');
        return { width: Number(raw[0]), height: Number(raw[1]), duration: Number(raw[2]) || 0 };
    } catch {
        return { width: 0, height: 0, duration: 0 };
    }
};

mkdir(videoRoot);

const imageManifest = {};
const seenHashes = new Map();
for (const [folder, slug, limit] of folders) {
    const dir = path.join(sourceRoot, folder);
    const candidates = filesIn(dir, imageExts)
        .map((file) => ({ file, size: fs.statSync(file).size }))
        .sort((a, b) => b.size - a.size || a.file.localeCompare(b.file))
        .map((item) => ({ ...item, hash: hashFile(item.file) }));

    const selected = [];
    for (const candidate of candidates) {
        if (selected.length >= limit) break;
        if (selected.some((item) => item.hash === candidate.hash)) continue;
        selected.push({ ...candidate, meta: identify(candidate.file) });
    }

    imageManifest[slug] = selected.map((item, index) => {
        const imageDir = slug === 'exterior'
            ? path.join(imageRoot, 'exterior')
            : path.join(imageRoot, 'rooms', slug);
        mkdir(imageDir);
        const prefix = slug === 'exterior' ? 'site-' : '';
        const base = `${prefix}${String(index + 1).padStart(2, '0')}`;
        const webp = path.join(imageDir, `${base}.webp`);
        const avif = path.join(imageDir, `${base}.avif`);
        if (!fs.existsSync(webp)) execFileSync('magick', [item.file, '-auto-orient', '-strip', '-quality', '96', '-define', 'webp:method=6', webp]);
        if (!fs.existsSync(avif)) execFileSync('magick', [item.file, '-auto-orient', '-strip', '-quality', '90', '-define', 'heic:speed=6', avif]);
        const publicPath = slug === 'exterior' ? `/images/exterior/${path.basename(webp)}` : `/images/rooms/${slug}/${path.basename(webp)}`;
        const avifPath = slug === 'exterior' ? `/images/exterior/${path.basename(avif)}` : `/images/rooms/${slug}/${path.basename(avif)}`;
        seenHashes.set(item.hash, { file: item.file, webp: publicPath, avif: avifPath, width: item.meta.width, height: item.meta.height });
        return { src: publicPath, avif: avifPath, width: item.meta.width, height: item.meta.height, source: path.relative(sourceRoot, item.file) };
    });
}

const reelCandidates = [];
for (const [folder, slug] of folders) {
    const dir = path.join(sourceRoot, folder);
    filesIn(dir, videoExts).forEach((file) => {
        const meta = videoMeta(file);
        if (meta.duration > 0 && meta.duration <= 28) reelCandidates.push({ file, slug, meta, hash: hashFile(file, meta) });
    });
}
const uniqueReels = [];
const reelHashes = new Set();
for (const item of reelCandidates.sort((a, b) => a.meta.duration - b.meta.duration || a.file.localeCompare(b.file))) {
    if (reelHashes.has(item.hash)) continue;
    reelHashes.add(item.hash);
    uniqueReels.push(item);
}
const selectedReels = [];
const usedFolders = new Set();
for (const item of uniqueReels) {
    if (selectedReels.length >= 12) break;
    if (usedFolders.has(item.slug)) continue;
    usedFolders.add(item.slug);
    selectedReels.push(item);
}
for (const item of uniqueReels) {
    if (selectedReels.length >= 12) break;
    if (!selectedReels.includes(item)) selectedReels.push(item);
}

const reels = selectedReels.map((item, index) => {
    const base = String(index + 1).padStart(2, '0');
    const mp4 = path.join(videoRoot, `${base}.mp4`);
    const webm = path.join(videoRoot, `${base}.webm`);
    if (!fs.existsSync(mp4)) execFileSync('ffmpeg', ['-y', '-i', item.file, '-vf', 'scale=720:-2:force_original_aspect_ratio=decrease,pad=720:720:(ow-iw)/2:(oh-ih)/2:color=black', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-movflags', '+faststart', '-an', mp4], { stdio: 'ignore' });
    if (!fs.existsSync(webm)) execFileSync('ffmpeg', ['-y', '-i', item.file, '-vf', 'scale=720:-2:force_original_aspect_ratio=decrease,pad=720:720:(ow-iw)/2:(oh-ih)/2:color=black', '-c:v', 'libvpx-vp9', '-crf', '34', '-b:v', '0', '-an', webm], { stdio: 'ignore' });
    return { src: `/videos/reels/${path.basename(mp4)}`, webm: `/videos/reels/${path.basename(webm)}`, category: item.slug, duration: item.meta.duration, source: path.relative(sourceRoot, item.file) };
});

const output = `// Generated from the archived NaariHomeStay media folder.\nexport const PROPERTY_MEDIA = ${JSON.stringify({ images: imageManifest, reels }, null, 2)};\n`;
fs.writeFileSync(path.join(dataRoot, 'propertyMedia.js'), output);
console.log(`Generated ${Object.values(imageManifest).flat().length} image pairs and ${reels.length} reel pairs.`);
