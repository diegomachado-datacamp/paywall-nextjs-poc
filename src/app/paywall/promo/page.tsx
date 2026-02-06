import { PromoPaywall } from "@/components/paywall/PromoPaywall";
import { getPromoData } from "@/lib/paywall-service";

export default async function PromoPaywallPage({
	searchParams,
}: {
	searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
	const params = await searchParams;
	const data = await getPromoData(params);

	return <PromoPaywall data={data} />;
}
