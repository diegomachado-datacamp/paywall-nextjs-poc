import type {
	FreeWeekPaywallData,
	PromoPaywallData,
	RegularPaywallData,
} from "@/data/types";
import { freeWeekPaywallData } from "@/data/free-week";
import { promoPaywallData } from "@/data/promo";
import { regularPaywallData } from "@/data/regular";

export interface PaywallParams {
	locale?: string;
	slug?: string;
	discount?: string;
	source?: string;
	[key: string]: string | undefined;
}

const DEFAULT_LOCALE = "en";
const SUPPORTED_LOCALES = ["en", "pt"];

function resolveLocale(locale?: string): string {
	return locale && SUPPORTED_LOCALES.includes(locale)
		? locale
		: DEFAULT_LOCALE;
}

// For now returns hardcoded data. Replace with real API calls later:
//   const res = await fetch(`${API_BASE}/paywall/promo?${new URLSearchParams(params)}`);
//   return res.json();

export async function getPromoData(
	params: PaywallParams,
): Promise<PromoPaywallData> {
	const locale = resolveLocale(params.locale);
	return promoPaywallData[locale];
}

export async function getRegularData(
	params: PaywallParams,
): Promise<RegularPaywallData> {
	const locale = resolveLocale(params.locale);
	return regularPaywallData[locale];
}

export async function getFreeWeekData(
	params: PaywallParams,
): Promise<FreeWeekPaywallData> {
	const locale = resolveLocale(params.locale);
	return freeWeekPaywallData[locale];
}
