import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "💕 ספיד דייט - אפליקציית הכרויות",
  description: "אפליקציית ספיד דייט עם שיחות וידאו",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
