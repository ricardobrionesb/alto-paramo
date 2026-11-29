import localFont from "next/font/local";
import "./globals.css";

const serif = localFont({
  src: [
    { path: "./fonts/cormorant-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-500-italic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--fuente-serif",
});

const sans = localFont({
  src: [
    { path: "./fonts/source-sans-400.woff2", weight: "400" },
    { path: "./fonts/source-sans-600.woff2", weight: "600" },
  ],
  variable: "--fuente-sans",
});

export const metadata = {
  metadataBase: new URL("https://altoparamo.cl"),
  title: "Alto Páramo Limitada | Inversiones y Asesorías",
  description:
    "Asesorías financieras y de gestión para emprendedores y empresas en marcha, desde la Región de O'Higgins.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-CL" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
