import type { Metadata } from "next";
import "./globals.css";
import "./layout.css";
import { texto } from "./fonts/fonts";

export const metadata: Metadata = {
  title: "Intercolegial RMC",
  description: "Acompanhe o campenato de Campinas e Região",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={texto.className}>{children}</body>
    </html>
  );
}
