"use client"

import { eq, useLiveQuery } from "@tanstack/react-db"
import { ordersCollection } from "./store"

export const useTrackingOrders = () => {
	const { data, isLoading, isCrashed, isSyncError } = useLiveQuery({
		query: (q) => q.from({ o: ordersCollection }).orderBy(({ o }) => o.placedAt, "desc"),
	})
	return { orders: data ?? [], isLoading, isCrashed, isSyncError }
}

export const useOrder = (orderNumber: string) => {
	const { data, isLoading, isCrashed, isSyncError } = useLiveQuery({
		query: (q) => q.from({ o: ordersCollection }).where(({ o }) => eq(o.orderNumber, orderNumber)),
	})
	return { order: data?.[0] ?? null, isLoading, isCrashed, isSyncError }
}
