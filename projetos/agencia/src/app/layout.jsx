import { Inter } from "next/font/google";
import { Menu } from "@/components/Menu";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: { default: "Agência Ideia", template: "%s | Agência Ideia" },
  description: "Site de uma agência de marketing fictícia, com blog. Projeto de estudo em Next.js.",
};

export default function Layout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Menu />
        <main>{children}</main>
        <footer>
          <strong>Agência Ideia</strong>
          <span>Agência fictícia, projeto de estudo de Gleiber Coelho.</span>
        </footer>
      </body>
    </html>
  );
}
