import { FreeWeekPaywall } from "@/components/paywall/FreeWeekPaywall";
import { getFreeWeekData } from "@/lib/paywall-service";

export default async function FreeWeekPaywallPage({
	searchParams,
}: {
	searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
	const params = await searchParams;
	const data = await getFreeWeekData(params);

	return <FreeWeekPaywall data={data} />;
}
