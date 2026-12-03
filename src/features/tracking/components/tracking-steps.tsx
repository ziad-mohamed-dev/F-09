"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/features/orders-core/format";
import { statusLabels } from "@/features/orders-core/data";
import { ORDER_STATUSES } from "@/features/orders-core/constants";
import type { OrderStatus } from "@/features/orders-core/schemas";

export const TrackingSteps = ({ status }: { status: OrderStatus }) => {
	const previousStatus = useRef(status);
	const currentStep = useRef<HTMLLIElement>(null);
	const currentIndex = ORDER_STATUSES.indexOf(status);

	useEffect(() => {
		if (previousStatus.current === status) return;
		previousStatus.current = status;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const highlight = currentStep.current?.animate(
			[{ backgroundColor: "var(--secondary)" }, { backgroundColor: "transparent" }],
			{ duration: 680, easing: "ease-out" },
		);
		return () => highlight?.cancel();
	}, [status]);

	return (
		<section aria-labelledby="tracking-steps" className="mx-4 mt-2 border-t border-dashed border-border pt-3 pb-4 min-[560px]:mx-6">
			<h3 id="tracking-steps" className="mb-2 text-sm font-extrabold text-primary">مراحل الطلب</h3>
			<ol role="list" className="isolate grid grid-cols-4 text-center">
				{ORDER_STATUSES.map((step, index) => (
					<li
						key={step}
						ref={step === status ? currentStep : undefined}
						aria-current={step === status ? "step" : undefined}
						className="relative flex min-w-0 flex-col items-center gap-1 rounded-sm px-0.5 text-[0.8125rem] leading-[1.55] text-muted-foreground not-last:after:absolute not-last:after:inset-s-1/2 not-last:after:top-[11px] not-last:after:w-full not-last:after:border-t not-last:after:border-border aria-[current=step]:font-extrabold aria-[current=step]:text-primary"
					>
						<span className={cn(
							"relative z-10 grid size-[22px] place-items-center rounded-full border bg-card font-bold leading-none tabular-nums",
							index < currentIndex && "border-border/45 bg-secondary text-primary",
							index === currentIndex && "border-primary bg-primary text-primary-foreground",
						)}>
							{formatNumber(index + 1)}
						</span>
						<span>
							{statusLabels[step]}
							{step === status && <span className="block text-xs">الحالية</span>}
							{index < currentIndex && <span className="sr-only"> مكتملة</span>}
						</span>
					</li>
				))}
			</ol>
		</section>
	);
};
