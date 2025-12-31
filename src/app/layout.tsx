import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

export const metadata = {
	title: "New Year Greeting Card 🎊",
	description: "Create and share a personalised New Year greeting 🎉",
	icons: {
		icon: "/favicon.ico",
	},
  openGraph: {
    title: "Happy New Year 🎉",
    description: "A personal New Year greeting made just for you",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Happy New Year Greeting Card",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy New Year 🎉",
    description: "A personal New Year greeting made just for you",
    images: ["/og.png"],
  },
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
