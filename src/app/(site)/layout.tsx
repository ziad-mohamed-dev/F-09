import type { Metadata } from "next";
import { Suspense } from "react";
import { CafeNav, CafeNavLinks } from "@/components/layout/cafe-nav";
import { Header } from "@/components/layout/header";

export const metadata: Metadata = {
	title: {
		default: "ركن",
		template: "%s | ركن",
	},
};

const CustomerLayout = ({ children }: LayoutProps<"/">) => (
	<>
		<Header>
			<Suspense fallback={<CafeNavLinks />}>
				<CafeNav />
			</Suspense>
		</Header>
		<main className="flex flex-1 flex-col">{children}</main>
	</>
);

export default CustomerLayout;
