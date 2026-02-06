import type { FreeWeekPaywallData } from "@/data/types";
import { Button } from "@/components/ui/Button";

export function FreeWeekPaywall({ data }: { data: FreeWeekPaywallData }) {
	return (
		<div className="w-full max-w-3xl mx-auto overflow-hidden rounded-2xl">
			{/* Banner Section */}
			<div className="bg-gradient-to-b from-purple-900/80 via-slate-900 to-slate-950 px-8 pt-12 pb-16 text-center">
				{/* Stacked Banner Text */}
				<div className="space-y-1 mb-2">
					{data.bannerLines.map((line) => (
						<div key={line} className="flex justify-center">
							<span className="inline-block bg-brand-green text-gray-900 px-4 py-1 text-5xl md:text-7xl font-black tracking-tight">
								{line}
							</span>
						</div>
					))}
					<div className="flex justify-center">
						<span className="inline-block bg-brand-green text-gray-900 px-4 py-1 text-2xl md:text-3xl font-bold">
							{data.dateRange}
						</span>
					</div>
				</div>

				{/* Tagline */}
				<div className="mt-10">
					<h2 className="text-2xl md:text-3xl font-bold text-white">
						<span className="text-brand-green">Unlimited</span> learning,{" "}
						<span className="text-brand-green">zero</span> cost
					</h2>
					<p className="text-gray-300 mt-2">{data.subtitle}</p>
				</div>

				{/* CTA */}
				<div className="mt-8">
					<Button
						variant="green"
						className="px-16 py-4 text-lg rounded-lg"
						href="#"
						target="_top"
					>
						{data.ctaText}
					</Button>
				</div>
			</div>
		</div>
	);
}
