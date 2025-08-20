import { User } from '../auth/unifiedUser';
import { SubscriptionPlan } from '../subscription/plan';

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export interface SubscriptionState {
  plan: SubscriptionPlan | null;
  features: string[];
  usage: {
    storage: number;
    users: number;
    sms: number;
  };
}

export interface ReportState {
  widgets: unknown[];
  dashboards: unknown[];
  isLoading: boolean;
  error: string | null;
}

export interface RootState {
  auth: AuthState;
  subscription: SubscriptionState;
  report: ReportState;
} 