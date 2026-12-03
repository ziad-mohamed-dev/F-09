"use client";

import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { OrderStatusBadge } from "@/features/orders-core/components/order-status-badge";
import { formatNumber } from "@/features/orders-core/format";
import {
	TrackingLoading,
	TrackingNotice,
	TrackingStorageError,
} from "@/features/tracking/components/tracking-notices";
import { useTrackingOrders } from "@/features/orders-core/hooks";

const OrderList = () => {
	const { orders, isLoading, isCrashed } = useTrackingOrders();

	if (isLoading) return <TrackingLoading />;
	if (isCrashed) return <TrackingStorageError />;
	if (orders.length === 0) {
		return (
			<TrackingNotice
				message="لا توجد طلبات بعد في هذا المتصفح."
				action={
					<Link
						href="/"
						className={buttonVariants({ size: "lg", className: "min-h-11 motion-reduce:transition-none" })}
					>
						طلب جديد
					</Link>
				}
			/>
		);
	}

	return (
		<ol role="list" className="grid grid-cols-1 gap-2.5">
			{orders.map(({ orderNumber, cupQuantity, status }) => (
				<li key={orderNumber} className="min-w-0">
					<Link
						href={`/orders/${encodeURIComponent(orderNumber)}`}
						className="grid min-h-16 touch-manipulation grid-cols-[minmax(0,1fr)_auto_1rem] items-center gap-x-2 gap-y-0.5 rounded-lg border border-[color:color-mix(in_oklab,var(--border)_56%,var(--card))] bg-card px-2.5 py-2 leading-[1.45] text-card-foreground [grid-template-areas:'number_status_arrow'_'cups_status_arrow'] hover:border-border hover:bg-[color-mix(in_oklab,var(--card)_70%,white)] focus-visible:-outline-offset-3 focus-visible:outline-ring active:border-border active:bg-accent min-[440px]:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)_minmax(min-content,1fr)_1rem] min-[440px]:gap-3 min-[440px]:px-4 min-[440px]:py-3 min-[440px]:[grid-template-areas:'number_cups_status_arrow']"
					>
						<span className="sr-only">رقم الطلب: </span>
						<bdi dir="ltr" className="justify-self-start wrap-anywhere text-lg/[1.45] font-[850] text-primary tabular-nums [grid-area:number]">
							{orderNumber}
						</bdi>
						<span className="wrap-anywhere text-[0.8125rem]/[1.45] text-muted-foreground [grid-area:cups]">
							عدد الأكواب: <bdi className="font-[750] text-foreground tabular-nums">{formatNumber(cupQuantity)}</bdi>
						</span>
						<OrderStatusBadge status={status} className="justify-self-end [grid-area:status]" />
						<ChevronLeft aria-hidden="true" className="size-4 justify-self-end text-primary [grid-area:arrow]" strokeWidth={1.8} />
					</Link>
				</li>
			))}
		</ol>
	);
};

const OrdersPage = () => (
	<div className="px-6 py-12">
		<h1 className="mb-6 text-3xl font-extrabold text-primary">تتبع الطلبات</h1>
		<OrderList />
	</div>
);

export default OrdersPage;
