
import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
<<<<<<< HEAD
=======
import Header from "@/components/common/Header";
>>>>>>> 76825e9 (Frontend Home Page Section 3)
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MB Design Studio | Premium Furniture & Interior Design",
  description:
    "Discover premium furniture, beautiful interiors and custom design solutions with MB Design Studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dmSans.variable}`}>
<<<<<<< HEAD
=======
        <Header />
>>>>>>> 76825e9 (Frontend Home Page Section 3)
        {children}
      </body>
    </html>
  );
}
