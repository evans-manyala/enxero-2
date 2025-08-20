import { create } from "zustand";
import { Tenant } from "@/types/business/tenant";

interface TenantStore {
  tenants: Tenant[];
  addTenant: (tenant: Omit<Tenant, "id">) => void;
  updateTenant: (id: string, tenant: Partial<Tenant>) => void;
  deleteTenant: (id: string) => void;
  getTenant: (id: string) => Tenant | undefined;
  setPropertyTenants: (propertyId: string, tenants: Tenant[]) => void;
}

const initialTenants: Tenant[] = [];

export const useTenantStore = create<TenantStore>((set, get) => ({
  tenants: initialTenants,
  
  addTenant: (tenant: Omit<Tenant, "id">) => {
    const newTenant: Tenant = {
      ...tenant,
      id: `TENANT-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state: TenantStore) => ({
      tenants: [...state.tenants, newTenant],
    }));
  },

  updateTenant: (id: string, tenant: Partial<Tenant>) => {
    set((state: TenantStore) => ({
      tenants: state.tenants.map((t: Tenant) =>
        t.id === id
          ? { ...t, ...tenant, updatedAt: new Date() }
          : t
      ),
    }));
  },

  deleteTenant: (id: string) => {
    set((state: TenantStore) => ({
      tenants: state.tenants.filter((t: Tenant) => t.id !== id),
    }));
  },

  getTenant: (id: string) => {
    return get().tenants.find((t: Tenant) => t.id === id);
  },

  setPropertyTenants: (propertyId: string, tenants: Tenant[]) => {
    set((state: TenantStore) => ({
      tenants: state.tenants.filter(t => t.propertyId !== propertyId).concat(tenants),
    }));
  },
})); 