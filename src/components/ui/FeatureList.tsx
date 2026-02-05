import type { Feature } from "@/data/types";

interface FeatureListProps {
	features: Feature[];
}

function CheckIcon() {
	return (
		<svg
			className="h-5 w-5 text-brand-green flex-shrink-0"
			viewBox="0 0 20 20"
			fill="none"
			aria-hidden="true"
		>
			<path
				d="M10 18a8 8 0 100-16 8 8 0 000 16z"
				fill="currentColor"
				opacity="0.2"
			/>
			<path
				d="M10 18a8 8 0 100-16 8 8 0 000 16z"
				stroke="currentColor"
				strokeWidth="1.5"
			/>
			<path
				d="M6.5 10l2.5 2.5 5-5"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

export function FeatureList({ features }: FeatureListProps) {
	return (
		<ul className="space-y-3">
			{features.map((feature) => (
				<li key={feature.id} className="flex items-center gap-3">
					<CheckIcon />
					<span className="text-sm text-gray-700">{feature.text}</span>
				</li>
			))}
		</ul>
	);
}
