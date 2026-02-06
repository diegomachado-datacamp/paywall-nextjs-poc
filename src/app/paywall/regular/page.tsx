import { RegularPaywall } from "@/components/paywall/RegularPaywall";
import { getRegularData } from "@/lib/paywall-service";

export default async function RegularPaywallPage({
	searchParams,
}: {
	searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
	const params = await searchParams;
	const data = await getRegularData(params);

	return <RegularPaywall data={data} />;
}
