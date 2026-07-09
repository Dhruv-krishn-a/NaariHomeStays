import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

const inter = Inter({ subsets: ["latin"], variable: '--sans' });
const cormorant = Cormorant_Garamond({ 
    subsets: ["latin"], 
    weight: ['300', '400', '500', '600', '700'],
    style: ['normal', 'italic'],
    variable: '--serif' 
});

export const metadata = {
  title: "Naari Home Stay | Guest House & Luxury Homestay in Mathura",
  description: "Experience the ultimate luxury stay in Mathura. Naari Home Stay offers premium AC rooms, exquisite pure veg dining, and 24/7 support near Mathura Railway Station and Banke Bihari Temple.",
  keywords: "Naari Home Stay, Mathura homestay, luxury guest house Mathura, rooms in Mathura, hotels near Banke Bihari temple"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
      </head>
      <body className={`${inter.variable} ${cormorant.variable}`}>
        <Header />
        <main style={{ minHeight: '100vh' }}>
          {children}
        </main>
        <FloatingContact />
        <Footer />
      </body>
    </html>
  );
}
