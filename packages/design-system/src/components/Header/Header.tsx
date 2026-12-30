import { HalfMoon, SunLight } from "../../icons";

export type HeaderLink = {
	label: string;
	href: string;
};

export type HeaderProps = {
	links: HeaderLink[];
	navigationLabel: string;
	themeLabel: string;
	onThemeToggle?: () => void;
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";
const iconButton = `flex size-8 cursor-pointer items-center justify-center rounded-full hover:bg-surface ${focus}`;
const icon = { width: 16, height: 16, strokeWidth: 1.5, "aria-hidden": true } as const;

export function Header({ links, navigationLabel, themeLabel, onThemeToggle }: HeaderProps) {
	return (
		<header className="pointer-events-none fixed inset-x-0 top-4 z-10 flex justify-center px-4 font-serif text-small text-foreground">
			<div className="pointer-events-auto flex items-center gap-3 rounded-full border border-line bg-background/85 py-1 pr-1 pl-5 backdrop-blur-lg">
				<nav aria-label={navigationLabel} className="flex gap-4 md:gap-6">
					{links.map((link) => (
						<a key={link.href} href={link.href} className={`whitespace-nowrap text-muted hover:text-foreground ${focus}`}>
							{link.label}
						</a>
					))}
				</nav>
				<div className="flex items-center">
					<button type="button" data-theme-toggle aria-label={themeLabel} onClick={onThemeToggle} className={iconButton}>
						<HalfMoon {...icon} className="in-data-[theme=dark]:hidden" />
						<SunLight {...icon} className="hidden in-data-[theme=dark]:block" />
					</button>
				</div>
			</div>
		</header>
	);
}
