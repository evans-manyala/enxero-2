"use client";

import { useState } from "react";
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Clock, Users, Calendar, Pencil, Power, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, AlertTriangle } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/unified';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Switch } from "@/components/ui/switch";

interface DaySchedule {
  enabled: boolean;
  in?: string;
  out?: string;
}

interface Shift {
  id: string;
  name: string;
  color: string;
  monday: DaySchedule;
  tuesday: DaySchedule;
  wednesday: DaySchedule;
  thursday: DaySchedule;
  friday: DaySchedule;
  saturday: DaySchedule;
  sunday: DaySchedule;
  breakOut?: string;
  breakIn?: string;
  status: "draft" | "active" | "suspended";
  workersRequired: number;
  workersAssigned: number;
  [key: string]: DaySchedule | string | number | undefined;
}

const shiftFormSchema = z.object({
  name: z.string().min(2, "Shift name is required"),
  color: z.string().min(1, "Shift color is required"),
  monday: z.object({
    enabled: z.boolean(),
    in: z.string().optional(),
    out: z.string().optional(),
  }),
  tuesday: z.object({
    enabled: z.boolean(),
    in: z.string().optional(),
    out: z.string().optional(),
  }),
  wednesday: z.object({
    enabled: z.boolean(),
    in: z.string().optional(),
    out: z.string().optional(),
  }),
  thursday: z.object({
    enabled: z.boolean(),
    in: z.string().optional(),
    out: z.string().optional(),
  }),
  friday: z.object({
    enabled: z.boolean(),
    in: z.string().optional(),
    out: z.string().optional(),
  }),
  saturday: z.object({
    enabled: z.boolean(),
    in: z.string().optional(),
    out: z.string().optional(),
  }),
  sunday: z.object({
    enabled: z.boolean(),
    in: z.string().optional(),
    out: z.string().optional(),
  }),
  breakOut: z.string().optional(),
  breakIn: z.string().optional(),
  status: z.enum(["draft", "active", "suspended"]),
});

type ShiftFormValues = z.infer<typeof shiftFormSchema>;

const initialShifts: Shift[] = [
  {
    id: "1",
    name: "Morning Shift",
    color: "#FFD700",
    monday: { enabled: true, in: "06:00", out: "14:00" },
    tuesday: { enabled: true, in: "06:00", out: "14:00" },
    wednesday: { enabled: true, in: "06:00", out: "14:00" },
    thursday: { enabled: true, in: "06:00", out: "14:00" },
    friday: { enabled: true, in: "06:00", out: "14:00" },
    saturday: { enabled: false },
    sunday: { enabled: false },
    breakOut: "10:00",
    breakIn: "10:30",
    status: "active",
    workersRequired: 2,
    workersAssigned: 1
  },
  {
    id: "2",
    name: "Night Shift",
    color: "#1E90FF",
    monday: { enabled: true, in: "22:00", out: "06:00" },
    tuesday: { enabled: true, in: "22:00", out: "06:00" },
    wednesday: { enabled: true, in: "22:00", out: "06:00" },
    thursday: { enabled: true, in: "22:00", out: "06:00" },
    friday: { enabled: true, in: "22:00", out: "06:00" },
    saturday: { enabled: false },
    sunday: { enabled: false },
    breakOut: "02:00",
    breakIn: "02:30",
    status: "active",
    workersRequired: 2,
    workersAssigned: 2
  },
];

const dayKeys = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

type DayKey = typeof dayKeys[number];

export default function ShiftsPage() {
  const [shifts, setShifts] = useState<Shift[]>(initialShifts);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [_selectedShift, setSelectedShift] = useState<Shift | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const form = useForm<ShiftFormValues>({
    resolver: zodResolver(shiftFormSchema),
    defaultValues: {
      name: "",
      color: "#000000",
      monday: { enabled: true },
      tuesday: { enabled: true },
      wednesday: { enabled: true },
      thursday: { enabled: true },
      friday: { enabled: true },
      saturday: { enabled: false },
      sunday: { enabled: false },
      breakOut: "10:00",
      breakIn: "10:30",
      status: "active",
    },
  });

  const filteredShifts = shifts.filter(shift => {
    const matchesSearch = 
      shift.name.toLowerCase().includes(searchQuery) ||
      shift.color.toLowerCase().includes(searchQuery);
    
    const matchesStatus = statusFilter === "all" || shift.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredShifts.length / pageSize);
  const paginatedShifts = filteredShifts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleAddShift = (data: ShiftFormValues) => {
    const newShift: Shift = {
      id: (shifts.length + 1).toString(),
      name: data.name,
      color: data.color,
      monday: data.monday,
      tuesday: data.tuesday,
      wednesday: data.wednesday,
      thursday: data.thursday,
      friday: data.friday,
      saturday: data.saturday,
      sunday: data.sunday,
      breakOut: data.breakOut,
      breakIn: data.breakIn,
      status: data.status,
      workersRequired: 0,
      workersAssigned: 0
    };
    setShifts([...shifts, newShift]);
    setAddDialogOpen(false);
    form.reset();
  };

  const handleEdit = (shift: Shift) => {
    setSelectedShift(shift);
    form.reset({
      name: shift.name,
      color: shift.color,
      monday: shift.monday,
      tuesday: shift.tuesday,
      wednesday: shift.wednesday,
      thursday: shift.thursday,
      friday: shift.friday,
      saturday: shift.saturday,
      sunday: shift.sunday,
      breakOut: shift.breakOut,
      breakIn: shift.breakIn,
      status: shift.status,
    });
    setEditDialogOpen(true);
  };

  const handleSuspend = (_shift: Shift) => {
    // Implementation
  };

  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Shift Management</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage and monitor security shifts
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Shifts</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{shifts.length}</div>
              <p className="text-xs text-muted-foreground">Total registered shifts</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Shifts</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{shifts.filter(s => s.status === "active").length}</div>
              <p className="text-xs text-muted-foreground">Currently active shifts</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Workers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{shifts.reduce((acc, s) => acc + s.workersRequired, 0)}</div>
              <p className="text-xs text-muted-foreground">Required workers across all shifts</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Understaffed</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{shifts.filter(s => s.workersAssigned < s.workersRequired).length}</div>
              <p className="text-xs text-muted-foreground">Shifts needing more workers</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Shifts Overview</CardTitle>
            <CardDescription>
              View and manage all security shifts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Input
                  placeholder="Search shifts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value.toLowerCase())}
                  className="max-w-sm"
                />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={() => setAddDialogOpen(true)}>
                <Clock className="h-4 w-4 mr-1" />
                Add Shift
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {paginatedShifts.map((shift) => (
                <Card key={shift.id} className="relative">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">ID: {shift.id}</span>
                        <div className="w-4 h-4 rounded-full border ml-2" style={{ backgroundColor: shift.color }} title="Shift Colour" />
                        </div>
                        <Badge variant={shift.status === "active" ? "default" : "secondary"}>
                          {shift.status.charAt(0).toUpperCase() + shift.status.slice(1)}
                        </Badge>
                    </div>
                    <CardTitle className="text-base font-semibold mt-2">{shift.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <span className="font-medium">Break Out:</span>
                      <span>{shift.breakOut || '-'}</span>
                      <span className="font-medium ml-4">Break In:</span>
                      <span>{shift.breakIn || '-'}</span>
                    </div>
                    <div className="flex flex-col gap-2 text-sm">
                      <span className="font-medium mb-1">Schedule:</span>
                      <div className="grid grid-cols-1 gap-1">
                        {dayKeys.map((day) => (
                          <div key={day} className="flex items-center gap-4 pl-2 py-1 border-b last:border-b-0">
                            <span className="capitalize w-20 font-medium">{day}</span>
                            {shift[day].enabled ? (
                              <>
                                <span className="text-green-600 font-semibold">ON</span>
                                <span className="ml-2">In: <span className="font-normal">{shift[day].in || '-'}</span></span>
                                <span className="ml-2">Out: <span className="font-normal">{shift[day].out || '-'}</span></span>
                              </>
                            ) : (
                              <span className="text-muted-foreground">OFF</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                  <div className="flex justify-end gap-2 p-4 pt-0">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleEdit(shift)}
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Edit Shift</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant={shift.status === "active" ? "destructive" : "outline"}
                                  size="icon"
                                  onClick={() => handleSuspend(shift)}
                                >
                                  <Power className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{shift.status === "active" ? "Deactivate Shift" : "Activate Shift"}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                </Card>
                  ))}
            </div>
            <div className="flex items-center justify-between px-2 mt-4">
              <div className="flex-1 text-sm text-muted-foreground">
                Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filteredShifts.length)} of {filteredShifts.length} entries
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                >
                  <ChevronsLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="text-sm">
                  Page {currentPage} of {totalPages}
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                >
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
            <DialogHeader>
              <DialogTitle>Add New Shift</DialogTitle>
              <DialogDescription>
                Fill in the shift's information below. All fields marked with * are required.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleAddShift)} className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
                <div className="space-y-4">
                  <div>
                    <FormLabel>ID</FormLabel>
                    <Input value={shifts.length + 1} disabled />
                  </div>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Shift Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Shift Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="color"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Shift Colour *</FormLabel>
                          <FormControl>
                          <Input type="color" {...field} />
                          </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {dayKeys.map((day) => (
                    <div key={day} className="border rounded p-2 mb-4 bg-muted/30">
                      <FormField
                        control={form.control}
                        name={`${day}.enabled` as `${DayKey}.enabled`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex-1">{day.charAt(0).toUpperCase() + day.slice(1)}</FormLabel>
                            <FormControl>
                              <Switch checked={Boolean(field.value)} onCheckedChange={field.onChange} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      {Boolean(form.watch(`${day}.enabled` as `${DayKey}.enabled`)) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                          <FormField
                            control={form.control}
                            name={`${day}.in` as `${DayKey}.in`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{day.charAt(0).toUpperCase() + day.slice(1)} In *</FormLabel>
                                <FormControl>
                                  <Input type="time" value={typeof field.value === 'string' ? field.value : ''} onChange={field.onChange} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name={`${day}.out` as `${DayKey}.out`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{day.charAt(0).toUpperCase() + day.slice(1)} Out *</FormLabel>
                                <FormControl>
                                  <Input type="time" value={typeof field.value === 'string' ? field.value : ''} onChange={field.onChange} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-2">
                  <FormField
                    control={form.control}
                      name="breakOut"
                    render={({ field }) => (
                      <FormItem>
                          <FormLabel>Break Out</FormLabel>
                        <FormControl>
                          <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                      name="breakIn"
                    render={({ field }) => (
                      <FormItem>
                          <FormLabel>Break In</FormLabel>
                        <FormControl>
                          <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  </div>
                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Status *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                        </FormControl>
                          <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="suspended">Suspended</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <DialogFooter>
                  <Button variant="outline" type="button" onClick={() => setAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Add Shift</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
            <DialogHeader>
              <DialogTitle>Edit Shift</DialogTitle>
              <DialogDescription>
                Update the shift's information below. All fields marked with * are required.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleAddShift)} className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Shift Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Morning Shift" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="color"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Shift Colour *</FormLabel>
                          <FormControl>
                          <Input type="color" {...field} />
                          </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {dayKeys.map((day) => (
                    <div key={day} className="border rounded p-2 mb-4 bg-muted/30">
                      <FormField
                        control={form.control}
                        name={`${day}.enabled` as `${DayKey}.enabled`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex-1">{day.charAt(0).toUpperCase() + day.slice(1)}</FormLabel>
                            <FormControl>
                              <Switch checked={Boolean(field.value)} onCheckedChange={field.onChange} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      {Boolean(form.watch(`${day}.enabled` as `${DayKey}.enabled`)) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                          <FormField
                            control={form.control}
                            name={`${day}.in` as `${DayKey}.in`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{day.charAt(0).toUpperCase() + day.slice(1)} In *</FormLabel>
                                <FormControl>
                                  <Input type="time" value={typeof field.value === 'string' ? field.value : ''} onChange={field.onChange} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name={`${day}.out` as `${DayKey}.out`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{day.charAt(0).toUpperCase() + day.slice(1)} Out *</FormLabel>
                                <FormControl>
                                  <Input type="time" value={typeof field.value === 'string' ? field.value : ''} onChange={field.onChange} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-2">
                  <FormField
                    control={form.control}
                      name="breakOut"
                    render={({ field }) => (
                      <FormItem>
                          <FormLabel>Break Out</FormLabel>
                        <FormControl>
                          <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                      name="breakIn"
                    render={({ field }) => (
                      <FormItem>
                          <FormLabel>Break In</FormLabel>
                        <FormControl>
                          <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  </div>
                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Status *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                        </FormControl>
                          <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="suspended">Suspended</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <DialogFooter>
                  <Button variant="outline" type="button" onClick={() => setEditDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Update Shift</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

