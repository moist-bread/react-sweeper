import type { Metadata } from "next";
import { Roboto_Mono, Roboto_Serif } from "next/font/google";

import "./globals.css";
import "@frutiger.js/core/styles.css";

const robotoMono = Roboto_Mono({
	variable: "--font-roboto-mono",
	subsets: ["latin"],
});

const robotoSans = Roboto_Serif({
	variable: "--font-roboto-sans",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "react sweeper",
	description: "minesweeper made in React to showcase what i learnt",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${robotoMono.variable} ${robotoSans.variable} h-full antialiased`}
		>
			<head>
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1.0"
				/>
			</head>
			<body className="flex h-full min-h-full flex-col place-items-center justify-center-safe text-center font-mono">
				{children}
			</body>
		</html>
	);
}
