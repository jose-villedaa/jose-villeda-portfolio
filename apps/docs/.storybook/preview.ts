import type { Preview } from "@storybook/react-vite";
import "@portfolio/design-system/styles.css";

const preview: Preview = {
  parameters: {
    backgrounds: {
      options: { light: { name: "Claro", value: "#f8f8f6" }, dark: { name: "Oscuro", value: "#0a0a0a" } },
    },
  },
  initialGlobals: {
    backgrounds: { value: "light" },
  },
};

export default preview;
