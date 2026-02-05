"use client";

import { cn } from "@/lib/utils";

interface TabSwitcherProps {
	tabs: { id: string; label: string }[];
	activeTab: string;
	onTabChange: (tabId: string) => void;
}

export function TabSwitcher({ tabs, activeTab, onTabChange }: TabSwitcherProps) {
	return (
		<div className="inline-flex rounded-lg bg-slate-800 p-1">
			{tabs.map((tab) => (
				<button
					key={tab.id}
					type="button"
					onClick={() => onTabChange(tab.id)}
					className={cn(
						"rounded-md px-6 py-2 text-sm font-medium transition-colors cursor-pointer",
						tab.id === activeTab
							? "bg-white text-gray-900"
							: "text-gray-400 hover:text-gray-200",
					)}
				>
					{tab.label}
				</button>
			))}
		</div>
	);
}
