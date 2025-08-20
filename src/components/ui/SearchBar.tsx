"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./unified/Button";

export interface SearchBarProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  onClear?: () => void;
  placeholder?: string;
  className?: string;
  containerClassName?: string;
  showClearButton?: boolean;
  loading?: boolean;
  disabled?: boolean;
}

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      value = "",
      onChange,
      onSearch,
      onClear,
      placeholder = "Search...",
      className,
      containerClassName,
      showClearButton = true,
      loading = false,
      disabled = false,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = React.useState(value);

    // Sync internal value with external value
    React.useEffect(() => {
      setInternalValue(value);
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setInternalValue(newValue);
      onChange?.(newValue);
    };

    const handleClear = () => {
      setInternalValue("");
      onChange?.("");
      onClear?.();
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && onSearch) {
        onSearch(internalValue);
      }
    };



    return (
      <div className={cn("relative w-full max-w-full md:max-w-sm", containerClassName)}>
        {/* Search Icon */}
        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
        
        {/* Input Field */}
        <input
          ref={ref}
          type="text"
          value={internalValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled || loading}
          className={cn(
                         "w-full pl-8 pr-8 py-2 text-sm bg-transparent border-0 border-b-2 border-muted-foreground/50",
             "focus:border-primary focus:border-2 focus:ring-2 focus:ring-primary/20 focus:outline-none",
            "transition-colors duration-200",
            "placeholder:text-muted-foreground",
            "disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        />

        {/* Clear Button */}
        {showClearButton && internalValue && !disabled && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-accent"
            aria-label="Clear search"
          >
            <X className="h-3 w-3" />
          </Button>
        )}

        {/* Loading Indicator */}
        {loading && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}
      </div>
    );
  }
);

SearchBar.displayName = "SearchBar";

export { SearchBar };
