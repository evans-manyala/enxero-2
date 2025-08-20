import * as z from "zod";

export const visitorSchema = z.object({
  id: z.string().optional(),
  fullName: z.string().min(1, "Full name is required"),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  idNumber: z.string().min(1, "ID number is required"),
  houseNumber: z.string().min(1, "House number is required"),
  numberOfVisitors: z.number().min(1, "Number of visitors must be at least 1"),
  itemsCarried: z.string().optional(),
  comingFrom: z.string().min(1, "Place of origin is required"),
  visitorType: z.enum([
    "personal_guest",
    "business_guest",
    "service_provider",
    "delivery",
    "contractor",
    "interview_candidate",
    "family_member",
    "other"
  ]),
  status: z.enum(["checked-in", "checked-out", "expected"]),
  isPhoneVerified: z.boolean().default(false),
  isIdVerified: z.boolean().default(false),
  isBlacklisted: z.boolean().default(false),
  checkInTime: z.date(),
  checkOutTime: z.date().optional(),
  host: z.string().min(1, "Host name is required"),
  purpose: z.string().optional(),
  comments: z.string().optional(),
  blacklistReason: z.string().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type Visitor = z.infer<typeof visitorSchema>; 