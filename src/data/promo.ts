import type { PromoPaywallData } from "./types";

export const promoPaywallData: PromoPaywallData = {
	type: "promo",
	brand: "SkillForge",
	tabs: [
		{ id: "premium", label: "Premium" },
		{ id: "teams", label: "Teams" },
	],
	defaultTab: "premium",
	tabContent: {
		premium: {
			price: {
				originalPrice: 27.5,
				discountedPrice: 13.75,
				currency: "USD",
				billingCycle: "annually",
			},
			features: [
				{ id: "f1", text: "Unlimited SkillForge platform access" },
				{ id: "f2", text: "Trusted by 12 million global learners" },
				{
					id: "f3",
					text: "400+ courses: Design, Code, Marketing, and more",
				},
				{ id: "f4", text: "Build real-world skills with 150+ projects" },
				{ id: "f5", text: "Earn industry-recognized Certifications" },
			],
			ctaText: "Unlock Premium",
			secondaryLinkText: "View your dashboard",
		},
		teams: {
			price: {
				originalPrice: 25.0,
				discountedPrice: 12.5,
				currency: "USD",
				billingCycle: "annually",
			},
			features: [
				{ id: "t1", text: "Everything in Premium, plus:" },
				{ id: "t2", text: "Centralized team billing and management" },
				{ id: "t3", text: "Advanced analytics and reporting dashboard" },
				{ id: "t4", text: "Custom learning paths for your organization" },
				{ id: "t5", text: "Priority onboarding and dedicated support" },
			],
			ctaText: "Unlock Teams",
			secondaryLinkText: "Contact sales",
		},
	},
	promoBanner: {
		headline: "NEW YEAR\nNEW SKILLS",
		subheadline: "50%\nOFF",
	},
	countdown: {
		targetDate: "2026-03-31T23:59:59Z",
		label: "Ends in:",
	},
	footerText: "To access the full course, you need to upgrade.",
};
