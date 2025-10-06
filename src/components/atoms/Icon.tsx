import React from "react";

export type IconProps = React.SVGAttributes<SVGElement> & {
  name: "search" | "menu" | "book" | "user" | "arrow-right";
  size?: number;
};

const paths: Record<IconProps["name"], React.ReactNode> = {
  search: (
    <path stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" />
  ),
  menu: (
    <path stroke="currentColor" strokeWidth="2" d="M3 6h18M3 12h18M3 18h18" />
  ),
  book: (
    <path stroke="currentColor" strokeWidth="2" fill="none" d="M4 5a2 2 0 0 1 2-2h10a3 3 0 0 1 3 3v13a1 1 0 0 1-1 1h-1M4 5v14a2 2 0 0 0 2 2h11M4 5h11" />
  ),
  user: (
    <path stroke="currentColor" strokeWidth="2" fill="none" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm7 8a7 7 0 0 0-14 0" />
  ),
  "arrow-right": (
    <path stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
  ),
};

export function Icon({ name, size = 20, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export default Icon;


