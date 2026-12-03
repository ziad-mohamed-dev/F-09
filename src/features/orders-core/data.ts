import type { OrderStatus } from "./schemas"

export const coffeeOfTheDay = {
	title: "قهوة اليوم",
	availability: "متوفّرة بكمية محدودة",
	pricePerCup: 85,
	priceNote: "سعر تجريبي",
} as const

export const statusLabels = {
	new: "جديد",
	preparing: "قيد التحضير",
	ready: "جاهز",
	collected: "تم الاستلام",
} satisfies Record<OrderStatus, string>
