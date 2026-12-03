import { coffeeOfTheDay } from "./data"

export const MAX_CUP_QUANTITY = Math.floor(Number.MAX_SAFE_INTEGER / coffeeOfTheDay.pricePerCup)

export const orderTotal = (cupQuantity: number) => cupQuantity * coffeeOfTheDay.pricePerCup
