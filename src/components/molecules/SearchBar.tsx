"use client";

import React from "react";
import { Input } from "@/components/atoms/Input";
import { Icon } from "@/components/atoms/Icon";

export type SearchBarProps = {
  placeholder?: string;
  onSearch?: (value: string) => void;
  defaultValue?: string;
};

export function SearchBar({ placeholder = "Search books, authors...", onSearch, defaultValue = "" }: SearchBarProps) {
  const [value, setValue] = React.useState(defaultValue);
  return (
    <div className="w-full max-w-xl">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onSearch?.(value);
        }}
        placeholder={placeholder}
        leftIcon={<Icon name="search" className="text-foreground/70" />}
        aria-label="Search"
      />
    </div>
  );
}

export default SearchBar;


