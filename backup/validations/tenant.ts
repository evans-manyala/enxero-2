import * as z from "zod";

export const tenantSchema = z.object({
  id: z.string().optional(),
  propertyId: z.string().min(1, "Property ID is required"),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  unit: z.string().min(1, "Unit is required"),
  status: z.enum(["Active", "Pending", "Past Due", "Terminated"]),
  type: z.enum(["Individual", "Corporate", "Student"]),
  leaseStart: z.string().min(1, "Lease start date is required"),
  leaseEnd: z.string().min(1, "Lease end date is required"),
  rent: z.number().min(0, "Rent must be a positive number"),
  property: z.string().min(1, "Property name is required"),
});

export type Tenant = z.infer<typeof tenantSchema>; 