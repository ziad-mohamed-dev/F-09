"use client"

import { createCollection, localStorageCollectionOptions } from "@tanstack/react-db"
import { ORDER_STORAGE_KEY, ORDER_STATUSES } from "./constants"
import { orderSchema } from "./schemas"
import type { Order, OrderStatus } from "./schemas"
import { parseCupQuantity, parseFirstName } from "./parsing"

export const ordersCollection = createCollection(
	localStorageCollectionOptions({
		id: "orders",
		storageKey: ORDER_STORAGE_KEY,
		getKey: (order: Order) => order.orderNumber,
		schema: orderSchema,
	}),
)

type OrderErrors = Partial<Record<"firstName" | "cupQuantity", true>>

export const placeOrder = (input: { firstName: string; cupQuantity: string }) => {
	const firstName = parseFirstName(input.firstName)
	const cupQuantity = parseCupQuantity(input.cupQuantity)

	if (!firstName || cupQuantity === null) {
		const errors: OrderErrors = {}
		if (!firstName) errors.firstName = true
		if (cupQuantity === null) errors.cupQuantity = true
		return { kind: "invalid", errors } as const
	}

	try {
		let orderNumber: string
		do {
			orderNumber = crypto.getRandomValues(new Uint32Array(1))[0]
				.toString(16)
				.padStart(8, "0")
				.toUpperCase()
		} while (ordersCollection.get(orderNumber) !== undefined)

		let maxPlacedAt = 0
		for (const order of ordersCollection.values()) {
			if ((order.placedAt ?? 0) > maxPlacedAt) maxPlacedAt = order.placedAt ?? 0
		}
		const placedAt = Math.max(Date.now(), maxPlacedAt + 1)

		ordersCollection.insert({ orderNumber, firstName, cupQuantity, status: "new", placedAt })
		return { kind: "placed", orderNumber } as const
	} catch {
		return { kind: "unavailable" } as const
	}
}

export const advanceOrder = async (orderNumber: string, expectedStatus: OrderStatus) => {
	try {
		return await navigator.locks.request(`${ORDER_STORAGE_KEY}:${orderNumber}`, () => {
			const order = ordersCollection.get(orderNumber)
			if (!order) return { kind: "unavailable" } as const
			const nextStatus = ORDER_STATUSES[ORDER_STATUSES.indexOf(order.status) + 1]
			if (order.status !== expectedStatus || !nextStatus) return { kind: "stale" } as const
			ordersCollection.update(orderNumber, (draft) => { draft.status = nextStatus })
			return { kind: "advanced" } as const
		})
	} catch {
		return { kind: "unavailable" } as const
	}
}
