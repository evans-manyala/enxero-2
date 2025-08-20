"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Edit,
  Pencil,
  Copy,
  Trash2,
  Clock,
} from "lucide-react";
import { format, addMinutes, format as formatTime } from "date-fns";
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/unified';
import {
  Table as TableComponent,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/unified';
import { FormField } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import * as z from "zod";
import { useForm, ControllerRenderProps } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useWorkerStore } from '@/hooks/stores/useWorkerStore';
import { WorkerAssignmentDialog } from "./components/WorkerAssignmentDialog";
import { ScheduleCollection } from "@/types/business/scheduling";
import { Shift } from "@/types/business/worker";

type GeneratedShift = Record<string, unknown>;

const shiftFormSchema = z.object({
  name: z.string().min(1, "Shift name is required"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  breakStartTime: z.string().optional(),
  breakEndTime: z.string().optional(),
  color: z.string().min(1, "Color is required"),
  workersNeeded: z.number().min(1, "At least 1 worker needed"),
  type: z.enum(["Fixed", "Rotational"]),
  workspace: z.string().min(1, "Workspace is required"),
});

type ShiftFormValues = z.infer<typeof shiftFormSchema>;

export default function SavedCalendarsPage() {
  const router = useRouter();
  const {
    // Store state
    shifts,
    workers,
    // Store actions
    createShift: addShift,
    updateShift,
    deleteShift,
    assignWorkerToShift,
    removeWorkerFromShift,
  } = useWorkerStore();

  // Add fallback values to prevent undefined errors
  const safeShifts = shifts || [];
  const safeWorkers = workers || [];

  // Fallback function for getSchedulesForDate since it's not defined in the store
  const getSchedulesForDateFallback = (_date: Date) => {
    return [];
  };

  // Use fallback since the function doesn't exist in the store
  const safeGetSchedulesForDate = getSchedulesForDateFallback;

  // Sample schedule collections for realistic data
  const scheduleCollections: ScheduleCollection[] = [
  {
      id: "COLLECTION-1",
      name: "March 2024 Factory Schedule",
      description: "Complete factory floor schedule for March 2024",
    workspace: "Factory Floor",
      shifts: safeShifts.slice(0, 3),
      workers: safeWorkers.slice(0, 5),
      status: "published",
      startDate: new Date("2024-03-01"),
      endDate: new Date("2024-03-31"),
      totalWorkers: 5,
      totalShifts: 3,
      utilizationRate: 85,
      createdBy: "admin",
      organizationId: "org-1",
      createdAt: new Date("2024-02-25"),
      updatedAt: new Date("2024-02-25"),
  },
  {
      id: "COLLECTION-2",
      name: "Security Night Shift - March",
      description: "Night security personnel schedule",
    workspace: "Security Office",
      shifts: safeShifts.slice(2, 3),
      workers: safeWorkers.slice(1, 3),
      status: "draft",
      startDate: new Date("2024-03-01"),
      endDate: new Date("2024-03-31"),
      totalWorkers: 2,
      totalShifts: 1,
      utilizationRate: 90,
      createdBy: "admin",
      organizationId: "org-1",
      createdAt: new Date("2024-02-26"),
      updatedAt: new Date("2024-02-26"),
  },
  {
      id: "COLLECTION-3",
      name: "Maintenance Team Schedule",
      description: "Maintenance and cleaning staff schedule",
      workspace: "Building A",
      shifts: safeShifts.slice(0, 2),
      workers: safeWorkers.slice(0, 3),
      status: "published",
      startDate: new Date("2024-03-01"),
      endDate: new Date("2024-03-31"),
      totalWorkers: 3,
      totalShifts: 2,
      utilizationRate: 78,
      createdBy: "manager",
      organizationId: "org-1",
      createdAt: new Date("2024-02-20"),
      updatedAt: new Date("2024-02-20"),
  },
  {
      id: "COLLECTION-4",
      name: "Weekend Special Schedule",
      description: "Weekend-only schedule for special events",
      workspace: "Event Center",
      shifts: safeShifts.slice(0, 1),
      workers: safeWorkers.slice(3, 5),
      status: "draft",
      startDate: new Date("2024-03-02"),
      endDate: new Date("2024-03-30"),
      totalWorkers: 2,
      totalShifts: 1,
      utilizationRate: 60,
      createdBy: "coordinator",
      organizationId: "org-1",
      createdAt: new Date("2024-02-28"),
      updatedAt: new Date("2024-02-28"),
    },
  ];

  // Local UI state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedShift, setSelectedShift] = useState<unknown>(null);
  const [isAssignmentDialogOpen, setIsAssignmentDialogOpen] = useState(false);
  const [isShiftDialogOpen, setIsShiftDialogOpen] = useState(false);
  const [_isCalendarDialogOpen, setIsCalendarDialogOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [rotationalFields, setRotationalFields] = useState({
    hoursPerShift: 8,
    rotationalStartTime: "06:00",
    workersRequired: 1,
    numberOfShifts: 3,
  });
  const [generatedShifts, setGeneratedShifts] = useState<unknown[]>([]);
  const generatedShiftsRef = useRef<HTMLDivElement | null>(null);

  const form = useForm<ShiftFormValues>({
    resolver: zodResolver(shiftFormSchema),
    defaultValues: {
      name: "",
      startTime: "",
      endTime: "",
      breakStartTime: "",
      breakEndTime: "",
      color: "#4CAF50",
      workersNeeded: 1,
      type: "Fixed",
      workspace: "",
    },
  });

  const watchType = form.watch("type");

  // Initialize computed data on mount
  useEffect(() => {
    // Trigger computed data updates
    // Note: This would be handled by the store's updateComputedData method
  }, []);

  const handleCreateNew = () => {
    router.push("/workspace/workers/schedules/create?dev=true");
  };

  const handleViewSchedule = (collection: ScheduleCollection) => {
    // Navigate to calendar view with the selected schedule collection
    router.push(`/workspace/workers/schedules/calendar/${collection.id}?dev=true`);
  };

  const handleEditShift = (shift: Shift) => {
    setSelectedShift(shift);
    setIsShiftDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsShiftDialogOpen(false);
    setIsCalendarDialogOpen(false);
    setIsAssignmentDialogOpen(false);
    setSelectedShift(null);
    form.reset();
  };

  function handleAddShift(data: ShiftFormValues) {
    try {
      const newShift = {
        name: data.name,
        startTime: data.startTime,
        endTime: data.endTime,
        color: data.color,
        workersRequired: data.workersNeeded,
        workersAssigned: 0,
        isActive: true,
        status: "active" as const,
        breakOut: data.breakStartTime,
        breakIn: data.breakEndTime,
        type: "Fixed" as const,
      };

      addShift(newShift);
      handleCloseDialog();
    } catch (error) {
      console.error("Failed to add shift:", error);
    }
  }

  function handleUpdateShift(data: ShiftFormValues) {
    if (!selectedShift) return;

    try {
      const updatedShift = {
        name: data.name,
        startTime: data.startTime,
        endTime: data.endTime,
        color: data.color,
        workersRequired: data.workersNeeded,
        breakOut: data.breakStartTime,
        breakIn: data.breakEndTime,
      };

      updateShift((selectedShift as Record<string, unknown>).id as string, updatedShift);
      handleCloseDialog();
    } catch (error) {
      console.error("Failed to update shift:", error);
    }
  }

  const handleDeleteShift = (shiftId: string) => {
    try {
      deleteShift(shiftId);
    } catch (error) {
      console.error("Failed to delete shift:", error);
    }
  };

  const handleAssignWorkers = (shiftId: string, workerIds: string[]) => {
    try {
      workerIds.forEach((workerId) => {
        assignWorkerToShift(workerId, shiftId, new Date());
      });
    } catch (error) {
      console.error("Failed to assign workers:", error);
    }
  };

  const _handleRemoveWorkers = (shiftId: string, workerIds: string[]) => {
    try {
      workerIds.forEach((workerId) => {
        removeWorkerFromShift(workerId, shiftId, new Date());
      });
    } catch (error) {
      console.error("Failed to remove workers:", error);
    }
  };

  const handleCreateRotationalShifts = () => {
    const { hoursPerShift, rotationalStartTime, workersRequired, numberOfShifts } = rotationalFields;
    const shifts = [];
    let current = new Date();
    const [startHour, startMinute] = rotationalStartTime.split(":").map(Number);
    current.setHours(startHour, startMinute, 0, 0);
    for (let i = 0; i < numberOfShifts; i++) {
      const shiftStart = new Date(current);
      const shiftEnd = addMinutes(shiftStart, hoursPerShift * 60);
      shifts.push({
        start: formatTime(shiftStart, "HH:mm"),
        end: formatTime(shiftEnd, "HH:mm"),
        workersRequired,
      });
      current = new Date(shiftEnd);
    }
    setGeneratedShifts(shifts);
    setTimeout(() => {
      if (generatedShiftsRef.current) {
        generatedShiftsRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleDeleteGeneratedShift = (idx: number) => {
    setGeneratedShifts((prev: unknown[]) => prev.filter((_, i) => i !== idx));
  };

  const handleUpdateGeneratedShift = (idx: number, field: string, value: string | number | boolean) => {
    setGeneratedShifts((prev: unknown[]) => prev.map((shift, i) => 
      i === idx ? { ...(shift as Record<string, unknown>), [field]: value } : shift
    ));
  };

  // Filter shifts based on search and status
  const filteredShifts = safeShifts.filter((shift) => {
    const matchesSearch = shift.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || shift.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Get schedules for selected date
      const _dateSchedules = safeGetSchedulesForDate(new Date());

  // Calculate pagination
  const totalPages = Math.ceil(filteredShifts.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedShifts = filteredShifts.slice(startIndex, startIndex + pageSize);

  return (
    // Main container
    <div className="space-y-6">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Schedules</h1>
            <p className="text-sm text-muted-foreground">
              Manage worker schedules and shift assignments
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={handleCreateNew}>
              <Clock className="mr-2 h-4 w-4" />
              Create Schedule
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="calendars" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="calendars">Calendars</TabsTrigger>
            <TabsTrigger value="shifts">Shifts</TabsTrigger>
            <TabsTrigger value="roster">Roster</TabsTrigger>
          </TabsList>

          <TabsContent value="calendars" className="space-y-4">
                <Card>
                  <CardHeader>
                <div>
                  <CardTitle className="text-sm font-medium">Calendars</CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    View and manage schedule calendars
                    </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Filters */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                          placeholder="Search schedules..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="published">Published</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Schedules Table */}
                  <div className="w-full space-y-4">
                            <div className="w-full overflow-auto rounded-md border">
                              <div className="min-w-[800px]">
                        <TableComponent>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="font-medium">Schedule Name</TableHead>
                              <TableHead className="font-medium">Workspace</TableHead>
                              <TableHead className="font-medium">Status</TableHead>
                              <TableHead className="font-medium">Created By</TableHead>
                              <TableHead className="font-medium">Last Edited</TableHead>
                              <TableHead className="font-medium">Created</TableHead>
                              <TableHead className="font-medium">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {scheduleCollections.map((collection) => (
                              <TableRow key={collection.id}>
                                <TableCell>
                                  <div className="flex items-center space-x-2">
                                    <span className="font-medium">{collection.name}</span>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <span className="text-sm text-muted-foreground">
                                    {collection.workspace}
                                  </span>
                                </TableCell>
                                <TableCell>
                                          <Badge
                                    variant={collection.status === "published" ? "default" : "secondary"}
                                          >
                                    {collection.status}
                                          </Badge>
                                </TableCell>
                                <TableCell>
                                  <span className="text-sm text-muted-foreground">
                                    {collection.createdBy}
                                  </span>
                                </TableCell>
                                <TableCell>
                                  <span className="text-sm text-muted-foreground">
                                    {format(collection.updatedAt, "MMM d, yyyy")}
                                  </span>
                                </TableCell>
                                <TableCell>
                                  <span className="text-sm text-muted-foreground">
                                    {format(collection.createdAt, "MMM d, yyyy")}
                                  </span>
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center space-x-2">
                                            <TooltipProvider>
                                              <Tooltip>
                                                <TooltipTrigger asChild>
                                          <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => handleViewSchedule(collection)}
                                          >
                                                    <Edit className="h-4 w-4" />
                                                  </Button>
                                                </TooltipTrigger>
                                        <TooltipContent>View Calendar</TooltipContent>
                                              </Tooltip>
                                            </TooltipProvider>
                                            <TooltipProvider>
                                              <Tooltip>
                                                <TooltipTrigger asChild>
                                          <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => router.push(`/workspace/workers/schedules/create?id=${collection.id}&edit=true&dev=true`)}
                                          >
                                                    <Pencil className="h-4 w-4" />
                                                  </Button>
                                                </TooltipTrigger>
                                        <TooltipContent>Edit Schedule</TooltipContent>
                                              </Tooltip>
                                            </TooltipProvider>
                                            <TooltipProvider>
                                              <Tooltip>
                                                <TooltipTrigger asChild>
                                          <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => {
                                              // Handle duplicate schedule
                                              console.log("Duplicate schedule:", collection.id);
                                            }}
                                          >
                                                    <Copy className="h-4 w-4" />
                                                  </Button>
                                                </TooltipTrigger>
                                        <TooltipContent>Duplicate Schedule</TooltipContent>
                                              </Tooltip>
                                            </TooltipProvider>
                                            <TooltipProvider>
                                              <Tooltip>
                                                <TooltipTrigger asChild>
                                          <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => {
                                              // Handle delete schedule
                                              console.log("Delete schedule:", collection.id);
                                            }}
                                          >
                                                    <Trash2 className="h-4 w-4" />
                                                  </Button>
                                                </TooltipTrigger>
                                        <TooltipContent>Delete Schedule</TooltipContent>
                                              </Tooltip>
                                            </TooltipProvider>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </TableComponent>
                              </div>
                            </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-4 flex items-center justify-center">
                        <Pagination
                          currentPage={currentPage}
                          totalPages={totalPages}
                          onPageChange={setCurrentPage}
                          pageSize={pageSize}
                          totalItems={filteredShifts.length}
                        />
                      </div>
                  )}
                    </div>
                  </div>
                </CardContent>
              </Card>
          </TabsContent>

          <TabsContent value="shifts" className="space-y-4">
                <Card>
                  <CardHeader>
                <CardTitle>Shifts</CardTitle>
                    <CardDescription>
                  Manage and assign workers to different shifts
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                        placeholder="Search shifts..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                        />
                      </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={() => setIsShiftDialogOpen(true)}>
                    <Clock className="mr-2 h-4 w-4" />
                    Add Shift
                  </Button>
                </div>

                {/* Shifts Table */}
                <div className="mt-6">
                          <TableComponent>
                            <TableHeader>
                              <TableRow>
                          <TableHead className="font-medium">Shift Name</TableHead>
                          <TableHead className="font-medium">Time</TableHead>
                          <TableHead className="font-medium">Type</TableHead>
                          <TableHead className="font-medium">Workers Needed</TableHead>
                          <TableHead className="font-medium">Status</TableHead>
                          <TableHead className="font-medium">Actions</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                        {paginatedShifts.map((shift) => {
                          // TODO: Implement proper schedule and capacity checking
                          const shiftSchedules: Array<{ id: string; workerId: string; date: Date; startTime: string; endTime: string }> = [];
                          const _assignedWorkers = shiftSchedules.length;
                          const _capacity = 0; // TODO: Implement capacity checking

                                return (
                            <TableRow key={shift.id}>
                              <TableCell>
                                <div className="flex items-center space-x-2">
                                  <div
                                    className="h-3 w-3 rounded-full"
                                    style={{ backgroundColor: shift.color }}
                                  />
                                  <span className="font-medium">{shift.name}</span>
                                </div>
                                    </TableCell>
                              <TableCell>
                                {shift.startTime} - {shift.endTime}
                                    </TableCell>
                              <TableCell>
                                <span className="text-sm text-muted-foreground">{shift.type}</span>
                                    </TableCell>
                              <TableCell>
                                <span className="text-sm text-muted-foreground">{shift.workersRequired}</span>
                                    </TableCell>
                              <TableCell>
                                {shift.status === "inactive" ? (
                                  <Badge className="bg-gray-500/10 text-gray-500">
                                    {shift.status}
                                  </Badge>
                                ) : (
                                  <Badge
                                    variant={shift.status === "active" ? "default" : "secondary"}
                                  >
                                    {shift.status}
                                  </Badge>
                                )}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center space-x-2">
                                  <TooltipProvider>
                                    <Tooltip>
                                      <TooltipTrigger asChild>
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          onClick={() => handleEditShift(shift)}
                                        >
                                          <Pencil className="h-4 w-4" />
                                        </Button>
                                      </TooltipTrigger>
                                      <TooltipContent>Edit Shift</TooltipContent>
                                    </Tooltip>
                                  </TooltipProvider>
                                  {shift.status !== "active" && (
                                    <TooltipProvider>
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => handleDeleteShift(shift.id)}
                                          >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>Delete Shift</TooltipContent>
                                      </Tooltip>
                                    </TooltipProvider>
                                  )}
                                      </div>
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </TableComponent>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-4 flex items-center justify-center">
                        <Pagination
                          currentPage={currentPage}
                          totalPages={totalPages}
                          onPageChange={setCurrentPage}
                          pageSize={pageSize}
                          totalItems={filteredShifts.length}
                        />
                      </div>
                  )}
                    </div>
                  </CardContent>
                </Card>
          </TabsContent>

          <TabsContent value="roster" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Roster</CardTitle>
                <CardDescription>
                  View worker assignments and schedules
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  Roster view will be implemented here
          </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Shift Dialog */}
        <Dialog open={isShiftDialogOpen} onOpenChange={setIsShiftDialogOpen}>
          <DialogContent className="sm:max-w-[700px] overflow-y-auto max-h-[90vh]">
          <DialogHeader>
              <DialogTitle>
                {selectedShift ? "Edit Shift" : "Add New Shift"}
              </DialogTitle>
            <DialogDescription>
                Configure shift details and requirements
            </DialogDescription>
          </DialogHeader>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(selectedShift ? handleUpdateShift : handleAddShift)}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }: { field: ControllerRenderProps<ShiftFormValues, "name"> }) => (
                    <FormItem>
                      <FormLabel>Shift Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Morning Shift" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }: { field: ControllerRenderProps<ShiftFormValues, "type"> }) => (
                    <FormItem>
                      <FormLabel>Shift Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select shift type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Fixed">Fixed</SelectItem>
                          <SelectItem value="Rotational">Rotational</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {watchType === "Fixed" ? (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                                <FormField
                  control={form.control}
                  name="startTime"
                  render={({ field }: { field: ControllerRenderProps<ShiftFormValues, "startTime"> }) => (
                    <FormItem>
                            <FormLabel>Start Time</FormLabel>
                      <FormControl>
                              <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                                <FormField
                  control={form.control}
                  name="endTime"
                  render={({ field }: { field: ControllerRenderProps<ShiftFormValues, "endTime"> }) => (
                    <FormItem>
                            <FormLabel>End Time</FormLabel>
                      <FormControl>
                              <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                                <FormField
                  control={form.control}
                  name="breakStartTime"
                  render={({ field }: { field: ControllerRenderProps<ShiftFormValues, "breakStartTime"> }) => (
                    <FormItem>
                            <FormLabel>Break Start</FormLabel>
                        <FormControl>
                              <Input type="time" {...field} />
                        </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                                <FormField
                  control={form.control}
                  name="breakEndTime"
                  render={({ field }: { field: ControllerRenderProps<ShiftFormValues, "breakEndTime"> }) => (
                    <FormItem>
                            <FormLabel>Break End</FormLabel>
                      <FormControl>
                              <Input type="time" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </>
                ) : watchType === "Rotational" ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormItem>
                        <FormLabel>Hours per shift</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={1}
                            value={rotationalFields.hoursPerShift}
                            onChange={e => setRotationalFields(f => ({ ...f, hoursPerShift: Number(e.target.value) }))}
                          />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormLabel>Start time</FormLabel>
                        <FormControl>
                          <Input
                            type="time"
                            value={rotationalFields.rotationalStartTime}
                            onChange={e => setRotationalFields(f => ({ ...f, rotationalStartTime: e.target.value }))}
                          />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormLabel>Required workers</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={1}
                            value={rotationalFields.workersRequired}
                            onChange={e => setRotationalFields(f => ({ ...f, workersRequired: Number(e.target.value) }))}
                          />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormLabel>Number of shifts</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={1}
                            value={rotationalFields.numberOfShifts}
                            onChange={e => setRotationalFields(f => ({ ...f, numberOfShifts: Number(e.target.value) }))}
                          />
                        </FormControl>
                      </FormItem>
                    </div>
                    <Button type="button" onClick={handleCreateRotationalShifts}>
                      Create Shifts
                    </Button>
                    {generatedShifts.length > 0 && (
                      <div ref={generatedShiftsRef} className="grid gap-4 mt-4">
                        {generatedShifts.map((shift, idx) => (
                          <div key={idx} className="border rounded p-4 flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                              <Input
                                className="w-32"
                                value={(shift as GeneratedShift).name as string || `Shift ${idx + 1}`}
                                onChange={e => handleUpdateGeneratedShift(idx, "name", e.target.value)}
                                placeholder={`Shift ${idx + 1}`}
                              />
                              <Input
                                type="color"
                                className="w-8 h-8 p-0 border-none bg-transparent"
                                value={(shift as GeneratedShift).color as string || "#4CAF50"}
                                onChange={e => handleUpdateGeneratedShift(idx, "color", e.target.value)}
                                title="Pick shift color"
                              />
                              <Button variant="ghost" size="icon" onClick={() => handleDeleteGeneratedShift(idx)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                            <div className="flex items-center gap-2">
                              <Input
                                type="time"
                                className="w-32"
                                value={(shift as GeneratedShift).start as string}
                                onChange={e => handleUpdateGeneratedShift(idx, "start", e.target.value)}
                              />
                              <span>-</span>
                              <Input
                                type="time"
                                className="w-32"
                                value={(shift as GeneratedShift).end as string}
                                onChange={e => handleUpdateGeneratedShift(idx, "end", e.target.value)}
                              />
                              <div className="text-sm ml-4">Workers: {(shift as GeneratedShift).workersRequired as number}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : null}
                {watchType === "Fixed" && (
                  <div className="grid grid-cols-2 gap-4">
                                    <FormField
                  control={form.control}
                  name="color"
                  render={({ field }: { field: ControllerRenderProps<ShiftFormValues, "color"> }) => (
                        <FormItem>
                          <FormLabel>Color</FormLabel>
                          <FormControl>
                            <Input type="color" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                                    <FormField
                  control={form.control}
                  name="workersNeeded"
                  render={({ field }: { field: ControllerRenderProps<ShiftFormValues, "workersNeeded"> }) => (
                        <FormItem>
                          <FormLabel>Workers Needed</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min="1"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={handleCloseDialog}>
                  Cancel
                </Button>
                  <Button type="submit">
                    {selectedShift ? "Update Shift" : "Add Shift"}
                  </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

        {/* Worker Assignment Dialog */}
        <WorkerAssignmentDialog
          isOpen={isAssignmentDialogOpen}
          onClose={() => setIsAssignmentDialogOpen(false)}
          onSave={(selectedWorkers: string[]) => handleAssignWorkers((selectedShift as GeneratedShift)?.id as string || "", selectedWorkers)}
          maxWorkers={(selectedShift as GeneratedShift)?.workersRequired as number || 0}
          currentlyAssigned={[]}
          shiftTime={`${(selectedShift as GeneratedShift)?.startTime as string} - ${(selectedShift as GeneratedShift)?.endTime as string}`}
        />
      </div>
    </div>
  );
}
