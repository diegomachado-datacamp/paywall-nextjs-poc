export default function PaywallLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<main className="min-h-screen flex items-center justify-center p-4">
			{children}
		</main>
	);
}
