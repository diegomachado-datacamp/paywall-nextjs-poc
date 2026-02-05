"use client";

import { useEffect, useState } from "react";
import type { CountdownConfig } from "@/data/types";

interface CountdownTimerProps {
	config: CountdownConfig;
}

interface TimeLeft {
	days: number;
	hours: number;
	mins: number;
	secs: number;
}

function calculateTimeLeft(targetDate: string): TimeLeft | null {
	const diff = new Date(targetDate).getTime() - Date.now();
	if (diff <= 0) return null;

	return {
		days: Math.floor(diff / (1000 * 60 * 60 * 24)),
		hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
		mins: Math.floor((diff / (1000 * 60)) % 60),
		secs: Math.floor((diff / 1000) % 60),
	};
}

export function CountdownTimer({ config }: CountdownTimerProps) {
	const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
		setTimeLeft(calculateTimeLeft(config.targetDate));

		const timer = setInterval(() => {
			setTimeLeft(calculateTimeLeft(config.targetDate));
		}, 1000);

		return () => clearInterval(timer);
	}, [config.targetDate]);

	if (!mounted) {
		return (
			<div>
				<p className="text-sm text-gray-300 mb-2 text-center">
					{config.label}
				</p>
				<div className="flex gap-2">
					{["days", "hours", "mins", "secs"].map((label) => (
						<div
							key={label}
							className="flex flex-col items-center rounded-md bg-brand-purple/30 border border-brand-purple/50 px-3 py-1.5 min-w-[70px]"
						>
							<span className="text-lg font-bold text-white tabular-nums">
								--
							</span>
							<span className="text-xs text-gray-300">{label}</span>
						</div>
					))}
				</div>
			</div>
		);
	}

	if (!timeLeft) {
		return (
			<p className="text-sm text-gray-400 font-medium">Offer has expired</p>
		);
	}

	const segments = [
		{ value: timeLeft.days, label: "days" },
		{ value: timeLeft.hours, label: "hours" },
		{ value: timeLeft.mins, label: "mins" },
		{ value: timeLeft.secs, label: "secs" },
	];

	return (
		<div>
			<p className="text-sm text-gray-300 mb-2 text-center">{config.label}</p>
			<div className="flex gap-2">
				{segments.map((seg) => (
					<div
						key={seg.label}
						className="flex flex-col items-center rounded-md bg-brand-purple/30 border border-brand-purple/50 px-3 py-1.5 min-w-[70px]"
					>
						<span className="text-lg font-bold text-white tabular-nums">
							{seg.value}
						</span>
						<span className="text-xs text-gray-300">{seg.label}</span>
					</div>
				))}
			</div>
		</div>
	);
}
