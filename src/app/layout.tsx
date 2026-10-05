import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { AiAssistant } from "@/features/ai-assistant";
import { AutoTranslate } from "@/shared/i18n";
import { MapDialogHost } from "@/widgets/map-card";

const inter = Inter({ subsets: ["latin", "cyrillic"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "GREAT STONE PROPERTY — Управление недвижимостью",
    template: "%s | GREAT STONE PROPERTY",
  },
  description: "Комплексное обслуживание объектов Китайско-Белорусского индустриального парка «Великий камень».",
  icons: {
    icon: "/img/all-images/Great%20Stone%20Photo/logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={inter.variable}>
      <body><AutoTranslate><div className="route-content-enter">{children}</div><AiAssistant /><MapDialogHost /></AutoTranslate></body>
    </html>
  );
}
