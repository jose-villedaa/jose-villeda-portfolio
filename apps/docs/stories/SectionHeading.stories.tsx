import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionHeading } from "@portfolio/design-system/section-heading";

const meta = {
  title: "Components/SectionHeading",
  component: SectionHeading,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    id: "work-title",
    number: "01",
    title: "Work.",
    description: "Selected experience and projects",
  },
} satisfies Meta<typeof SectionHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
