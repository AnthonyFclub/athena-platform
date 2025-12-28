import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "ATHENA - Academia de Extensiones de Pestañas Online | Cursos Profesionales",
  description: "Aprende extensiones de pestañas profesionales a tu ritmo con ATHENA. Cursos online de técnica clásica, volumen ruso, lash lifting y más. Conviértete en lash artist certificada.",
  keywords: ["cursos de pestañas", "extensiones de pestañas", "lash artist", "volumen ruso", "lash lifting", "academia de pestañas online"],
  authors: [{ name: "ATHENA Academia" }],
  openGraph: {
    title: "ATHENA - Academia de Extensiones de Pestañas Online",
    description: "Cursos profesionales de extensiones de pestañas online. Aprende a tu ritmo con acceso de por vida.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
