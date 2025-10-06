import React from "react";
import clsx from "clsx";

export type TextProps = React.HTMLAttributes<HTMLParagraphElement> & {
  as?: React.ElementType;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  weight?: "normal" | "medium" | "semibold" | "bold";
};

const sizeClass: Record<NonNullable<TextProps["size"]>, string> = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
};

const weightClass: Record<NonNullable<TextProps["weight"]>, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

export function Text({ as = "p", size = "md", weight = "normal", className, children, ...props }: TextProps) {
  const Component = as as React.ElementType;
  return (
    <Component className={clsx(sizeClass[size], weightClass[weight], className)} {...props}>
      {children}
    </Component>
  );
}

export default Text;


