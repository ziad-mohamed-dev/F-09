import { Header } from "@/components/layout/header";

const StaffLayout = ({ children }: LayoutProps<"/">) => (
	<>
		<Header />
		<main className="flex flex-1 flex-col">{children}</main>
	</>
);

export default StaffLayout;
