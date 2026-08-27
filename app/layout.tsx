import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "B2B E-Commerce App",
  description: "B2B E-Commerce Application",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}