export interface Feature {
	id: string;
	text: string;
}

export interface PriceInfo {
	originalPrice: number;
	discountedPrice: number;
	currency: string;
	billingCycle: "monthly" | "annually";
}

export interface CountdownConfig {
	targetDate: string;
	label: string;
}

export interface TabContent {
	price: PriceInfo;
	features: Feature[];
	ctaText: string;
	secondaryLinkText: string;
}

export interface PromoPaywallData {
	type: "promo";
	brand: string;
	tabs: { id: string; label: string }[];
	defaultTab: string;
	tabContent: Record<string, TabContent>;
	promoBanner: {
		headline: string;
		subheadline: string;
	};
	countdown: CountdownConfig;
	footerText: string;
}

export interface RegularPaywallData {
	type: "regular";
	brand: string;
	heading: string;
	subtitle: string;
	feedbackLinkText: string;
	backButtonText: string;
	ctaText: string;
}

export interface FreeWeekPaywallData {
	type: "free-week";
	brand: string;
	bannerLines: string[];
	dateRange: string;
	tagline: string;
	subtitle: string;
	ctaText: string;
}
