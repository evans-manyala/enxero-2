// Unified Skeleton Component
// Provides loading placeholders for content

import * as React from "react"
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from "@/lib/utils"

const skeletonVariants = cva(
  "animate-pulse rounded-md bg-muted",
  {
    variants: {
      variant: {
        default: "bg-muted",
        primary: "bg-primary/10",
        secondary: "bg-secondary",
        accent: "bg-accent",
      },
      size: {
        default: "",
        sm: "h-4",
        md: "h-6",
        lg: "h-8",
        xl: "h-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {
  width?: string | number
  height?: string | number
  rounded?: boolean
  circle?: boolean
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ 
    className, 
    variant, 
    size,
    width,
    height,
    rounded = false,
    circle = false,
    ...props 
  }, ref) => {
    const style: React.CSSProperties = {}
    
    if (width) {
      style.width = typeof width === 'number' ? `${width}px` : width
    }
    
    if (height) {
      style.height = typeof height === 'number' ? `${height}px` : height
    }

    return (
      <div
        ref={ref}
        className={cn(
          skeletonVariants({ variant, size }),
          rounded && "rounded-full",
          circle && "rounded-full",
          className
        )}
        style={style}
        {...props}
      />
    )
  }
)

Skeleton.displayName = "Skeleton"

export { Skeleton, skeletonVariants }
