// Genera src/tokens.css a partir de src/tokens.json.
import { readFileSync, writeFileSync } from "node:fs";

const source = new URL("../src/tokens.json", import.meta.url);
const target = new URL("../src/tokens.css", import.meta.url);

const format = (value) =>
	Array.isArray(value)
		? value.map((name) => (name.includes(" ") ? `"${name}"` : name)).join(", ")
		: typeof value === "object"
			? `${value.value}${value.unit}`
			: value.startsWith("{")
				? `var(--${value.slice(1, -1).replaceAll(".", "-")})`
				: value;

const groups = Object.entries(JSON.parse(readFileSync(source, "utf8"))).map(
	([group, tokens]) =>
		Object.entries(tokens)
			.filter(([name]) => !name.startsWith("$"))
			.map(([name, token]) => `  --${group}-${name}: ${format(token.$value)};`)
			.join("\n"),
);

const dark = Object.entries(JSON.parse(readFileSync(source, "utf8")).color)
	.filter(([, token]) => token.$extensions?.["portfolio.dark"])
	.map(([name, token]) => `  --color-${name}: ${format(token.$extensions["portfolio.dark"])};`)
	.join("\n");

writeFileSync(
	target,
	`/* Archivo generado desde tokens.json. No editar a mano: pnpm build:tokens */\n@theme {\n${groups.join("\n\n")}\n}\n\n[data-theme="dark"] {\n  color-scheme: dark;\n\n${dark}\n}\n`,
);

// Versión para importar como variables en Figma: color como objeto sRGB y una sola fuente.
const toFigmaColor = (hex) => ({
	colorSpace: "srgb",
	components: [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255),
	alpha: 1,
	hex,
});

const { font, color } = JSON.parse(readFileSync(source, "utf8"));
const figma = {
	font: {
		serif: { $type: "fontFamily", $value: font.serif.$value[0].replace(/ Variable$/, "") },
	},
	color: Object.fromEntries(
		Object.entries(color)
			.filter(([name]) => !name.startsWith("$"))
			.map(([name, token]) => [name, { $type: "color", $value: token.$value.startsWith("{") ? token.$value : toFigmaColor(token.$value) }]),
	),
};

writeFileSync(
	new URL("../src/tokens.figma.json", import.meta.url),
	`${JSON.stringify(figma, null, 2)}\n`,
);
