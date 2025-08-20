import * as z from "zod";

export const propertySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Property name is required"),
  location: z.object({
    lat: z.number(),
    long: z.number()
  }),
  type: z.enum(["Residential", "Commercial", "Industrial", "Mixed Use"]),
  physicalAddress: z.string().min(1, "Physical address is required"),
  nearbyLandmark: z.string().optional(),
  city: z.string().min(1, "City is required"),
  phoneNumber: z.string().optional(),
  manager: z.string().min(1, "Manager is required"),
  status: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type Property = z.infer<typeof propertySchema>; 