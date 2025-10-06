import React from "react";
import clsx from "clsx";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

export function Input({ className, leftIcon, rightIcon, ...props }: InputProps) {
  return (
    <div className={clsx("relative", className)}>
      {leftIcon && (
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {leftIcon}
        </span>
      )}
      <input
        className={clsx(
          "w-full rounded-md border border-black/10 dark:border-white/20 bg-transparent text-foreground placeholder:text-foreground/60",
          "focus:outline-none focus:ring-2 focus:ring-offset-2 h-10 px-3",
          leftIcon && "pl-10",
          rightIcon && "pr-10"
        )}
        {...props}
      />
      {rightIcon && (
        <span className="absolute inset-y-0 right-0 pr-3 flex items-center">
          {rightIcon}
        </span>
      )}
    </div>
  );
}

export default Input;


