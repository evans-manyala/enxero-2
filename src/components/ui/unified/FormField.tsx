// Unified Form Field Component
// Consolidates all form field patterns into a single, type-safe, feature-rich component

import * as React from "react"
import { Control, FieldValues, Path, UseFormRegister, Controller } from "react-hook-form"
import { cva, type VariantProps } from 'class-variance-authority';
import { AlertCircle, CheckCircle, Info } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "./Input"
import { Label } from "./Label"

const formFieldVariants = cva(
  "space-y-2",
  {
    variants: {
      variant: {
        default: "",
        error: "",
        success: "",
        warning: "",
        info: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface FormFieldProps<T extends FieldValues = FieldValues>
  extends VariantProps<typeof formFieldVariants> {
  name: Path<T>
  label?: string
  description?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  readOnly?: boolean
  control?: Control<T>
  register?: UseFormRegister<T>
  error?: string
  success?: string
  warning?: string
  info?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  clearable?: boolean
  onClear?: () => void
  searchable?: boolean
  onSearch?: (value: string) => void
  password?: boolean
  showPasswordToggle?: boolean
  type?: string
  className?: string
  labelClassName?: string
  inputClassName?: string
  messageClassName?: string
  children?: React.ReactNode
}

const FormField = <T extends FieldValues = FieldValues>({
  name,
  label,
  description,
  placeholder,
  required = false,
  disabled = false,
  readOnly = false,
  control,
  register,
  error,
  success,
  warning,
  info,
  leftIcon,
  rightIcon,
  clearable = false,
  onClear,
  searchable = false,
  onSearch,
  password = false,
  showPasswordToggle = false,
  type = "text",
  className,
  labelClassName,
  inputClassName,
  messageClassName,
  children,
  variant,
  ...props
}: FormFieldProps<T>) => {
  const getVariant = () => {
    if (error) return "error"
    if (success) return "success"
    if (warning) return "warning"
    if (info) return "info"
    return "default"
  }

  const getMessage = () => {
    if (error) return error
    if (success) return success
    if (warning) return warning
    if (info) return info
    return undefined
  }

  const getIcon = () => {
    if (error) return <AlertCircle className="h-4 w-4 text-destructive" />
    if (success) return <CheckCircle className="h-4 w-4 text-green-500" />
    if (warning) return <AlertCircle className="h-4 w-4 text-yellow-500" />
    if (info) return <Info className="h-4 w-4 text-blue-500" />
    return undefined
  }

  const message = getMessage()
  const messageIcon = getIcon()
  const fieldVariant = getVariant()

  if (control) {
    return (
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <div className={cn(formFieldVariants({ variant: fieldVariant }), className)}>
            {label && (
              <Label 
                htmlFor={name} 
                className={cn(
                  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
                  labelClassName
                )}
              >
                {label}
                {required && <span className="text-primary ml-1">*</span>}
              </Label>
            )}
            
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
            
                                         <Input
           id={name}
           type={showPasswordToggle ? type : (password ? "password" : type)}
           placeholder={placeholder}
           disabled={disabled}
           readOnly={readOnly}
           leftIcon={leftIcon}
           rightIcon={rightIcon}
           clearable={clearable}
           onClear={onClear}
           searchable={searchable}
           onSearch={onSearch}
           password={password}
           showPasswordToggle={showPasswordToggle}
           error={!!fieldState.error || !!error}
           success={!!success}
           className={inputClassName}
           {...field}
           {...props}
         />
            
            {children}
            
            {message && (
              <div className={cn("flex items-center gap-2 text-sm", messageClassName)}>
                {messageIcon}
                <span className={cn(
                  error && "text-destructive",
                  success && "text-green-600",
                  warning && "text-yellow-600",
                  info && "text-blue-600"
                )}>
                  {message}
                </span>
              </div>
            )}
          </div>
        )}
      />
    )
  }

  if (register) {
    return (
      <div className={cn(formFieldVariants({ variant: fieldVariant }), className)}>
        {label && (
          <Label 
            htmlFor={name} 
            className={cn(
              "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
              labelClassName
            )}
          >
            {label}
            {required && <span className="text-primary ml-1">*</span>}
          </Label>
        )}
        
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        
        <Input
          id={name}
          type={showPasswordToggle ? type : (password ? "password" : type)}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          leftIcon={leftIcon}
          rightIcon={rightIcon}
          clearable={clearable}
          onClear={onClear}
          searchable={searchable}
          onSearch={onSearch}
          password={password}
          showPasswordToggle={showPasswordToggle}
          error={!!error}
          success={!!success}
          className={inputClassName}
          {...register(name)}
          {...props}
        />
        
        {children}
        
        {message && (
          <div className={cn("flex items-center gap-2 text-sm", messageClassName)}>
            {messageIcon}
            <span className={cn(
              error && "text-destructive",
              success && "text-green-600",
              warning && "text-yellow-600",
              info && "text-blue-600"
            )}>
              {message}
            </span>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={cn(formFieldVariants({ variant: fieldVariant }), className)}>
      {label && (
        <Label 
          htmlFor={name} 
          className={cn(
            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
            labelClassName
          )}
        >
          {label}
          {required && <span className="text-primary ml-1">*</span>}
        </Label>
      )}
      
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      
      <Input
        id={name}
        name={name}
        type={showPasswordToggle ? type : (password ? "password" : type)}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
        clearable={clearable}
        onClear={onClear}
        searchable={searchable}
        onSearch={onSearch}
        password={password}
        showPasswordToggle={showPasswordToggle}
        error={!!error}
        success={!!success}
        className={inputClassName}
        {...props}
      />
      
      {children}
      
      {message && (
        <div className={cn("flex items-center gap-2 text-sm", messageClassName)}>
          {messageIcon}
          <span className={cn(
            error && "text-destructive",
            success && "text-green-600",
            warning && "text-yellow-600",
            info && "text-blue-600"
          )}>
            {message}
          </span>
        </div>
      )}
    </div>
  )
}

FormField.displayName = "FormField"

export { FormField, formFieldVariants } 