import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SubscriptionPlan } from '@/types';

interface SubscriptionState {
  plan: SubscriptionPlan | null;
  features: string[];
  usage: {
    storage: number;
    users: number;
    sms: number;
  };
  isLoading: boolean;
  error: string | null;
}

const initialState: SubscriptionState = {
  plan: null,
  features: [],
  usage: {
    storage: 0,
    users: 0,
    sms: 0,
  },
  isLoading: false,
  error: null,
};

const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    setPlan: (state, action: PayloadAction<SubscriptionPlan | null>) => {
      state.plan = action.payload;
    },
    setFeatures: (state, action: PayloadAction<string[]>) => {
      state.features = action.payload;
    },
    setUsage: (state, action: PayloadAction<{ storage: number; users: number; sms: number }>) => {
      state.usage = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setPlan, setFeatures, setUsage, setLoading, setError } = subscriptionSlice.actions;
export default subscriptionSlice.reducer; 