import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "تتبع الطلبات",
	description: "تابع طلبات قهوة اليوم وحالة تحضيرها واستلامها من ركن.",
};

const OrdersLayout = ({ children }: LayoutProps<"/orders">) => (
	<div className="mx-auto w-full max-w-xl">
		{children}
	</div>
);

export default OrdersLayout;
