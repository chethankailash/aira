import type { Metadata } from "next";
import { Dancing_Script, Nunito } from "next/font/google";
import "./globals.css";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-dancing-script",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "Aira's 1st Birthday",
  description:
    "Join us to celebrate Aira's magical 1st birthday! Sunday, 8th March 2026 at 5:00 PM",
  openGraph: {
    title: "Aira's 1st Birthday",
    description: "Our Little Fairy is Turning One!",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${dancingScript.variable} ${nunito.variable} font-nunito`}>
        {children}
      </body>
    </html>
  );
}
