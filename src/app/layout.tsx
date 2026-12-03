import type { Metadata } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const notoSansArabic = Noto_Sans_Arabic({
	subsets: ["arabic"],
	variable: "--font-noto-sans-arabic",
	display: "swap",
	fallback: ["Tahoma", "sans-serif"],
	adjustFontFallback: false,
});

export const metadata: Metadata = {
	title: "ركن",
	description: "طلب قهوة اليوم مسبقًا ومتابعة الطلبات من ركن.",
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
	return (
		<html
			lang="ar"
			dir="rtl"
			className={`${notoSansArabic.variable} antialiased`}
		>
			<body className="flex min-h-dvh flex-col">
				{children}
			</body>
		</html>
	);
};
export default RootLayout;
