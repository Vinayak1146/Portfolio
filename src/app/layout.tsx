import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vinayak Peharkar | Software Engineer",
  description:
    "Portfolio of Vinayak Peharkar - Software Engineer, Full Stack Developer & AI Enthusiast.",
  keywords: [
    "Vinayak Peharkar",
    "Portfolio",
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Java",
    "AI",
  ],
  authors: [{ name: "Vinayak Peharkar" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.className} bg-background text-foreground antialiased`}>
        {children}
  <Toaster
    position="top-right"
    reverseOrder={false}
    toastOptions={{
      duration: 3000,
      style: {
        background: "#111827",
        color: "#fff",
        border: "1px solid #3b82f6",
      },
    }}
  />

      </body>
    </html>
  );
}