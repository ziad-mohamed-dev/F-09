import { formatNumber } from "../format"

export const Price = ({ amount }: { amount: number }) => (
	<bdi className="whitespace-nowrap">
		<span className="font-extrabold text-primary">{formatNumber(amount)}</span> ج.م.
	</bdi>
)
