import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "残差ストリームの流れ｜Transformer Atlas",
  description: "Pre-Norm Transformer層で、AttentionとFFNの更新量が残差ストリームへ足し戻される流れを図解。",
  metadataBase: new URL("https://awakeningos.github.io/transformer-visual-guide/"),
  openGraph: {
    title: "残差ストリームの流れ",
    description: "H → H + A → H + A + F。Pre-Norm Transformer層を一枚で追う。",
    images: [{
      url: "https://awakeningos.github.io/transformer-visual-guide/og.png",
      width: 1200,
      height: 630,
      alt: "AttentionとFFNの更新量が残差ストリームへ足し戻される流れ",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "残差ストリームの流れ",
    description: "H → H + A → H + A + F。Pre-Norm Transformer層を一枚で追う。",
    images: ["https://awakeningos.github.io/transformer-visual-guide/og.png"],
  },
  icons: {
    icon: "https://awakeningos.github.io/transformer-visual-guide/favicon.svg",
    shortcut: "https://awakeningos.github.io/transformer-visual-guide/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}
