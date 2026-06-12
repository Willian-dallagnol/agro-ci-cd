import type { Metadata } from "next";
import "./globals.css";

// Metadados que viram as tags <title> e <meta description> da página.
export const metadata: Metadata = {
  title: "AgroControl • CI/CD",
  description:
    "Aplicação Next.js com pipeline de CI/CD automatizada via GitHub Actions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
