export interface FormField {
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

export type FormFieldValue = string | number | string[];

export interface Form {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'published';
  createdBy: string;
  tags?: string[];
  usageCount: number;
}

export interface FormSubmission {
  id: string;
  formId: string;
  data: Record<string, FormFieldValue>;
  submittedAt: string;
  submittedBy: string;
  status: 'pending' | 'approved' | 'rejected';
  metadata?: {
    ip?: string;
    userAgent?: string;
    location?: string;
  };
}

export interface FormTemplate {
  id: string;
  name: string;
  description?: string;
  fields: FormField[];
  category: string;
  tags?: string[];
  isPublic: boolean;
  usageCount: number;
} 