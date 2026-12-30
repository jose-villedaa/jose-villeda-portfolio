import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "@portfolio/design-system/header";

const meta = {
  title: "Components/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => <div style={{ transform: "translateZ(0)", minHeight: 200 }}><Story /></div>],
  args: {
    links: [
      { label: "Work", href: "#work" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
    navigationLabel: "Main",
    themeLabel: "Toggle theme",
    onThemeToggle: () => {
      const root = document.documentElement;
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
