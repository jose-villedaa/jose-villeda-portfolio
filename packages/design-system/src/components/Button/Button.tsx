import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-foreground text-background hover:bg-foreground-hover",
  secondary: "border border-line text-foreground hover:bg-surface",
};

export type ButtonProps = Omit<ComponentProps<typeof BaseButton>, "className"> & {
  variant?: keyof typeof variants;
  className?: string;
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <BaseButton
      className={`inline-flex cursor-pointer items-center justify-center rounded-full px-4 py-2 font-serif text-small transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
