import type { RegularPaywallData } from "@/data/types";
import { Button } from "@/components/ui/Button";

function DeviceMockup() {
	return (
		<div className="relative mx-auto w-full max-w-xl">
			{/* Laptop */}
			<div className="relative mx-auto w-full max-w-md">
				<div className="bg-gray-800 rounded-t-lg p-2">
					<div className="bg-gray-100 rounded-sm aspect-video flex items-center justify-center">
						<div className="text-center p-4">
							<div className="flex items-center justify-center gap-2 mb-3">
								<div className="w-3 h-3 rounded-full bg-brand-green" />
								<span className="text-xs text-gray-500 font-medium">
									SkillForge
								</span>
							</div>
							<div className="space-y-2">
								<div className="h-2 bg-gray-200 rounded w-3/4 mx-auto" />
								<div className="h-2 bg-gray-200 rounded w-1/2 mx-auto" />
								<div className="h-2 bg-gray-200 rounded w-2/3 mx-auto" />
							</div>
							<div className="mt-4 grid grid-cols-3 gap-2">
								<div className="h-8 bg-blue-50 rounded" />
								<div className="h-8 bg-green-50 rounded" />
								<div className="h-8 bg-purple-50 rounded" />
							</div>
						</div>
					</div>
				</div>
				<div className="bg-gray-700 rounded-b-lg h-3 mx-8" />
				<div className="bg-gray-600 rounded-b-lg h-1 mx-16" />
			</div>

			{/* Phone */}
			<div className="absolute -left-4 bottom-0 w-20 bg-gray-800 rounded-lg p-1 shadow-xl">
				<div className="bg-gray-100 rounded-sm aspect-9/16 flex items-center justify-center">
					<div className="text-center p-1">
						<div className="w-2 h-2 rounded-full bg-brand-green mx-auto mb-1" />
						<div className="space-y-1">
							<div className="h-1 bg-gray-200 rounded w-full" />
							<div className="h-1 bg-gray-200 rounded w-3/4 mx-auto" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export function RegularPaywall({ data }: { data: RegularPaywallData }) {
	return (
		<div className="w-full max-w-3xl mx-auto bg-white flex flex-col">
			{/* Main Content */}
			<div className="flex flex-col items-center px-6 py-12">
				<h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-3">
					{data.heading}
				</h1>
				<p className="text-gray-500 text-center max-w-md mb-10">
					{data.subtitle}
				</p>

				<DeviceMockup />

				<div className="mt-10 text-center">
					<p className="text-gray-400 text-sm">Not ready to upgrade?</p>
					<a
						href="#"
						target="_top"
						className="text-sm text-gray-900 font-semibold hover:underline inline-flex items-center gap-1"
					>
						{data.feedbackLinkText.replace(
							"Not ready to upgrade? ",
							"",
						)}{" "}
						<span aria-hidden="true">&rarr;</span>
					</a>
				</div>
			</div>

			{/* Bottom Bar */}
			<div className="border-t border-gray-200 px-6 py-4 flex items-center justify-between">
				<Button variant="outline" href="#" target="_top">
					{data.backButtonText}
				</Button>
				<Button variant="green" href="#" target="_top">
					{data.ctaText}
				</Button>
			</div>
		</div>
	);
}
