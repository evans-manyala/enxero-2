import * as z from "zod";

export const maintenanceSchema = z.object({
  id: z.string().optional(),
  propertyId: z.string().min(1, "Property ID is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["pending", "in_progress", "completed", "cancelled"]),
  assignedTo: z.string().min(1, "Assignee is required"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  type: z.enum(["plumbing", "electrical", "structural", "hvac", "appliance", "other"]),
  unit: z.string().optional(),
  reportedBy: z.string().optional(),
  reportedAt: z.date().optional(),
  schedule: z.date().optional(),
  estimatedCost: z.number().optional(),
  completedAt: z.date().optional(),
});

export type Maintenance = z.infer<typeof maintenanceSchema>; 