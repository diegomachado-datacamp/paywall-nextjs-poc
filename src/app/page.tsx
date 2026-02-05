import { PaywallPreviewCard } from "@/components/preview/PaywallPreviewCard";

const paywalls = [
	{
		title: "Promo Paywall",
		path: "/paywall/promo",
		description: "Dark theme with countdown timer and 50% off promotion",
	},
	{
		title: "Regular Paywall",
		path: "/paywall/regular",
		description: "Clean white upgrade prompt with device mockup",
	},
	{
		title: "Free Week Paywall",
		path: "/paywall/free_week",
		description: "Dark theme with bold free access week announcement",
	},
];

export default function HomePage() {
	return (
		<div className="min-h-screen bg-gray-100 p-8">
			<header className="max-w-6xl mx-auto mb-8">
				<h1 className="text-3xl font-bold text-gray-900">
					SkillForge Paywall POC
				</h1>
				<p className="text-gray-600 mt-2">
					Preview all paywall variants below. Each iframe loads the standalone
					paywall route.
				</p>
			</header>
			<div className="max-w-6xl mx-auto space-y-12">
				{paywalls.map((pw) => (
					<PaywallPreviewCard key={pw.path} {...pw} />
				))}
			</div>
		</div>
	);
}
