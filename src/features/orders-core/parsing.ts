import { MIN_CUP_QUANTITY } from "./constants"
import { MAX_CUP_QUANTITY } from "./pricing"

export const parseFirstName = (value: string) => value.trim() || null

export const parseCupQuantity = (value: string) => {
	const digits = value.trim().replace(/[٠-٩۰-۹]/g, (digit) =>
		String(digit.charCodeAt(0) & 15),
	)
	const quantity = Number(digits)

	return /^[0-9]+$/.test(digits) &&
		Number.isSafeInteger(quantity) &&
		quantity >= MIN_CUP_QUANTITY &&
		quantity <= MAX_CUP_QUANTITY
		? quantity
		: null
}
