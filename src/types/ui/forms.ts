// ============================================================================
// FORM COMPONENT PROPS
// ============================================================================

import { FieldValues, Path, Control } from 'react-hook-form';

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
  buttonType?: 'submit' | 'reset' | 'button';
}

export type FormFieldValue = string | number | string[];

export interface FormFieldProps {
  label: string;
  name: string;
  type: 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea';
  required?: boolean;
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

export interface FieldSettingsPanelProps {
  field: FormField | null;
  onUpdate: (fieldId: string, updates: Partial<FormField>) => void;
  onClose: () => void;
  open: boolean;
}

export interface PasswordInputProps<T extends FieldValues = FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  showRequirements?: boolean;
  className?: string;
}

export interface PasswordStrengthIndicatorProps {
  password: string;
}

export interface PasswordRequirement {
  label: string;
  met: boolean;
}

export interface PasswordRequirementsProps {
  password: string;
}

export interface LoadingButtonProps {
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

// ============================================================================
// FORM DATA TYPES
// ============================================================================

export interface PropertyFormData {
  name: string;
  location: {
    lat: number;
    long: number;
  };
  type: string;
  physicalAddress: string;
  nearbyLandmark?: string;
  city: string;
  phoneNumber?: string;
  manager: string;
  status: string;
}

export interface TenantFormData {
  name: string;
  email: string;
  phone: string;
  unit: string;
  status: string;
  type: string;
  leaseStart: string;
  leaseEnd: string;
  rent: number;
  property: string;
}

export interface WorkerFormData {
  workerId: string;
  fullName: string;
  email: string;
  phone: string;
  idNumber: string;
  workerType: string;
  shift: string;
  location: string;
  salary: number;
  hireDate: Date;
  nextOfKin?: {
    name: string;
    relationship: string;
    phone: string;
  };
}

export interface VisitorFormData {
  fullName: string;
  phone: string;
  email?: string;
  idNumber: string;
  houseNumber: string;
  numberOfVisitors: number;
  itemsCarried?: string;
  comingFrom: string;
  visitorType: string;
  host: string;
  purpose?: string;
  comments?: string;
}

// export interface MaintenanceFormData {
//   title: string;
//   description: string;
//   priority: string;
//   status: string;
//   type: string;
//   unit: string;
//   reportedBy: string;
//   assignedTo?: string;
//   estimatedCost: number;
// }

export interface PayslipFormData {
  employeeId: string;
  period: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  paymentMethod: string;
  paymentDate: Date;
}
