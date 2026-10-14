import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BackToTop } from "../components/BacktoTop";
import { MatrixCursor } from "@/components/MatrixCursor";
import { ScrollReset } from "@/components/ScrollReset";
import { MotionProvider } from "@/components/MotionProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SAAD ILYAS",
  description: "Saad Ilyas portfolio powered by Next.js & Sanity",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* TEMP: removed once every icon is migrated to lucide-react */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
        />
      </head>
      {/*
        overflow-x-hidden is on body via CSS, NOT on any wrapper div.
        Any overflow:hidden/auto on a parent breaks position:sticky on children.
      */}
      <body>
        <MotionProvider>
          <div className="relative flex min-h-screen w-full flex-col">
            <ScrollReset />
            <MatrixCursor />
            <BackToTop />
            {children}
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
