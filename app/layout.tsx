import type { Metadata } from "next";
import "./globals.css";
import { SolanaWalletProvider } from "@/components/WalletProvider";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "HILO - Higher Lower Game",
  description: "A Solana-based recreation of the Higher Lower Game with token rewards and competitions",
  keywords: ["solana", "game", "blockchain", "crypto", "higher", "lower", "token"],
  authors: [{ name: "HILO Team" }],
  openGraph: {
    title: "HILO - Higher Lower Game",
    description: "Play the Higher Lower Game and earn HILO tokens on Solana",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased ocean-bg min-h-screen">
        <AnimatedBackground />
        <SolanaWalletProvider>
          {children}
          <Toaster position="top-right" />
        </SolanaWalletProvider>
      </body>
    </html>
  );
}