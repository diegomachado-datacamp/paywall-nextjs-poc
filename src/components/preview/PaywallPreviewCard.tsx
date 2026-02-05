interface PaywallPreviewCardProps {
	title: string;
	path: string;
	description: string;
}

export function PaywallPreviewCard({
	title,
	path,
	description,
}: PaywallPreviewCardProps) {
	return (
		<div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
			<div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
				<div>
					<h2 className="text-lg font-semibold text-gray-900">{title}</h2>
					<p className="text-sm text-gray-500">{description}</p>
				</div>
				<a
					href={path}
					target="_blank"
					rel="noopener noreferrer"
					className="text-sm text-brand-purple hover:underline font-medium flex-shrink-0 ml-4"
				>
					Open in new tab &rarr;
				</a>
			</div>
			<div className="p-4 bg-gray-50">
				<iframe
					src={path}
					title={title}
					className="w-full h-[650px] rounded-lg border border-gray-200 bg-white"
				/>
			</div>
		</div>
	);
}
