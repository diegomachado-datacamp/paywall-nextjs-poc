"use client";

import { useState } from "react";
import type { PromoPaywallData } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { TabSwitcher } from "@/components/ui/TabSwitcher";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { FeatureList } from "@/components/ui/FeatureList";
import { PriceDisplay } from "@/components/ui/PriceDisplay";

function RocketIcon() {
	return (
		<div className="mx-auto w-12 h-12 rounded-full bg-white flex items-center justify-center -mb-6 relative z-10">
			<svg
				className="w-6 h-6 text-brand-purple"
				viewBox="0 0 24 24"
				fill="currentColor"
				aria-hidden="true"
			>
				<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
			</svg>
		</div>
	);
}

export function PromoPaywall({ data }: { data: PromoPaywallData }) {
	const [activeTab, setActiveTab] = useState(data.defaultTab);
	const content = data.tabContent[activeTab];

	return (
		<div className="w-full max-w-4xl mx-auto">
			<RocketIcon />
			<div className="bg-brand-navy rounded-2xl ring-2 ring-brand-purple/50 glow-purple overflow-hidden">
				{/* Header */}
				<div className="text-center pt-8 pb-6 px-6">
					<h2 className="text-white text-lg font-semibold mb-1">
						You&apos;ve run out of free content! Upgrade your account to
						continue learning.
					</h2>
					<p className="text-gray-400 text-sm mb-4">
						Choose between individual access or for your entire team.
					</p>
					<TabSwitcher
						tabs={data.tabs}
						activeTab={activeTab}
						onTabChange={setActiveTab}
					/>
				</div>

				{/* Content */}
				<div className="grid md:grid-cols-2 gap-0">
					{/* Left: Promo Banner */}
					<div className="bg-slate-950 p-8 flex flex-col items-center justify-center">
						<div className="flex items-center gap-4 mb-8">
							<div>
								{data.promoBanner.headline.split("\n").map((line) => (
									<p
										key={line}
										className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight italic"
									>
										{line}
									</p>
								))}
							</div>
							<div className="w-20 h-20 rounded-full bg-brand-green flex items-center justify-center flex-shrink-0">
								{data.promoBanner.subheadline.split("\n").map((line) => (
									<span
										key={line}
										className="text-lg font-black text-white block text-center leading-tight"
									>
										{line}
									</span>
								))}
							</div>
						</div>
						<CountdownTimer config={data.countdown} />
					</div>

					{/* Right: Pricing (changes with tab) */}
					<div className="bg-white rounded-tl-2xl md:rounded-tl-none rounded-tr-none p-8 flex flex-col">
						<div className="flex-1 space-y-6">
							<PriceDisplay price={content.price} />
							<FeatureList features={content.features} />
						</div>
						<div className="mt-6 space-y-3 text-center">
							<Button
								variant="primary"
								className="w-full rounded-full py-4"
								href="#"
								target="_top"
							>
								{content.ctaText}
							</Button>
							<a
								href="#"
								target="_top"
								className="block text-sm text-brand-purple hover:underline font-medium"
							>
								{content.secondaryLinkText}
							</a>
						</div>
					</div>
				</div>

				{/* Footer */}
				<div className="text-center py-4 px-6">
					<p className="text-gray-400 text-sm">{data.footerText}</p>
				</div>
			</div>
		</div>
	);
}
