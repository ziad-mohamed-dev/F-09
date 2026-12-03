"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

const navLinks = [
	{ segment: null, href: "/", label: "طلب جديد" },
	{ segment: "orders", href: "/orders", label: "تتبع الطلبات" },
] as const;

interface CafeNavLinksProps {
	activeSegment?: string | null;
}

export const CafeNavLinks = ({ activeSegment }: CafeNavLinksProps) => {
	return (
		<nav
			aria-label="التنقّل الرئيسي"
			className="flex items-center gap-5 text-sm font-bold md:gap-10 md:text-lg"
		>
			{navLinks.map(({ segment, href, label }) => {
				const isActive = activeSegment === segment;

				return (
					<Link
						key={href}
						href={href}
						aria-current={isActive ? "page" : undefined}
						className="relative inline-block whitespace-nowrap text-primary-foreground/80 aria-[current=page]:text-primary-foreground"
					>
						{label}
						{isActive && (
							<span
								aria-hidden="true"
								className="absolute inset-x-0 -bottom-1.5 h-0.5 rounded-full bg-current"
							/>
						)}
					</Link>
				);
			})}
		</nav>
	);
};

export const CafeNav = () => (
	<CafeNavLinks activeSegment={useSelectedLayoutSegment()} />
);
