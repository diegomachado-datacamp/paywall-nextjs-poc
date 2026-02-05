import type { PriceInfo } from "@/data/types";

interface PriceDisplayProps {
	price: PriceInfo;
}

function formatPrice(amount: number, currency: string): string {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency,
		minimumFractionDigits: 2,
	}).format(amount);
}

export function PriceDisplay({ price }: PriceDisplayProps) {
	return (
		<div className="text-center">
			<p className="text-gray-400 line-through text-lg">
				{formatPrice(price.originalPrice, price.currency)}
			</p>
			<p className="text-4xl font-bold text-gray-900">
				{formatPrice(price.discountedPrice, price.currency)}
				<span className="text-base font-normal text-gray-500 ml-1">/mo</span>
			</p>
			<p className="text-sm text-gray-500 mt-1">
				Billed {price.billingCycle}
			</p>
		</div>
	);
}
