import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-accent text-on-accent hover:brightness-110",
  secondary: "border border-neutral-700 text-neutral-100 hover:bg-neutral-900",
};

export type ButtonProps = Omit<ComponentProps<typeof BaseButton>, "className"> & {
  variant?: keyof typeof variants;
  className?: string;
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <BaseButton
      className={`inline-flex cursor-pointer items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent data-disabled:cursor-not-allowed data-disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
