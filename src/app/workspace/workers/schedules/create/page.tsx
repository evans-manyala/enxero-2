"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { ChevronLeft, Clock, Save, Printer } from 'lucide-react';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified/Input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { FormField } from '@/components/ui/unified/FormField';
import { Label } from '@/components/ui/unified/Label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { DateRange } from "react-day-picker";
import { Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { useWorkerStore } from '@/hooks/stores/unifiedStoreHook';
import { shiftSchema } from '@/lib/validations/worker';
import { Shift } from "@/types/business";
import { ScheduleTemplate, ScheduleAnalytics } from '@/types/business/scheduling';

import { Search, Users } from "lucide-react";

const steps = [
  { id: "workspace", title: "Workspace", description: "Select or create a workspace" },
  { id: "shift-type", title: "Shift Type", description: "Choose shift pattern" },
  { id: "advanced", title: "Advanced", description: "Set advanced options" },
  { id: "inactive-days", title: "Inactive Days", description: "Set non-working days" },
  { id: "calendar-view", title: "Calendar View", description: "Apply shifts to calendar" },
  { id: "review", title: "Review & Save", description: "Preview and publish schedule" },
];

// Validation schemas
const workspaceFormSchema = z.object({
  workspace: z.string().min(1, "Workspace is required"),
  property: z.string().optional(),
});

const shiftTypeFormSchema = z.object({
  type: z.enum(["fixed", "rotational"]),
});

const _fixedShiftSchema = shiftSchema.pick({
  name: true,
  startTime: true,
  endTime: true,
  color: true,
  workersRequired: true,
}).extend({
  duration: z.string(),
  breakDuration: z.string(),
  breakStartTime: z.string(),
  breakEndTime: z.string(),
  workersNeeded: z.number().min(1, "Required workers is required"),
});

const _rotationalShiftSchema = z.object({
  maxHoursPerWorker: z.number().min(1).max(40),
  breakDuration: z.number().min(15).max(120),
  workersPerShift: z.number().min(1).max(20),
  shifts: z.array(shiftSchema.pick({
    id: true,
    name: true,
    startTime: true,
    endTime: true,
    color: true,
    workersRequired: true,
  }).extend({
    breakStartTime: z.string(),
    breakEndTime: z.string(),
    workersNeeded: z.number(),
  })),
});

const templateSchema = z.object({
  templateId: z.string().optional(),
  useTemplate: z.boolean().default(false),
});

const advancedSchema = z.object({
  isRecurring: z.boolean().default(false),
  recurrencePattern: z.object({
    type: z.enum(['daily', 'weekly', 'monthly', 'yearly']).optional(),
    interval: z.number().min(1).optional(),
    daysOfWeek: z.array(z.number()).optional(),
    endDate: z.date().optional(),
    maxOccurrences: z.number().min(1).optional(),
  }).optional(),
  requireApproval: z.boolean().default(false),
  approvalThreshold: z.number().min(1).max(40).optional(),
  enableNotifications: z.boolean().default(true),
  reminderTime: z.number().min(15).max(120).default(30),
});

const analyticsSchema = z.object({
  showAnalytics: z.boolean().default(true),
  includeReports: z.boolean().default(false),
  exportFormat: z.enum(['pdf', 'excel', 'csv']).default('pdf'),
});

const inactiveDaysSchema = z.object({
  days: z.array(z.object({
    day: z.string(),
    isActive: z.boolean(),
    fallbackWorkspace: z.string().optional(),
  })),
});

const formSchema = z.object({
  workspace: workspaceFormSchema,
  template: templateSchema,
  shiftType: shiftTypeFormSchema,
  shiftDetails: z.discriminatedUnion("type", [
    z.object({ 
      type: z.literal("fixed"), 
      details: _fixedShiftSchema
    }),
    z.object({ 
      type: z.literal("rotational"), 
      details: _rotationalShiftSchema
    }),
  ]),
  advanced: advancedSchema,
  inactiveDays: inactiveDaysSchema,
  analytics: analyticsSchema,
});

const newWorkspaceSchema = z.object({
  name: z.string().min(1, "Workspace name is required"),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;
type NewWorkspaceValues = z.infer<typeof newWorkspaceSchema>;

export default function CreateSchedulePage() {
  const router = useRouter();
  
  const workerStore = useWorkerStore();
  const storeWorkers = workerStore.state.workers || [];
  const _storeShifts: Array<{ id: string; name: string; startTime: string; endTime: string; color: string; workersRequired: number }> = [];
  const _storeAddShift = workerStore.setState;
  const _storeUpdateShift = workerStore.setState;
  const _storeDeleteShift = workerStore.setState;

  const safeStoreWorkers = storeWorkers as Array<{ id: string; fullName?: string; workerType?: string; location?: string }>;

  // Local state
  const [currentStep, setCurrentStep] = useState(0);
  const [_selectedShiftTab, _setSelectedShiftTab] = useState("fixed");
  const [shiftType, setShiftType] = useState("fixed");
  const [_selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [_showNewWorkspaceDialog, setShowNewWorkspaceDialog] = useState(false);
  const [_showWorkerModal, _setShowWorkerModal] = useState(false);
  const [_selectedTemplate, _setSelectedTemplate] = useState<ScheduleTemplate | null>(null);
  const [_scheduleAnalytics, _setScheduleAnalytics] = useState<ScheduleAnalytics | null>(null);
  const [_showAnalyticsPreview, _setShowAnalyticsPreview] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [_assignedShifts, _setAssignedShifts] = useState<Record<string, string>>({});
  const [_useExistingShifts, _setUseExistingShifts] = useState(false);
  const [workspaces, _setWorkspaces] = useState([
    { id: "factory-floor", name: "Factory Floor" },
    { id: "security-office", name: "Security Office" },
  ]);
  const [_shifts, setShifts] = useState<Array<Partial<Shift> & {
    breakStartTime: string;
    breakEndTime: string;
    workersNeeded: number;
  }>>([]);
  const [selectedWorkers, setSelectedWorkers] = useState<{ [key: string]: string[] }>({});
  const [_selectedShift, _setSelectedShift] = useState<{
    date: string;
    shiftId: string;
  } | null>(null);
  const [_currentViewMonth, _setCurrentViewMonth] = useState(new Date());
  const [showWorkerAssignmentDialog, setShowWorkerAssignmentDialog] = useState(false);
  const [selectedDayForAssignment, setSelectedDayForAssignment] = useState<{
    date: string;
    dateObj: Date;
    shiftId: string;
    shiftName: string;
    workersNeeded: number;
    assignedWorkers: string[];
  } | null>(null);
  const [workerSearch, setWorkerSearch] = useState("");
  const [workerRoleFilter, setWorkerRoleFilter] = useState("");
  const [workerDepartmentFilter, setWorkerDepartmentFilter] = useState("");
  const assignedWorkerIds = selectedDayForAssignment?.assignedWorkers || [];
  
  const isWorkerSelected = (workerId: string) => {
    return assignedWorkerIds.includes(workerId);
  };
  
  const selectedWorkersCount = assignedWorkerIds.length;
  
  const filteredAllWorkers = safeStoreWorkers.filter((w) =>
    (!workerSearch || w.fullName?.toLowerCase().includes(workerSearch.toLowerCase())) &&
    (workerRoleFilter === "all" || !workerRoleFilter || w.workerType === workerRoleFilter) &&
    (workerDepartmentFilter === "all" || !workerDepartmentFilter || w.location === workerDepartmentFilter)
  );
  
  const _filteredAvailableWorkers = safeStoreWorkers.filter((w) =>
    !assignedWorkerIds.includes(w.id) &&
    (!workerSearch || w.fullName?.toLowerCase().includes(workerSearch.toLowerCase())) &&
    (workerRoleFilter === "all" || !workerRoleFilter || w.workerType === workerRoleFilter) &&
    (workerDepartmentFilter === "all" || !workerDepartmentFilter || w.location === workerDepartmentFilter)
  );
  
  const _filteredAssignedWorkers = safeStoreWorkers.filter((w) =>
    assignedWorkerIds.includes(w.id) &&
    (!workerSearch || w.fullName?.toLowerCase().includes(workerSearch.toLowerCase())) &&
    (workerRoleFilter === "all" || !workerRoleFilter || w.workerType === workerRoleFilter) &&
    (workerDepartmentFilter === "all" || !workerDepartmentFilter || w.location === workerDepartmentFilter)
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      workspace: {
        workspace: "",
        property: "",
      },
      shiftType: {
        type: "fixed",
      },
      shiftDetails: {
        type: "fixed",
        details: {
          name: "",
          startTime: "06:00",
          endTime: "",
          duration: "",
          breakDuration: "",
          breakStartTime: "",
          breakEndTime: "",
          color: "",
          workersNeeded: 0,
        },
      },
      inactiveDays: {
        days: [
          { day: "Monday", isActive: false },
          { day: "Tuesday", isActive: false },
          { day: "Wednesday", isActive: false },
          { day: "Thursday", isActive: false },
          { day: "Friday", isActive: false },
          { day: "Saturday", isActive: false },
          { day: "Sunday", isActive: false },
        ],
      },
    },
  });

  const _newWorkspaceForm = useForm<NewWorkspaceValues>({
    resolver: zodResolver(newWorkspaceSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const maxHours = form.watch("shiftDetails.details.maxHoursPerWorker");
  const _isMaxHoursValid = maxHours > 0 && maxHours <= 24;

  const nextStep = () => {
    if (currentStep === 2 && shiftType === "fixed") {
      const shiftData = {
        id: "fixed-shift",
        name: form.getValues("shiftDetails.details.name") || "",
        startTime: form.getValues("shiftDetails.details.startTime"),
        endTime: form.getValues("shiftDetails.details.endTime"),
        breakStartTime: form.getValues("shiftDetails.details.breakStartTime"),
        breakEndTime: form.getValues("shiftDetails.details.breakEndTime"),
        color: form.getValues("shiftDetails.details.color"),
        workersNeeded: 0,
        workersRequired: 0,
      };
      setShifts([shiftData]);
    }
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const onSubmit = (data: FormValues) => {
    console.log(data);
    router.push('/workspace/workers/schedules');
  };

  const handleWorkspaceSelect = (value: string) => {
    if (value === "new") {
      setShowNewWorkspaceDialog(true);
    } else {
      form.setValue("workspace.workspace", value);
    }
  };

  const calculateBreakTimes = (startTime: string, endTime: string, breakDuration: string | number) => {
    const [startHour, startMinute] = startTime.split(':').map(Number);
    const [endHour, endMinute] = endTime.split(':').map(Number);
    
    const startInMinutes = startHour * 60 + startMinute;
    const endInMinutes = endHour * 60 + endMinute;
    const breakDurationInMinutes = typeof breakDuration === 'string' ? parseInt(breakDuration) : breakDuration;
    
    let shiftDuration = endInMinutes - startInMinutes;
    if (shiftDuration < 0) {
      shiftDuration += 24 * 60;
    }
    
    const breakStartInMinutes = startInMinutes + Math.floor(shiftDuration / 2);
    const breakEndInMinutes = breakStartInMinutes + breakDurationInMinutes;
    
    const pad = (n: number) => n.toString().padStart(2, '0');
    const breakStartTime = `${pad(Math.floor(breakStartInMinutes / 60) % 24)}:${pad(breakStartInMinutes % 60)}`;
    const breakEndTime = `${pad(Math.floor(breakEndInMinutes / 60) % 24)}:${pad(breakEndInMinutes % 60)}`;
    
    form.setValue("shiftDetails.details.breakStartTime", breakStartTime);
    form.setValue("shiftDetails.details.breakEndTime", breakEndTime);
  };

  const calculateEndTime = (startTime: string, duration: string) => {
    if (!startTime || !duration) return;
    
    const [startHour, startMinute] = startTime.split(':').map(Number);
    const durationInMinutes = parseFloat(duration) * 60;
    
    const startInMinutes = startHour * 60 + startMinute;
    const endInMinutes = startInMinutes + durationInMinutes;
    
    const pad = (n: number) => n.toString().padStart(2, '0');
    const endTime = `${pad(Math.floor(endInMinutes / 60) % 24)}:${pad(endInMinutes % 60)}`;
    
    form.setValue("shiftDetails.details.endTime", endTime);
    
    const breakDuration = form.getValues("shiftDetails.details.breakDuration");
    if (breakDuration) {
      calculateBreakTimes(startTime, endTime, String(breakDuration));
    }
  };

  const _calculateShiftDuration = (startTime: string, endTime: string) => {
    if (!startTime || !endTime) return 0;
    
    const [startHour, startMinute] = startTime.split(':').map(Number);
    const [endHour, endMinute] = endTime.split(':').map(Number);
    
    const startInMinutes = startHour * 60 + startMinute;
    const endInMinutes = endHour * 60 + endMinute;
    
    let shiftDuration = endInMinutes - startInMinutes;
    if (shiftDuration < 0) {
      shiftDuration += 24 * 60;
    }
    
    return shiftDuration;
  };

  useEffect(() => {
    if (dateRange?.from && dateRange?.to) {
      const dates = eachDayOfInterval({
        start: dateRange.from,
        end: dateRange.to
      });
      setSelectedDates(dates);
    } else {
      setSelectedDates([]);
    }
  }, [dateRange]);

  const _isDateInSelectedRange = (date: Date) => {
    if (!dateRange?.from || !dateRange?.to) {
      return false;
    }
    
    const currentDate = new Date(date);
    currentDate.setHours(0, 0, 0, 0);
    const fromDate = new Date(dateRange.from);
    fromDate.setHours(0, 0, 0, 0);
    const toDate = new Date(dateRange.to);
    toDate.setHours(0, 0, 0, 0);
    
    return currentDate >= fromDate && currentDate <= toDate;
  };

  const handleDayCardClick = (date: Date, shiftId: string, shiftName: string, workersNeeded: number) => {
    const dateString = format(date, "yyyy-MM-dd");
    const assignedWorkers = selectedWorkers[`${dateString}-${shiftId}`] || [];
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const currentDate = new Date(date);
    currentDate.setHours(0, 0, 0, 0);
    const isPastOrToday = currentDate <= today;
    
    const dayName = format(date, 'EEEE');
    const inactiveDay = form.getValues("inactiveDays.days").find(d => d.day === dayName);
    const isInactive = inactiveDay && !inactiveDay.isActive;
    
    const isInSelectedRange = _isDateInSelectedRange(date);
    
    if (!isPastOrToday && !isInactive && isInSelectedRange) {
      setSelectedDayForAssignment({
        date: dateString,
        dateObj: date,
        shiftId,
        shiftName,
        workersNeeded,
        assignedWorkers,
      });
      setShowWorkerAssignmentDialog(true);
    }
  };

  const handleWorkerAssignment = (workerId: string) => {
    if (!selectedDayForAssignment) {
      return;
    }

    const key = `${selectedDayForAssignment.date}-${selectedDayForAssignment.shiftId}`;
    const currentWorkers = selectedWorkers[key] || [];

    if (currentWorkers.includes(workerId)) {
      setSelectedWorkers((prev) => ({
        ...prev,
        [key]: currentWorkers.filter(id => id !== workerId)
      }));
    } else {
      if (currentWorkers.length >= selectedDayForAssignment.workersNeeded) {
        alert(`Maximum number of workers (${selectedDayForAssignment.workersNeeded}) already assigned to this shift.`);
        return;
      }

      setSelectedWorkers((prev) => ({
        ...prev,
        [key]: [...currentWorkers, workerId]
      }));
    }
  };

  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-2 pt-6 px-6">
          <button onClick={() => router.back()} className="p-2 rounded hover:bg-muted transition-colors">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Create New Schedule</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Set up a new worker schedule for your workspace
            </p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={cn(
                "flex items-center",
                index !== steps.length - 1 && "flex-1"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 text-xs sm:text-sm",
                  currentStep >= index
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-muted-foreground/25"
                )}
              >
                {index + 1}
              </div>
              {index !== steps.length - 1 && (
                <div
                  className={cn(
                    "flex-1 h-0.5 mx-2 sm:mx-4",
                    currentStep > index ? "bg-primary" : "bg-muted-foreground/25"
                  )}
                />
              )}
            </div>
          ))}
        </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className={cn("space-y-6", currentStep === 2 && "pb-20")}>
            {/* Step Content */}
            <Card>
              <CardHeader>
                <CardTitle>{steps[currentStep].title}</CardTitle>
                <CardDescription>{steps[currentStep].description}</CardDescription>
              </CardHeader>
              <CardContent>
                {currentStep === 0 && (
                  <div className="space-y-4">
                                        <div className="space-y-2">
                        <Label htmlFor="workspace.workspace" className="text-sm font-medium leading-none">
                          Workspace
                        </Label>
                        <p className="text-sm text-muted-foreground">Select the workspace for this schedule</p>
                          <Select
                            onValueChange={handleWorkspaceSelect}
                          defaultValue={form.getValues("workspace.workspace")}
                          >
                              <SelectTrigger>
                                <SelectValue placeholder="Select a workspace" />
                              </SelectTrigger>
                            <SelectContent>
                              {workspaces.map((workspace) => (
                                <SelectItem key={workspace.id} value={workspace.id}>
                                  {workspace.name}
                                </SelectItem>
                              ))}
                              <SelectItem value="new">+ Create New Workspace</SelectItem>
                            </SelectContent>
                          </Select>
                      </div>

                  <div className="space-y-2">
                    <Label htmlFor="workspace.property" className="text-sm font-medium leading-none">
                      Property (Optional)
                    </Label>
                    <p className="text-sm text-muted-foreground">Select a specific property if applicable</p>
                          <Select
                      onValueChange={(value) => form.setValue("workspace.property", value)}
                      defaultValue={form.getValues("workspace.property")}
                          >
                              <SelectTrigger>
                                <SelectValue placeholder="Select a property" />
                              </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="main-building">Main Building</SelectItem>
                              <SelectItem value="warehouse">Warehouse</SelectItem>
                            </SelectContent>
                          </Select>
                  </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="shiftType.type" className="text-sm font-medium leading-none">
                      Shift Type
                    </Label>
                    <p className="text-sm text-muted-foreground">Choose the type of shift pattern for your schedule</p>
                          <RadioGroup
                      onValueChange={(value: "fixed" | "rotational") => {
                        form.setValue("shiftType.type", value);
                        setShiftType(value);
                              if (value === "fixed") {
                                form.reset({
                                  ...form.getValues(),
                                  shiftDetails: {
                                    type: "fixed",
                                    details: {
                                      name: "",
                                      startTime: "06:00",
                                      endTime: "",
                                      duration: "",
                                      breakDuration: "",
                                      breakStartTime: "",
                                      breakEndTime: "",
                                      color: "",
                                      workersNeeded: 0,
                                    },
                                  },
                                });
                              }
                            }}
                      value={form.watch("shiftType.type")}
                            className="flex flex-col gap-4 sm:grid sm:grid-cols-2"
                          >
                            <div>
                              <RadioGroupItem
                                value="fixed"
                                id="fixed"
                                className="peer sr-only"
                              />
                              <label
                                htmlFor="fixed"
                                className="block cursor-pointer"
                              >
                                <Card className={cn(
                                  "transition-colors",
                              form.watch("shiftType.type") === "fixed" && "border-primary bg-primary/5"
                                )}>
                                  <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2">
                                      <Clock className="h-4 w-4" />
                                      Fixed Shift
                                    </CardTitle>
                                    <CardDescription>
                                      Same schedule every day with consistent hours
                                    </CardDescription>
                                  </CardHeader>
                                </Card>
                              </label>
                            </div>
                            <div>
                              <RadioGroupItem
                                value="rotational"
                                id="rotational"
                                className="peer sr-only"
                              />
                              <label
                                htmlFor="rotational"
                                className="block cursor-pointer"
                              >
                                <Card className={cn(
                                  "transition-colors",
                              form.watch("shiftType.type") === "rotational" && "border-primary bg-primary/5"
                                )}>
                                  <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2">
                                      <CalendarIcon className="h-4 w-4" />
                                      Rotational Shift
                                    </CardTitle>
                                    <CardDescription>
                                      Rotating schedule pattern with varying hours
                                    </CardDescription>
                                  </CardHeader>
                                </Card>
                              </label>
                            </div>
                          </RadioGroup>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-4 pb-6">
                  {shiftType === "fixed" ? (
                            <div className="space-y-4">
                              <FormField
                                control={form.control}
                                name="shiftDetails.details.name"
                        label="Shift Name"
                        description="Enter a descriptive name for this shift"
                        placeholder="e.g., Morning Shift"
                              />

                              <FormField
                                control={form.control}
                                name="shiftDetails.details.workersNeeded"
                        label="Required Workers"
                        description="Number of workers needed for this shift"
                        placeholder="Enter number of workers"
                        type="number"
                              />

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="shiftDetails.details.duration" className="text-sm font-medium leading-none">
                            Shift Duration (hours)
                          </Label>
                          <p className="text-sm text-muted-foreground">Total duration of the shift in hours (1-24 hours)</p>
                                        <Input 
                            id="shiftDetails.details.duration"
                                          type="number" 
                                          min={1}
                                          max={24}
                                          step={0.5}
                            placeholder="Enter shift duration"
                            value={form.watch("shiftDetails.details.duration")}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                            const startTime = form.getValues("shiftDetails.details.startTime");
                                            const duration = e.target.value;
                                            const breakDuration = form.getValues("shiftDetails.details.breakDuration");
                              form.setValue("shiftDetails.details.duration", duration);
                                            if (startTime && duration) {
                                              calculateEndTime(startTime, String(duration));
                                              if (breakDuration) {
                                                const endTime = form.getValues("shiftDetails.details.endTime");
                                                if (endTime) {
                                                  calculateBreakTimes(startTime, endTime, String(breakDuration));
                                                }
                                              }
                                            }
                                          }}
                                        />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="shiftDetails.details.breakDuration" className="text-sm font-medium leading-none">
                            Break Duration (minutes)
                          </Label>
                          <p className="text-sm text-muted-foreground">Duration of break time (15-120 minutes)</p>
                                      <Input 
                            id="shiftDetails.details.breakDuration"
                                        type="number" 
                                        min={15}
                                        max={120}
                                        step={15}
                            placeholder="Enter break duration"
                            value={form.watch("shiftDetails.details.breakDuration")}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                          const startTime = form.getValues("shiftDetails.details.startTime");
                                          const endTime = form.getValues("shiftDetails.details.endTime");
                                          const breakDuration = e.target.value;
                              form.setValue("shiftDetails.details.breakDuration", breakDuration);
                                          if (startTime && endTime && breakDuration) {
                                            calculateBreakTimes(startTime, endTime, String(breakDuration));
                                          }
                                        }}
                          />
                        </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="shiftDetails.details.startTime" className="text-sm font-medium leading-none">
                            Start Time
                          </Label>
                          <p className="text-sm text-muted-foreground">When the shift begins</p>
                                        <Input 
                            id="shiftDetails.details.startTime"
                                          type="time" 
                            placeholder="Select start time"
                            value={form.watch("shiftDetails.details.startTime")}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                            const startTime = e.target.value;
                                            const duration = form.getValues("shiftDetails.details.duration");
                                            const breakDuration = form.getValues("shiftDetails.details.breakDuration");
                              form.setValue("shiftDetails.details.startTime", startTime);
                                            if (startTime && duration) {
                                              calculateEndTime(startTime, String(duration));
                                              if (breakDuration) {
                                                const endTime = form.getValues("shiftDetails.details.endTime");
                                                if (endTime) {
                                                  calculateBreakTimes(startTime, endTime, String(breakDuration));
                                                }
                                              }
                                            }
                                          }}
                                        />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="shiftDetails.details.endTime" className="text-sm font-medium leading-none">
                            End Time
                          </Label>
                          <p className="text-sm text-muted-foreground">When the shift ends</p>
                                        <Input 
                            id="shiftDetails.details.endTime"
                                          type="time" 
                            placeholder="Select end time"
                            value={form.watch("shiftDetails.details.endTime")}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                            const startTime = form.getValues("shiftDetails.details.startTime");
                                            const endTime = e.target.value;
                                            const breakDuration = form.getValues("shiftDetails.details.breakDuration");
                              form.setValue("shiftDetails.details.endTime", endTime);
                                            if (startTime && endTime && breakDuration) {
                                              calculateBreakTimes(startTime, endTime, String(breakDuration));
                                            }
                                          }}
                                />
                        </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                  control={form.control}
                                  name="shiftDetails.details.breakStartTime"
                          label="Break Start Time"
                          description="Auto-calculated based on shift duration"
                          placeholder="Auto-calculated"
                          type="time"
                          readOnly
                                />

                                <FormField
                                  control={form.control}
                                  name="shiftDetails.details.breakEndTime"
                          label="Break End Time"
                          description="Auto-calculated based on shift duration"
                          placeholder="Auto-calculated"
                          type="time"
                          readOnly
                                />
                              </div>

                      <div className="space-y-2">
                        <Label htmlFor="shiftDetails.details.color" className="text-sm font-medium leading-none">
                          Shift Color
                        </Label>
                        <p className="text-sm text-muted-foreground">Choose a color to represent this shift</p>
                                      <div className="flex items-center space-x-2">
                                        <Input
                                          type="color"
                                          className="w-12 h-8 p-1"
                            value={form.watch("shiftDetails.details.color")}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                              form.setValue("shiftDetails.details.color", e.target.value);
                            }}
                                        />
                                        <Input
                                          type="text"
                                          className="flex-1"
                            value={form.watch("shiftDetails.details.color")}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                              form.setValue("shiftDetails.details.color", e.target.value);
                            }}
                            placeholder="#3b82f6"
                                        />
                                      </div>
                      </div>
                            </div>
                          ) : (
                            <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="shiftDetails.details.maxHoursPerWorker" className="text-sm font-medium leading-none">
                          Maximum Hours Per Worker
                        </Label>
                        <p className="text-sm text-muted-foreground">Maximum number of hours a worker can be scheduled per week</p>
                                      <Input
                          id="shiftDetails.details.maxHoursPerWorker"
                                        type="number"
                                        min={1}
                                        max={40}
                          placeholder="Enter maximum hours"
                          value={form.watch("shiftDetails.details.maxHoursPerWorker")}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const value = parseInt(e.target.value);
                            form.setValue("shiftDetails.details.maxHoursPerWorker", value);
                          }}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="shiftDetails.details.workersPerShift" className="text-sm font-medium leading-none">
                          Number of Workers Needed Per Shift
                        </Label>
                        <p className="text-sm text-muted-foreground">Number of workers required for each shift</p>
                                      <Input
                          id="shiftDetails.details.workersPerShift"
                                        type="number"
                                        min={1}
                                        max={20}
                          placeholder="Enter number of workers"
                          value={form.watch("shiftDetails.details.workersPerShift")}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const value = parseInt(e.target.value);
                            form.setValue("shiftDetails.details.workersPerShift", value);
                          }}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="shiftDetails.details.breakDuration" className="text-sm font-medium leading-none">
                          Break Duration (minutes)
                        </Label>
                        <p className="text-sm text-muted-foreground">Duration of break time (15-120 minutes)</p>
                                      <Input 
                          id="shiftDetails.details.breakDuration"
                                        type="number" 
                                        min={15}
                                        max={120}
                                        step={15}
                          placeholder="Enter break duration"
                          value={form.watch("shiftDetails.details.breakDuration")}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                          const startTime = form.getValues("shiftDetails.details.startTime");
                                          const endTime = form.getValues("shiftDetails.details.endTime");
                                          const breakDuration = e.target.value;
                            form.setValue("shiftDetails.details.breakDuration", breakDuration);
                                          if (startTime && endTime && breakDuration) {
                                            calculateBreakTimes(startTime, endTime, String(breakDuration));
                                          }
                                        }}
                                      />
                                    </div>
                                  </div>
                                )}
                  </div>
                )}



                {currentStep === 3 && (
                  <div className="space-y-4">
                    <div className="text-center mb-4">
                      <h3 className="text-lg font-semibold">Inactive Days</h3>
                      <p className="text-sm text-muted-foreground">
                        Check the days when workers should not be scheduled
                      </p>
                    </div>
                    {form.getValues("inactiveDays.days").map((day, index) => (
                    <div key={day.day} className="space-y-2">
                      <Label htmlFor={`inactiveDays.days.${index}.isActive`} className="text-sm font-medium leading-none">
                        {day.day}
                      </Label>
                      <p className="text-sm text-muted-foreground">Mark {day.day} as {day.isActive ? "inactive" : "active"}</p>
                              <div className="flex items-center space-x-2">
                                <Checkbox
                          checked={form.watch(`inactiveDays.days.${index}.isActive`)}
                          onCheckedChange={(checked) => {
                            form.setValue(`inactiveDays.days.${index}.isActive`, checked as boolean);
                          }}
                        />
                        <span className="text-sm font-normal">
                          {day.day} - {form.watch(`inactiveDays.days.${index}.isActive`) ? "Active" : "Inactive"}
                        </span>
                              </div>
                    </div>
                    ))}
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-4">
                  <div className="text-center mb-4">
                    <h3 className="text-lg font-semibold">Calendar View</h3>
                    <p className="text-sm text-muted-foreground">
                      Select dates and assign workers to shifts
                    </p>
                            </div>
                    
                  <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:justify-between sm:space-x-2 sm:space-y-0">
                        <span className="text-sm font-medium">Schedule Date Range:</span>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "justify-start text-left font-normal w-full sm:w-auto",
                                !dateRange && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {dateRange?.from ? (
                                dateRange.to ? (
                                  <>
                                    {format(dateRange.from, "LLL dd, y")} -{" "}
                                    {format(dateRange.to, "LLL dd, y")}
                                  </>
                                ) : (
                                  format(dateRange.from, "LLL dd, y")
                                )
                              ) : (
                                <span>Pick a date range</span>
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <CalendarComponent
                              initialFocus
                              mode="range"
                              defaultMonth={dateRange?.from}
                              selected={dateRange}
                              onSelect={setDateRange}
                              numberOfMonths={2}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                  
                      <div className="text-sm text-muted-foreground">
                        {dateRange?.from && dateRange?.to && (
                          <span>
                            {Math.ceil((dateRange.to.getTime() - dateRange.from.getTime()) / (1000 * 60 * 60 * 24))} days selected
                          </span>
                        )}
                    </div>
                    
                  {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1 text-xs font-medium text-center text-muted-foreground sm:gap-4 sm:text-sm">
                          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                            <div key={day}>{day}</div>
                          ))}
                        </div>
                        <div className="grid grid-cols-7 gap-1 sm:gap-4">
                          {(() => {
                                const start = startOfMonth(_currentViewMonth);
    const end = endOfMonth(_currentViewMonth);
                            const startDay = start.getDay();
                            const daysInMonth = end.getDate();
                            
                            const days = [];
                            
                            // Add empty cells for days before the 1st of the month
                            for (let i = 0; i < startDay; i++) {
                              days.push(<div key={`empty-${i}`} className="h-16 sm:h-24"></div>);
                            }
                            
                            // Add all days of the month
                            for (let day = 1; day <= daysInMonth; day++) {
                              const date = new Date(_currentViewMonth.getFullYear(), _currentViewMonth.getMonth(), day);
                              const dateString = format(date, "yyyy-MM-dd");
                              
                              // Check if date is in the past or today
                              const today = new Date();
                              today.setHours(0, 0, 0, 0);
                              const currentDate = new Date(date);
                              currentDate.setHours(0, 0, 0, 0);
                              const isPastOrToday = currentDate <= today;
                              
                              // Check if this day is inactive
                              const dayName = format(date, 'EEEE');
                              const inactiveDay = form.getValues("inactiveDays.days").find(d => d.day === dayName);
                              const isInactive = inactiveDay && !inactiveDay.isActive;
                              
                              // Check if date is within selected range
                              const isInSelectedRange = _isDateInSelectedRange(date);
                              
                              days.push(
                                <div 
                                  key={dateString} 
                                  className={cn(
                                    "flex flex-col items-center p-1 space-y-1 sm:p-3 sm:space-y-2 sm:border sm:rounded-lg sm:shadow-sm",
                                    (isPastOrToday || isInactive) && "opacity-50 cursor-not-allowed",
                                    !isPastOrToday && !isInactive && isInSelectedRange && "cursor-pointer hover:bg-muted/50 transition-colors sm:hover:bg-muted/50"
                                  )}
                            onClick={() => handleDayCardClick(date, "shift-1", "Morning Shift", 2)}
                                >
                                  <div className={cn(
                                    "text-sm font-semibold sm:text-lg",
                                    (isPastOrToday || isInactive) && "text-muted-foreground"
                                  )}>
                                    {day}
                  </div>
                                  {isInactive ? (
                                    <span className="inline-block rounded px-1 py-0.5 text-xs font-medium bg-gray-500 text-white">
                                Inactive
                                    </span>
                                  ) : !isInSelectedRange ? (
                                    <span className="inline-block rounded px-1 py-0.5 text-xs font-medium bg-gray-300 text-gray-600">
                                Outside Range
                                    </span>
                                  ) : (
                                    <span className={cn(
                                      "inline-block rounded px-1 py-0.5 text-xs font-medium",
                                      isPastOrToday 
                                        ? "bg-muted text-muted-foreground" 
                                        : "text-white"
                                    )}
                                    style={{
                                      backgroundColor: isPastOrToday 
                                        ? undefined 
                                  : "#3b82f6"
                                    }}>
                                {isPastOrToday ? "Not Available" : "0 / 2"}
                                    </span>
                                  )}
                                  <span className="text-xs text-muted-foreground hidden sm:block">
                              {isPastOrToday ? "Past Date" : isInactive ? "Inactive Day" : !isInSelectedRange ? "Outside Range" : "Morning Shift"}
                                  </span>
                                </div>
                              );
                            }
                            
                            // Add empty cells to complete the last week (if needed)
                            const totalCells = startDay + daysInMonth;
                            const remainingCells = 7 - (totalCells % 7);
                            if (remainingCells < 7) {
                              for (let i = 0; i < remainingCells; i++) {
                                days.push(<div key={`empty-end-${i}`} className="h-16 sm:h-24"></div>);
                              }
                            }
                            
                            return days;
                          })()}
                            </div>
                  </div>
                )}

                {currentStep === 5 && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold">Review & Save</h3>
                      <p className="text-sm text-muted-foreground">
                        Review your schedule before publishing
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <Button type="submit" className="w-full">
                        <Save className="h-4 w-4 mr-2" />
                        Create Schedule
                      </Button>
                      
                      <Button type="button" variant="outline" className="w-full">
                        <Printer className="h-4 w-4 mr-2" />
                        Print Preview
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                Previous
              </Button>
              
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                
                {currentStep < steps.length - 1 ? (
                  <Button type="button" onClick={nextStep}>
                    Next
                  </Button>
                ) : (
                  <Button type="submit">
                    <Save className="h-4 w-4 mr-2" />
                    Create Schedule
                  </Button>
                )}
              </div>
            </div>
          </form>

              {/* Worker Assignment Dialog */}
        <Dialog open={showWorkerAssignmentDialog} onOpenChange={setShowWorkerAssignmentDialog}>
          <DialogContent className="max-w-6xl w-full max-h-[90vh] flex flex-col sm:max-w-6xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Assign Workers to Shift
              </DialogTitle>
            </DialogHeader>
            
            <div className="flex-1 space-y-4">
              {/* Search and Filters */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search workers..."
                  value={workerSearch}
                      onChange={(e) => setWorkerSearch(e.target.value)}
                      className="pl-8"
                />
              </div>
                  <Select value={workerRoleFilter} onValueChange={setWorkerRoleFilter}>
                    <SelectTrigger className="w-full sm:w-[150px]">
                      <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="cleaning">Cleaning</SelectItem>
                </SelectContent>
              </Select>
                  <Select value={workerDepartmentFilter} onValueChange={setWorkerDepartmentFilter}>
                    <SelectTrigger className="w-full sm:w-[150px]">
                      <SelectValue placeholder="Filter by department" />
                </SelectTrigger>
                <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="building-a">Building A</SelectItem>
                      <SelectItem value="building-b">Building B</SelectItem>
                      <SelectItem value="warehouse">Warehouse</SelectItem>
                </SelectContent>
              </Select>
                </div>
            </div>

              {/* Worker selection summary */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muted-foreground">
                  {selectedWorkersCount} of {safeStoreWorkers.length} workers selected
                </span>
                <Button variant="outline" size="sm" className="bg-green-600 text-white border-green-600 hover:bg-green-700">
                  {selectedWorkersCount} workers
                </Button>
              </div>

              {/* Worker list */}
                <div className="space-y-2 max-h-96 overflow-y-auto border rounded-lg p-4">
                  {filteredAllWorkers.length === 0 && (
                    <div className="text-center text-muted-foreground py-8">
                      No workers found matching your criteria.
                    </div>
                  )}
                  {filteredAllWorkers.map(worker => (
                    <div key={worker.id} className="flex items-center space-x-3 p-2 hover:bg-muted/50 rounded">
                      <Checkbox
                        checked={isWorkerSelected(worker.id)}
                        onCheckedChange={() => handleWorkerAssignment(worker.id)}
                      id={`worker-checkbox-${worker.id}`}
                      />
                    <label htmlFor={`worker-checkbox-${worker.id}`} className="text-sm flex-1 cursor-pointer">
                         {worker.fullName}
                       </label>
                       <span className="text-xs text-muted-foreground">{worker.workerType || 'No Type'}</span>
                    </div>
                  ))}
                </div>
                    </div>

            <DialogFooter className="pt-4">
              <Button variant="outline" onClick={() => setShowWorkerAssignmentDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowWorkerAssignmentDialog(false)} className="bg-green-600 hover:bg-green-700">
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}