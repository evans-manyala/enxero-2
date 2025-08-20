"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from "date-fns";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Clock,
  Users,
  CheckCircle2,
} from "lucide-react";
import { Button } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/unified';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { useWorkerStore } from '@/hooks/stores/useWorkerStore';
import { ScheduleCollection } from "@/types/business/scheduling";
import { WorkerSchedule, Shift } from "@/types/business/worker";

export default function CalendarViewPage() {
  const router = useRouter();
  const _params = useParams();
  const { id: _scheduleId } = useParams();
  const [scheduleCollection, _setScheduleCollection] = useState<ScheduleCollection | null>(null);
  
  const {
    workers,
    shifts,
    schedules,
    getWorker,
  } = useWorkerStore();

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [_selectedDate] = useState(new Date());

  // Sample schedule collections for realistic data - moved outside useEffect
  const sampleCollections = useMemo(() => [
    {
      id: "COLLECTION-1",
      name: "March 2024 Factory Schedule",
      description: "Complete factory floor schedule for March 2024",
      workspace: "Factory Floor",
      shifts: shifts.slice(0, 3),
      workers: workers.slice(0, 5),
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
      shifts: shifts.slice(2, 3),
      workers: workers.slice(1, 3),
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
      shifts: shifts.slice(0, 2),
      workers: workers.slice(0, 3),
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
      shifts: shifts.slice(0, 1),
      workers: workers.slice(3, 5),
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
  ], [shifts, workers]);

  useEffect(() => {
    // Use sampleCollections here
    console.log(sampleCollections);
  }, [sampleCollections]);

  const getDaysInMonth = (date: Date) => {
    const start = startOfMonth(date);
    const end = endOfMonth(date);
    return eachDayOfInterval({ start, end });
  };

  const getSchedulesForDateLocal = (date: Date) => {
    return schedules.filter((schedule: WorkerSchedule) => isSameDay(new Date(schedule.date), date));
  };

  const getShiftColor = (shiftId: string) => {
    const shift = shifts.find((s: Shift) => s.id === shiftId);
    return shift?.color || "#666";
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      if (direction === 'prev') {
        newMonth.setMonth(newMonth.getMonth() - 1);
      } else {
        newMonth.setMonth(newMonth.getMonth() + 1);
      }
      return newMonth;
    });
  };

  if (!scheduleCollection) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-8">
          <h2 className="text-2xl font-bold mb-4">Schedule not found</h2>
          <Button onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{scheduleCollection.name}</h1>
            <p className="text-muted-foreground">{scheduleCollection.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={scheduleCollection.status === "published" ? "default" : "secondary"}>
            {scheduleCollection.status}
          </Badge>
        </div>
      </div>

      {/* Schedule Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Workers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduleCollection.totalWorkers}</div>
            <p className="text-xs text-muted-foreground">
              Assigned workers
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Shifts</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduleCollection.totalShifts}</div>
            <p className="text-xs text-muted-foreground">
              Active shifts
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Utilization</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduleCollection.utilizationRate}%</div>
            <p className="text-xs text-muted-foreground">
              Efficiency rate
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Workspace</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduleCollection.workspace}</div>
            <p className="text-xs text-muted-foreground">
              Location
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Calendar */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Schedule Calendar</CardTitle>
              <CardDescription>
                View worker assignments and schedules for {format(currentMonth, "MMMM yyyy")}
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateMonth('prev')}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateMonth('next')}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <div className="grid grid-cols-7 gap-px bg-muted">
              {/* Days of Week Header */}
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div
                  key={day}
                  className="bg-background p-2 text-center text-sm font-medium"
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-px bg-muted">
              {days.map((date, index) => {
                const daySchedules = getSchedulesForDateLocal(date);
                const isCurrentDay = isToday(date);

                return (
                  <div
                    key={index}
                    className={cn(
                      "bg-background p-2 min-h-[120px]",
                      isCurrentDay && "ring-2 ring-primary"
                    )}
                  >
                    <div className="text-sm font-medium mb-2">
                      {date.getDate()}
                    </div>
                    <div className="space-y-1">
                      {daySchedules.map((schedule) => {
                        const worker = getWorker(schedule.workerId);
                        const shift = shifts.find((s: Shift) => s.id === schedule.shiftId);
                        
                        return (
                          <HoverCard key={schedule.id}>
                            <HoverCardTrigger asChild>
                              <div
                                className="w-full h-6 rounded text-xs text-white font-medium flex items-center justify-center cursor-pointer"
                                style={{ backgroundColor: getShiftColor(schedule.shiftId) }}
                              >
                                {worker?.fullName?.split(' ')[0] || 'Unknown'}
                              </div>
                            </HoverCardTrigger>
                            <HoverCardContent className="w-80">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="font-medium">{worker?.fullName}</span>
                                  <Badge variant="outline">{shift?.name}</Badge>
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  <div>Time: {schedule.startTime} - {schedule.endTime}</div>
                                  <div>Status: {schedule.status}</div>
                                  <div>Worker Type: {worker?.workerType}</div>
                                </div>
                              </div>
                            </HoverCardContent>
                          </HoverCard>
                        );
                      })}
                      {daySchedules.length === 0 && (
                        <div className="text-xs text-muted-foreground text-center py-2">
                          No schedules
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Shift Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {scheduleCollection.shifts.map((shift) => (
              <div key={shift.id} className="flex items-center space-x-2">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: shift.color }}
                />
                <span className="text-sm">{shift.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
} 