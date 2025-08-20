import { BaseEntity } from '../core';

export interface Visitor extends BaseEntity {
  fullName: string;
  phone: string;
  email?: string;
  idNumber: string;
  houseNumber: string;
  numberOfVisitors: number;
  itemsCarried?: string;
  comingFrom: string;
  visitorType: 'personal_guest' | 'business_guest' | 'service_provider' | 'delivery' | 'contractor' | 'interview_candidate' | 'family_member' | 'other';
  status: 'checked-in' | 'checked-out' | 'expected';
  isPhoneVerified: boolean;
  isIdVerified: boolean;
  isBlacklisted: boolean;
  checkInTime: Date;
  checkOutTime?: Date;
  host: string;
  purpose?: string;
  comments?: string;
  blacklistReason?: string;
}

export interface Pass extends BaseEntity {
  visitorId: string;
  type: 'visitor' | 'contractor' | 'delivery' | 'service';
  validFrom: Date;
  validUntil: Date;
  status: 'active' | 'expired' | 'revoked';
  qrCode?: string;
}

export interface VMSSettings extends BaseEntity {
  autoExpirePasses: boolean;
  passValidityHours: number;
  requireApproval: boolean;
  blacklistEnabled: boolean;
  notificationsEnabled: boolean;
}

export interface VisitorStats {
  totalVisitors: number;
  checkedIn: number;
  checkedOut: number;
  expected: number;
  blacklisted: number;
} 