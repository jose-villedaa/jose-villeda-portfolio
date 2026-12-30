import type { CSSProperties } from "react";

export type SectionHeadingProps = {
	id: string;
	number: string;
	title: string;
	description?: string;
};

// Pages may animate the [data-reveal] group; --i staggers its items.
export function SectionHeading({ id, number, title, description }: SectionHeadingProps) {
	return (
		<div data-reveal className="grid grid-cols-4 items-baseline gap-x-4 gap-y-2 px-4 py-32 font-serif text-foreground md:grid-cols-12">
			<p aria-hidden="true" data-reveal-item className="text-small text-muted">
				{number}
			</p>
			<h2 id={id} data-reveal-item style={{ "--i": 1 } as CSSProperties} className="col-span-3 text-title md:col-start-7">
				{title}
			</h2>
			{description && (
				<p data-reveal-item style={{ "--i": 2 } as CSSProperties} className="col-span-3 col-start-2 text-small text-muted md:col-start-10">{description}</p>
			)}
		</div>
	);
}
