import { BaseEntity } from '../core';

export interface BillingInvoice extends BaseEntity {
  organizationId: string;
  subscriptionId: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  dueDate: Date;
  paidDate?: Date;
  items: BillingItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  notes?: string;
}

export interface BillingItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  type: 'subscription' | 'addon' | 'overage' | 'setup' | 'other';
}

export interface PaymentMethod extends BaseEntity {
  organizationId: string;
  type: 'credit_card' | 'bank_transfer' | 'paypal' | 'mobile_money';
  isDefault: boolean;
  isActive: boolean;
  // Credit card specific
  cardType?: string;
  lastFourDigits?: string;
  expiryDate?: string;
  // Bank transfer specific
  bankName?: string;
  accountNumber?: string;
  routingNumber?: string;
}

export interface BillingAddress extends BaseEntity {
  organizationId: string;
  type: 'billing' | 'shipping';
  isDefault: boolean;
  name: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface BillingSettings extends BaseEntity {
  organizationId: string;
  autoRenew: boolean;
  paymentMethodId?: string;
  billingAddressId?: string;
  taxExempt: boolean;
  taxId?: string;
  currency: string;
  timezone: string;
  invoicePrefix?: string;
  nextInvoiceNumber: number;
}

export interface BillingStats {
  totalRevenue: number;
  monthlyRecurringRevenue: number;
  annualRecurringRevenue: number;
  averageRevenuePerUser: number;
  churnRate: number;
  customerLifetimeValue: number;
  outstandingInvoices: number;
  overdueAmount: number;
} 