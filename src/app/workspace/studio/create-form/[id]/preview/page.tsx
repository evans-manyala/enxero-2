'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePicker } from '@/components/ui/date-picker';

interface FormField {
  id: string;
  type: string;
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
  tooltip?: string;
  defaultValue?: string;
}

type FormFieldValue = string | number | string[];

interface FormData {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
}

// Mock data - replace with actual data fetching
const mockForm: FormData = {
  id: '1',
  title: 'Employee Onboarding Form',
  description: 'Please fill out this form to complete your onboarding process.',
  fields: [
    {
      id: '1',
      type: 'text',
      label: 'Full Name',
      required: true,
      placeholder: 'Enter your full name',
    },
    {
      id: '2',
      type: 'email',
      label: 'Email Address',
      required: true,
      placeholder: 'Enter your email address',
    },
    {
      id: '3',
      type: 'phone',
      label: 'Phone Number',
      required: true,
      placeholder: 'Enter your phone number',
    },
    {
      id: '4',
      type: 'dropdown',
      label: 'Department',
      required: true,
      options: ['Engineering', 'Marketing', 'Sales', 'HR'],
    },
    {
      id: '5',
      type: 'date',
      label: 'Start Date',
      required: true,
    },
    {
      id: '6',
      type: 'textarea',
      label: 'Additional Information',
      required: false,
      placeholder: 'Any additional information you would like to share',
    },
  ],
};

export default function FormPreviewPage() {
  const [formData, setFormData] = useState<Record<string, FormFieldValue>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (fieldId: string, value: FormFieldValue) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Form submitted:', formData);
      // Handle success (e.g., show success message, redirect)
    } catch (error) {
      console.error('Error submitting form:', error);
      // Handle error (e.g., show error message)
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (field: FormField) => {
    switch (field.type) {
      case 'text':
      case 'email':
      case 'phone':
      case 'number':
        return (
          <Input
            type={field.type}
            id={field.id}
            value={String(formData[field.id] || '')}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
          />
        );
      case 'date':
        return (
          <DatePicker
            date={formData[field.id] ? new Date(String(formData[field.id])) : undefined}
            setDate={(date) => handleInputChange(field.id, date ? date.toISOString() : '')}
          />
        );
      case 'textarea':
        return (
          <Textarea
            id={field.id}
            value={String(formData[field.id] || '')}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
          />
        );
      case 'dropdown':
        return (
          <Select
            value={String(formData[field.id] || '')}
            onValueChange={(value) => handleInputChange(field.id, value)}
            required={field.required}
          >
            <SelectTrigger>
              <SelectValue placeholder={field.placeholder || `Select ${field.label.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option, index) => (
                <SelectItem key={index} value={option.toLowerCase()}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input
                  type="radio"
                  id={`${field.id}-${index}`}
                  name={field.id}
                  value={option}
                  checked={formData[field.id] === option}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={field.required}
                />
                <Label htmlFor={`${field.id}-${index}`}>{option}</Label>
              </div>
            ))}
          </div>
        );
      case 'checkbox':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id={`${field.id}-${index}`}
                  value={option}
                  checked={Array.isArray(formData[field.id]) && (formData[field.id] as string[]).includes(option)}
                  onChange={(e) => {
                    const currentValues = (formData[field.id] as string[]) || [];
                    const newValues = e.target.checked
                      ? [...currentValues, option]
                      : currentValues.filter(value => value !== option);
                    handleInputChange(field.id, newValues);
                  }}
                />
                <Label htmlFor={`${field.id}-${index}`}>{option}</Label>
              </div>
            ))}
          </div>
        );
      case 'file':
        return (
          <div className="border-2 border-dashed rounded-lg p-4 text-center">
            <input
              type="file"
              id={field.id}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  handleInputChange(field.id, file.name);
                }
              }}
              required={field.required}
            />
            <label
              htmlFor={field.id}
              className="cursor-pointer text-blue-500 hover:text-blue-600"
            >
              Click to upload or drag and drop
            </label>
          </div>
        );
      case 'signature':
        return (
          <div className="border rounded-lg p-4 h-32 flex items-center justify-center">
            <p className="text-gray-500">Signature pad will appear here</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{mockForm.title}</h1>
          {mockForm.description && (
            <p className="text-gray-600">{mockForm.description}</p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {mockForm.fields.map((field) => (
            <div key={field.id} className="space-y-2">
              <Label htmlFor={field.id}>
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </Label>
              {field.tooltip && (
                <p className="text-sm text-gray-500">{field.tooltip}</p>
              )}
              {renderField(field)}
            </div>
          ))}

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Form'}
          </Button>
        </form>
      </div>
    </div>
  );
} 