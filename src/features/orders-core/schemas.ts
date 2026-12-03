import { z } from "zod"
import { ORDER_STATUSES } from "./constants"

export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const orderSchema = z.object({
	orderNumber: z.string().min(1),
	firstName: z.string().trim().min(1),
	cupQuantity: z.number().int().positive(),
	status: z.enum(ORDER_STATUSES),
	placedAt: z.number().int().positive().optional(),
})

export type Order = z.infer<typeof orderSchema>
