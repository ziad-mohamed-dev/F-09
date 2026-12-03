import type { Metadata } from "next";
import { StaffQueue } from "@/features/staff/components/staff-queue";

const staffTitle = "إدارة الطلبات";

export const metadata: Metadata = { title: `${staffTitle} | ركن` };

const StaffPage = () => (
	<div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:gap-8 md:px-8 md:py-12">
		<h1 id="staff-heading" className="text-center text-3xl leading-snug font-extrabold text-primary md:text-4xl">
			{staffTitle}
		</h1>
		<section aria-labelledby="staff-heading">
			<StaffQueue />
		</section>
	</div>
);

export default StaffPage;
