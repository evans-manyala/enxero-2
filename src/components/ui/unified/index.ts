// Unified Component Library
// Main export file for all unified components

import * as React from "react"

// Core UI Components
export { Button, buttonVariants } from "./Button"
export type { ButtonProps } from "./Button"
export { Input, inputVariants } from "./Input"
export type { InputProps } from "./Input"
export { FormField, formFieldVariants } from "./FormField"
export type { FormFieldProps } from "./FormField"
export { Label, labelVariants } from "./Label"
export type { LabelProps } from "./Label"
export { Skeleton, skeletonVariants } from "./Skeleton"
export type { SkeletonProps } from "./Skeleton"
export { 
  Card, 
  CardHeader, 
  CardFooter, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  cardVariants
} from "./Card"
export type { CardProps } from "./Card"

// Form Components
export {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  useFormField,
} from "../form"

// Re-export common utilities
export { cn } from "@/lib/utils"

// Component factory for creating custom components
export const createComponent = <T extends React.ElementType>(
  component: T,
  defaultProps?: Partial<React.ComponentProps<T>>
) => {
  const Component = React.forwardRef<React.ElementRef<T>, React.ComponentProps<T>>(
    (props, ref) => {
      return React.createElement(component, {
        ...defaultProps,
        ...props,
        ref,
      })
    }
  )
  
  Component.displayName = `createComponent(${typeof component === 'string' ? component : component.displayName || 'Component'})`
  
  return Component
}

// Type utilities for component composition
export type ComponentProps<T extends React.ElementType> = React.ComponentProps<T>
export type ComponentRef<T extends React.ElementType> = React.ElementRef<T> 