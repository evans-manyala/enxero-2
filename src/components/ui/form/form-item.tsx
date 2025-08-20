"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type FormItemContextValue = {
  id: string
}

export const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue
)

const FormItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  const id = React.useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div
        className={cn("grid gap-2", className)}
        data-slot="form-item"
        ref={ref}
        {...props}
      />
    </FormItemContext.Provider>
  )
})

FormItem.displayName = "FormItem"

export { FormItem } 