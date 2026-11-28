# Naari Homestay — VPS Deployment & SFTP Operations Guide

This document covers how the **Naari Homestay** Next.js website (`https://naarihomestays.com`) is hosted on the VPS alongside the existing **Falcon Distributors CRM**, and how to manage restricted SFTP access, review external code edits, and manually build/deploy updates.

---

## 1. Server Architecture Overview

| Component | Details |
| :--- | :--- |
| **VPS IP** | `129.121.132.254` |
| **Website Domain** | `https://naarihomestays.com` & `https://www.naarihomestays.com` |
| **App Directory (VPS)** | `/var/www/naari-homestay` |
| **Process Manager** | PM2 (running under user `deploy`) |
| **App Port** | `3001` (`naari-homestay`) — isolated from Falcon CRM (`interior-erp` on port `3000`) |
| **Web Server / Proxy** | Nginx (`/etc/nginx/sites-available/naarihomestays.com`) |
| **SSL Certificate** | Let's Encrypt via Certbot (auto-renews via systemd timer) |

---

## 2. Restricted SFTP Access (External Developers / Asiatech)

A dedicated, chroot-jailed SFTP user (`asiatech`) is configured in `/etc/ssh/sshd_config.d/90-asiatech-sftp.conf` so external developers can edit website files without accessing SSH or seeing any other projects on the VPS.

### Connection Details
* **Protocol:** `SFTP` (FileZilla, WinSCP, Cyberduck, VS Code SFTP)
* **Host:** `129.121.132.254`
* **Port:** `22`
* **Username:** `asiatech`
* **Remote Root:** `/` (locked inside `/var/www/naari-homestay`)

### Security Boundaries
* **SSH Terminal Disabled:** `ForceCommand internal-sftp` rejects SSH shell logins.
* **Chroot Jail:** `ChrootDirectory /var/www/naari-homestay` prevents browsing `/var/www/interior-erp`, `/var/www/falcon-erp`, databases, or system directories.
* **Editable Paths:** `src/`, `public/`, `next.config.mjs`, `package.json` (shared group `naari-dev` with umask `0002`).
* **Protected Paths:** `.git/`, `.next/`, `node_modules/` are owned by `deploy:deploy`.

### Managing the SFTP Account (Run as `root` on VPS)
* **Change/Reset Password:**
  ```bash
  passwd asiatech
  ```
* **Temporarily Disable SFTP Access:**
  ```bash
  usermod -L asiatech
  ```
* **Re-enable SFTP Access:**
  ```bash
  usermod -U asiatech
  ```
* **Permanently Remove SFTP Access:**
  ```bash
  userdel asiatech
  rm -f /etc/ssh/sshd_config.d/90-asiatech-sftp.conf
  systemctl reload ssh
  ```

---

## 3. Checking If & What Was Edited

Because Next.js requires a build step, SFTP uploads **do not** go live until you manually build and reload PM2. A Git baseline is initialized in `/var/www/naari-homestay` so you can inspect every change first.

### Inspect Changed Files & Line-by-Line Diff
```bash
cd /var/www/naari-homestay && git status -s && git diff
```

### View SFTP Login & File Transfer Logs
```bash
grep asiatech /var/log/auth.log | tail -n 30
```

---

## 4. Manually Building & Publishing Changes

Once you have reviewed and approved the changes on the VPS, run:

```bash
su - deploy -c "cd /var/www/naari-homestay && npm run build && pm2 reload naari-homestay"
```

*(If `package.json` was modified, run `npm install` before `npm run build`.)*

### Save Approved Changes as the New Baseline
After building, commit the approved state so future edits are tracked cleanly from that point:

```bash
su - deploy -c "cd /var/www/naari-homestay && git add -A && git commit -m 'Approved update'"
```

---

## 5. Deploying From Local Machine

To push local edits from this workspace to the VPS:

```bash
rsync -avz --exclude='.git' --exclude='node_modules' --exclude='.next' ./src/ root@129.121.132.254:/var/www/naari-homestay/src/
ssh root@129.121.132.254 "chown -R deploy:naari-dev /var/www/naari-homestay/src && su - deploy -c 'cd /var/www/naari-homestay && npm run build && pm2 reload naari-homestay'"
```

---

## 6. Quick Health & Status Checks

```bash
# Check PM2 processes (both interior-erp and naari-homestay)
su - deploy -c "pm2 list"

# Check Nginx config and SSL certificates
nginx -t
certbot certificates
```
