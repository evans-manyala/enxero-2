// Unified Input Component
// Consolidates all input patterns into a single, type-safe, feature-rich component

import * as React from "react"
import { Eye, EyeOff, Search, X } from "lucide-react"
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from "@/lib/utils"
import { Button } from "./Button"

const inputVariants = cva(
  "flex w-full bg-transparent text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 focus:outline-none",
  {
    variants: {
      variant: {
        default: "border-0 border-b-2 border-muted-foreground/50 bg-background hover:bg-accent/50 focus:border-primary focus:border-2 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200",
        outline: "border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200",
        filled: "border-0 border-b-2 border-muted-foreground/50 bg-muted/50 hover:bg-muted focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200",
        ghost: "border-0 border-b-2 border-muted-foreground/50 bg-transparent hover:bg-accent/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200",
      },
      size: {
        default: "h-10 px-3 py-2",
        sm: "h-8 px-2 py-1 text-xs",
        lg: "h-12 px-4 py-3 text-base",
        xl: "h-14 px-6 py-4 text-lg",
      },
      rounded: {
        default: "rounded-md",
        full: "rounded-full",
        none: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "none",
    },
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  clearable?: boolean
  onClear?: () => void
  searchable?: boolean
  onSearch?: (value: string) => void
  password?: boolean
  showPasswordToggle?: boolean
  error?: boolean
  success?: boolean
  fullWidth?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    variant, 
    size, 
    rounded,
    leftIcon,
    rightIcon,
    clearable = false,
    onClear,
    searchable = false,
    onSearch,
    password = false,
    showPasswordToggle = false,
    error = false,
    success = false,
    fullWidth = true,
    type,
    value,
    onChange,
    ...props 
  }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false)
    const [searchValue, setSearchValue] = React.useState("")
    
    const inputType = password && !showPassword ? "password" : type || "text"
    
    const handleClear = () => {
      if (onClear) {
        onClear()
      }
    }
    
    const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && onSearch) {
        onSearch(searchValue)
      }
    }
    
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      setSearchValue(value)
      if (onChange) {
        onChange(e)
      }
    }

    return (
      <div className={cn("relative", fullWidth && "w-full")}>
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {leftIcon}
          </div>
        )}
        
        <input
          ref={ref}
          type={inputType}
          data-slot="input"
          className={cn(
            inputVariants({ variant, size, rounded }),
            leftIcon && "pl-10",
            (rightIcon || clearable || showPasswordToggle) && "pr-10",
            error && "border-destructive focus:border-destructive focus:ring-destructive/20",
            success && "border-primary focus:border-primary focus:ring-primary/20",
            className
          )}
          value={searchable ? searchValue : value}
          onChange={searchable ? handleSearchChange : onChange}
          onKeyDown={searchable ? handleSearch : undefined}
          {...props}
        />
        
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {rightIcon && (
            <span className="text-muted-foreground">{rightIcon}</span>
          )}
          
          {clearable && value && (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={handleClear}
              className="h-6 w-6 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
          
          {showPasswordToggle && password && (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => setShowPassword(!showPassword)}
              className="h-6 w-6 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="h-3 w-3" />
              ) : (
                <Eye className="h-3 w-3" />
              )}
            </Button>
          )}
          
          {searchable && onSearch && (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => onSearch(searchValue)}
              className="h-6 w-6 text-muted-foreground hover:text-foreground"
            >
              <Search className="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>
    )
  }
)

Input.displayName = "Input"

export { Input, inputVariants } 