import { Check, CheckCheck, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import { statusLabels } from "../data"
import type { OrderStatus } from "../schemas"

const statusStyles = {
	new: "border-[oklch(0.70027_0.03327_67.239)] bg-[oklch(0.92848_0.01598_73.675)] text-[oklch(0.36450_0.02486_54.492)]",
	preparing: "border-[oklch(0.70265_0.07626_78.976)] bg-[oklch(0.92458_0.04482_82.601)] text-[oklch(0.39582_0.06435_74.280)]",
	ready: "border-[oklch(0.68773_0.04785_137.071)] bg-[oklch(0.92282_0.02340_131.152)] text-[oklch(0.39038_0.05268_148.097)]",
	collected: "border-[oklch(0.701_0.026_329)] bg-[oklch(0.905_0.017_327)] text-[oklch(0.395_0.035_332)]",
} satisfies Record<OrderStatus, string>

const statusIcons = { new: null, preparing: Clock, ready: Check, collected: CheckCheck }

export const OrderStatusBadge = ({ status, className }: { status: OrderStatus; className?: string }) => {
	const Icon = statusIcons[status]

	return (
		<span
			className={cn(
				"inline-flex w-[8.5em] items-center justify-center gap-[5px] rounded-md border px-2 py-px text-[0.8125rem]/[1.65] font-[750] whitespace-nowrap",
				statusStyles[status],
				className,
			)}
			aria-live="polite"
			aria-atomic="true"
		>
			{Icon ? (
				<Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.8} />
			) : (
				<svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24">
					<circle cx="12" cy="12" r="3.75" fill="currentColor" />
				</svg>
			)}
			<span className="sr-only">الحالة: </span>
			{statusLabels[status]}
		</span>
	)
}
