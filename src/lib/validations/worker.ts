import * as z from "zod";

// Worker validation schema
export const workerSchema = z.object({
  id: z.string().optional(),
  propertyId: z.string().min(1, "Property ID is required"),
  workerId: z.string().min(1, "Worker ID is required"),
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  idNumber: z.string().min(1, "ID number is required"),
  workerType: z.enum(["Cleaner", "Gardener", "Maintenance", "Security", "Other"]),
  shift: z.enum(["Morning", "Afternoon", "Night", "Flexible"]),
  location: z.string().min(1, "Location is required"),
  status: z.enum(["active", "inactive", "suspended", "terminated"]),
  hireDate: z.date(),
  terminationDate: z.date().optional(),
  salary: z.number().min(0, "Salary must be a positive number"),
  nextOfKin: z.object({
    name: z.string().min(1, "Next of kin name is required"),
    relationship: z.string().min(1, "Relationship is required"),
    phone: z.string().min(1, "Next of kin phone is required"),
  }).optional(),
  title: z.enum(["Mr.", "Mrs.", "Ms.", "Dr.", "Prof.", "Hon."]).optional(),
  workerPicture: z.string().optional(),
  policeClearanceNumber: z.string().optional(),
  policeClearanceExpiry: z.date().optional(),
  licenseNumber: z.string().optional(),
  licenseExpiry: z.date().optional(),
  lastActive: z.date(),
  isUser: z.boolean(),
  isEmployee: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Worker Schedule validation schema
export const workerScheduleSchema = z.object({
  id: z.string().optional(),
  workerId: z.string().min(1, "Worker ID is required"),
  shiftId: z.string().min(1, "Shift ID is required"),
  date: z.date(),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  status: z.enum(["scheduled", "completed", "absent", "late"]),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Shift validation schema
export const shiftSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Shift name is required"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  color: z.string().min(1, "Color is required"),
  workersRequired: z.number().min(1, "Workers required must be at least 1"),
  workersAssigned: z.number().min(0, "Workers assigned cannot be negative"),
  isActive: z.boolean(),
  monday: z.object({
    startTime: z.string(),
    endTime: z.string(),
    breakStart: z.string().optional(),
    breakEnd: z.string().optional(),
    isActive: z.boolean(),
  }).optional(),
  tuesday: z.object({
    startTime: z.string(),
    endTime: z.string(),
    breakStart: z.string().optional(),
    breakEnd: z.string().optional(),
    isActive: z.boolean(),
  }).optional(),
  wednesday: z.object({
    startTime: z.string(),
    endTime: z.string(),
    breakStart: z.string().optional(),
    breakEnd: z.string().optional(),
    isActive: z.boolean(),
  }).optional(),
  thursday: z.object({
    startTime: z.string(),
    endTime: z.string(),
    breakStart: z.string().optional(),
    breakEnd: z.string().optional(),
    isActive: z.boolean(),
  }).optional(),
  friday: z.object({
    startTime: z.string(),
    endTime: z.string(),
    breakStart: z.string().optional(),
    breakEnd: z.string().optional(),
    isActive: z.boolean(),
  }).optional(),
  saturday: z.object({
    startTime: z.string(),
    endTime: z.string(),
    breakStart: z.string().optional(),
    breakEnd: z.string().optional(),
    isActive: z.boolean(),
  }).optional(),
  sunday: z.object({
    startTime: z.string(),
    endTime: z.string(),
    breakStart: z.string().optional(),
    breakEnd: z.string().optional(),
    isActive: z.boolean(),
  }).optional(),
  breakOut: z.string().optional(),
  breakIn: z.string().optional(),
  status: z.enum(["draft", "active", "suspended"]),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Calendar validation schema
export const calendarSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Calendar name is required"),
  description: z.string().optional(),
  shiftIds: z.array(z.string()).min(1, "At least one shift is required"),
  isActive: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Day Schedule validation schema
export const dayScheduleSchema = z.object({
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  breakStart: z.string().optional(),
  breakEnd: z.string().optional(),
  isActive: z.boolean(),
});

// Schedule assignment validation schema
export const scheduleAssignmentSchema = z.object({
  workerId: z.string().min(1, "Worker ID is required"),
  shiftId: z.string().min(1, "Shift ID is required"),
  date: z.date(),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
});

// Schedule conflict validation schema
export const scheduleConflictSchema = z.object({
  workerId: z.string(),
  date: z.date(),
  shiftId: z.string(),
  conflicts: z.array(z.object({
    id: z.string(),
    startTime: z.string(),
    endTime: z.string(),
    shiftName: z.string(),
  })),
});

// Export types
export type Worker = z.infer<typeof workerSchema>;
export type WorkerSchedule = z.infer<typeof workerScheduleSchema>;
export type Shift = z.infer<typeof shiftSchema>;
export type Calendar = z.infer<typeof calendarSchema>;
export type DaySchedule = z.infer<typeof dayScheduleSchema>;
export type ScheduleAssignment = z.infer<typeof scheduleAssignmentSchema>;
export type ScheduleConflict = z.infer<typeof scheduleConflictSchema>; 