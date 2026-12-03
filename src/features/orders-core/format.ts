const egyptianNumber = new Intl.NumberFormat("ar-EG")
const egyptianDigits = new Intl.NumberFormat("ar-EG", { useGrouping: false })

export const formatNumber = (value: number, group = true) =>
	(group ? egyptianNumber : egyptianDigits).format(value)
