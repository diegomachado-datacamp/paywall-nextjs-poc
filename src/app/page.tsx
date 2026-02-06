import { PaywallPreviewCard } from "@/components/preview/PaywallPreviewCard";

const paywalls = [
	{
		title: "Promo Paywall (EN)",
		path: "/paywall/promo",
		description: "Dark theme with countdown timer and 50% off promotion",
	},
	{
		title: "Promo Paywall (PT)",
		path: "/paywall/promo?locale=pt",
		description: "Same promo paywall rendered in Portuguese via ?locale=pt",
	},
	{
		title: "Regular Paywall (EN)",
		path: "/paywall/regular",
		description: "Clean white upgrade prompt with device mockup",
	},
	{
		title: "Regular Paywall (PT)",
		path: "/paywall/regular?locale=pt",
		description: "Same regular paywall rendered in Portuguese via ?locale=pt",
	},
	{
		title: "Free Week Paywall (EN)",
		path: "/paywall/free_week",
		description: "Dark theme with bold free access week announcement",
	},
	{
		title: "Free Week Paywall (PT)",
		path: "/paywall/free_week?locale=pt",
		description:
			"Same free week paywall rendered in Portuguese via ?locale=pt",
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
					paywall route. Add <code className="bg-gray-200 px-1 rounded text-sm">?locale=pt</code> to any URL for Portuguese.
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
