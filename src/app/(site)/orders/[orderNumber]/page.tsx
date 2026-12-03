"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense, use } from "react";
import { buttonVariants } from "@/components/ui/button";
import { formatNumber } from "@/features/orders-core/format";
import { statusLabels } from "@/features/orders-core/data";
import {
	TrackingLoading,
	TrackingNotice,
	TrackingStorageError,
} from "@/features/tracking/components/tracking-notices";
import { useOrder } from "@/features/orders-core/hooks";
import { TrackingSteps } from "@/features/tracking/components/tracking-steps";
import { cn } from "@/lib/utils";

const OrderReceipt = ({ params }: Pick<PageProps<"/orders/[orderNumber]">, "params">) => {
	const { orderNumber } = use(params);
	const { order, isLoading, isCrashed } = useOrder(orderNumber);

	if (isLoading) return <TrackingLoading />;
	if (isCrashed) return <TrackingStorageError />;
	if (!order) return <TrackingNotice message="لم نجد هذا الطلب في هذا المتصفح." />;

	const fields = [
		{
			label: order.status === "collected" ? "رقم الطلب" : "رقم الطلب للاستلام",
			value: <bdi dir="ltr" className="tracking-wide tabular-nums">{order.orderNumber}</bdi>,
			pickup: true,
		},
		{ label: "الاسم الأول", value: <bdi>{order.firstName}</bdi> },
		{ label: "عدد الأكواب", value: <bdi>{formatNumber(order.cupQuantity)}</bdi> },
	];

	return (
		<section aria-labelledby="order-details" className="rounded-lg border border-border/45 bg-card leading-[1.65] text-card-foreground">
			<header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-t-[calc(var(--radius-lg)-1px)] border-b border-border/45 bg-secondary px-4 py-3 text-secondary-foreground min-[560px]:px-6">
				<h2 id="order-details" className="font-extrabold text-primary">تفاصيل الطلب</h2>
				<dl className="flex flex-wrap items-baseline gap-x-2">
					<dt className="text-[0.8125rem] font-semibold text-muted-foreground">حالة الطلب</dt>
					<dd className="text-sm font-extrabold text-primary" aria-live="polite" aria-atomic="true">
						{statusLabels[order.status]}
					</dd>
				</dl>
			</header>
			<dl className="px-4 min-[560px]:px-6">
				{fields.map(({ label, value, pickup }) => (
					<div key={label} className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-baseline gap-2 py-2 not-first:border-t not-first:border-border/45">
						<dt className="text-[0.8125rem] font-semibold text-muted-foreground">{label}</dt>
						<dd className={cn("text-end font-bold wrap-anywhere", pickup && "text-lg text-primary")}>{value}</dd>
					</div>
				))}
			</dl>
			<TrackingSteps key={order.orderNumber} status={order.status} />
		</section>
	);
};

const OrderPage = ({ params }: PageProps<"/orders/[orderNumber]">) => (
	<div className="mx-auto max-w-[35rem] px-4 pt-5 pb-6 min-[560px]:px-6 min-[560px]:py-8">
		<div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
			<h1 className="text-2xl leading-[1.45] font-extrabold text-primary min-[560px]:text-3xl">تتبع الطلبات</h1>
			<Link
				href="/orders"
				className={buttonVariants({
					variant: "link",
					size: "lg",
					className: "min-h-11 px-0! underline motion-reduce:transition-none",
				})}
			>
				<ArrowLeft aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
				كل الطلبات
			</Link>
		</div>
		<Suspense fallback={<TrackingLoading />}>
			<OrderReceipt params={params} />
		</Suspense>
	</div>
);

export default OrderPage;
