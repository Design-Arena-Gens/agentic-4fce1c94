import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Maths Mastery | A-Level & Further Maths",
  description:
    "Interactive A-Level and Further Maths learning hub with revision guides, concept breakdowns, and smart practice.",
  keywords: [
    "A-Level Maths",
    "A-Level Further Maths",
    "Mathematics Revision",
    "Exam Practice",
    "STEM Education"
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
