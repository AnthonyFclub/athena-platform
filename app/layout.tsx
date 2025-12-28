import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Master Lashes - Cursos de Extensiones de Pestañas Online",
  description: "Aprende extensiones de pestañas con Tania Bravo. Cursos online y presenciales desde técnicas clásicas hasta volumen ruso. Conviértete en Lash Artist profesional.",
  keywords: ["cursos de pestañas", "extensiones de pestañas", "lash artist", "volumen ruso", "lash lifting", "Master Lashes", "Tania Bravo"],
  authors: [{ name: "Tania Bravo - Master Lashes" }],
  openGraph: {
    title: "Master Lashes - Cursos de Extensiones de Pestañas Online",
    description: "Aprende extensiones de pestañas con Tania Bravo. Cursos online y presenciales desde técnicas clásicas hasta volumen ruso.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className={`${montserrat.className} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
