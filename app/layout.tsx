import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Super Intelligent AI - Powered by OpenAI",
  description: "Advanced AI chatbot with structured outputs, sentiment analysis, and intelligent insights",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
