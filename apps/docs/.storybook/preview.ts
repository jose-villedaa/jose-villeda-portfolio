import type { Preview } from "@storybook/react-vite";
import "@portfolio/design-system/styles.css";

const preview: Preview = {
  parameters: {
    backgrounds: {
      options: { dark: { name: "Oscuro", value: "#0a0a0a" } },
    },
  },
  initialGlobals: {
    backgrounds: { value: "dark" },
  },
};

export default preview;
