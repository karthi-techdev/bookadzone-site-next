import React from "react";
import clsx from "clsx";

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  outlined?: boolean;
};

export function Card({ className, outlined = false, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-xl bg-white dark:bg-black/20 shadow-sm dark:shadow-black/20",
        outlined && "border border-black/10 dark:border-white/15",
        className
      )}
      {...props}
    />
  );
}

export default Card;


