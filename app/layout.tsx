import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "たろう｜自己紹介",
  description: "中部大学 工学部 情報工学科 2年 たろうの自己紹介サイトです。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
