import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface HeaderProps {
	children?: ReactNode;
}

export const Header = ({ children }: HeaderProps) => (
	<header
		className="bg-primary text-primary-foreground"
		style={{ backgroundImage: "url('/counter-wrap/header-grain.webp')" }}
	>
		<div className="container flex items-center gap-3 sm:gap-6 md:gap-12 py-3">
			<Link href="/" aria-label="ركن — الصفحة الرئيسية" className="w-15 shrink-0 md:w-19">
				<Image
					src="/counter-wrap/wordmark.webp"
					width={450}
					height={366}
					sizes="(min-width: 768px) 76px, 60px"
					alt="شعار ركن"
					className="h-auto w-full"
				/>
			</Link>
			{children}
		</div>
	</header>
);
