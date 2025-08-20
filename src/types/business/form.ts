import { BaseEntity } from '../core';
import { FormField, FormFieldValue } from '../ui/forms';

export interface Form extends BaseEntity {
  title: string;
  description?: string;
  fields: FormField[];
  status: 'draft' | 'published';
  createdBy: string;
  tags?: string[];
  usageCount: number;
  isPublic: boolean;
  isActive: boolean;
  organizationId: string;
}

export interface FormSubmission extends BaseEntity {
  formId: string;
  data: Record<string, FormFieldValue>;
  submittedBy: string;
  status: 'pending' | 'approved' | 'rejected';
  metadata?: {
    ip?: string;
    userAgent?: string;
    location?: string;
  };
  reviewedBy?: string;
  reviewedAt?: Date;
  reviewNotes?: string;
}

export interface FormTemplate extends BaseEntity {
  name: string;
  description?: string;
  fields: FormField[];
  category: string;
  tags?: string[];
  isPublic: boolean;
  usageCount: number;
  isActive: boolean;
}

export interface FormCategory extends BaseEntity {
  name: string;
  description?: string;
  color: string;
  isActive: boolean;
}

export interface FormStats {
  totalForms: number;
  totalSubmissions: number;
  averageSubmissionsPerForm: number;
  mostPopularForm?: string;
  recentSubmissions: number;
} 