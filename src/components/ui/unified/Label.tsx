// Unified Label Component
// Provides consistent labeling patterns across the application

import * as React from "react"
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from "@/lib/utils"

const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  {
    variants: {
      variant: {
        default: "text-foreground",
        muted: "text-muted-foreground",
        required: "text-foreground",
        optional: "text-muted-foreground",
      },
      size: {
        default: "text-sm",
        sm: "text-xs",
        lg: "text-base",
        xl: "text-lg",
      },
      weight: {
        default: "font-medium",
        normal: "font-normal",
        semibold: "font-semibold",
        bold: "font-bold",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      weight: "default",
    },
  }
)

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
    VariantProps<typeof labelVariants> {
  required?: boolean
  optional?: boolean
  children: React.ReactNode
}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ 
    className, 
    variant, 
    size, 
    weight,
    required = false,
    optional = false,
    children,
    ...props 
  }, ref) => {
    const getVariant = () => {
      if (required) return "required"
      if (optional) return "optional"
      return variant || "default"
    }

    return (
      <label
        ref={ref}
        className={cn(
          labelVariants({ 
            variant: getVariant(), 
            size, 
            weight 
          }),
          className
        )}
        {...props}
      >
        {children}
        {required && <span className="text-primary ml-1">*</span>}
        {optional && <span className="text-muted-foreground ml-1">(optional)</span>}
      </label>
    )
  }
)

Label.displayName = "Label"

export { Label, labelVariants } 