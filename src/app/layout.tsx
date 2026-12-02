import type { Metadata } from "next";
import { Lora, Raleway } from "next/font/google";
import GooFilter from "@/components/GooFilter";
import Navbar from "@/components/Navbar";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digital Wilderness",
  description: "A studio for digital products grown at the edge of the map.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${lora.variable} ${raleway.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />
        <GooFilter />
        {children}
      </body>
    </html>
  );
}
