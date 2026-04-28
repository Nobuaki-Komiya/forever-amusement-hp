import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Forever Amusement | SNSマーケティング・事業開発パートナー",
  description: "経営者・決裁者層へのSNSマーケティングに特化。総フォロワー60万人の実績を持つ代表が、戦略設計から実行まで直接コミット。すべての大人に、ワクワクを。",
  keywords: "SNSマーケティング, SNSコンサルティング, 経営者ブランディング, BtoB, TikTok, YouTube, Instagram",
  openGraph: {
    title: "Forever Amusement | SNSマーケティング・事業開発パートナー",
    description: "経営者・決裁者層へのSNSマーケティングに特化。すべての大人に、ワクワクを。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
