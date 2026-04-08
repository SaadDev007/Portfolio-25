import type { Metadata } from "next";
import "./globals.css";
import { BackToTop } from "../components/BacktoTop";
import { MatrixCursor } from "@/components/MatrixCursor";
import { ScrollReset } from "@/components/ScrollReset";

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
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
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
        <div className="relative flex min-h-screen w-full flex-col">
          <ScrollReset />
          <MatrixCursor />
          <BackToTop />
          {children}
        </div>
      </body>
    </html>
  );
}