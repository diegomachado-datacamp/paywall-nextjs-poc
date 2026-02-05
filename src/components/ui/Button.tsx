import { cn } from "@/lib/utils";

interface ButtonProps {
	variant: "primary" | "outline" | "green";
	children: React.ReactNode;
	className?: string;
	href?: string;
	target?: string;
}

const variantStyles = {
	primary:
		"bg-brand-purple hover:bg-purple-700 text-white shadow-lg hover:shadow-xl",
	outline:
		"border border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent",
	green:
		"bg-brand-green hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl",
};

export function Button({
	variant,
	children,
	className,
	href,
	target,
}: ButtonProps) {
	const styles = cn(
		"inline-flex items-center justify-center rounded-md px-8 py-3 text-base font-semibold transition-all duration-200 cursor-pointer",
		variantStyles[variant],
		className,
	);

	if (href) {
		return (
			<a href={href} target={target} className={styles}>
				{children}
			</a>
		);
	}

	return (
		<button type="button" className={styles}>
			{children}
		</button>
	);
}
