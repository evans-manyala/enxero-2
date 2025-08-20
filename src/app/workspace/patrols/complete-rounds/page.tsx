"use client";

import { useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import {
  Search,
  CheckCircle,
  AlertCircle,
  Download,
  Loader2,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PatrolReport } from "@/components/pdf/PatrolReport";
import { pdf } from "@react-pdf/renderer";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useClientTime } from '@/hooks';

interface CompleteRound {
  id: string;
  patrolOfficer: string;
  location: string;
  startTime: string;
  endTime: string;
  status: "Completed" | "In Progress";
  checkpoints: string;
  incidents: string;
}

interface CheckpointDetails {
  id: string;
  name: string;
  status: "completed" | "pending";
  timestamp?: string;
}

const mockCheckpoints: Record<string, CheckpointDetails[]> = {
  R003: [
    {
      id: "CP1",
      name: "Main Gate",
      status: "completed",
      timestamp: "2024-03-20 10:35 AM",
    },
    {
      id: "CP2",
      name: "Reception",
      status: "completed",
      timestamp: "2024-03-20 10:40 AM",
    },
    { id: "CP3", name: "Parking Area", status: "pending" },
    { id: "CP4", name: "Back Entrance", status: "pending" },
  ],
  R004: [
    {
      id: "CP1",
      name: "Main Gate",
      status: "completed",
      timestamp: "2024-03-20 11:45 AM",
    },
    { id: "CP2", name: "Reception", status: "pending" },
    { id: "CP3", name: "Parking Area", status: "pending" },
  ],
};

const data: CompleteRound[] = [
  {
    id: "R001",
    patrolOfficer: "John Smith",
    location: "North Wing",
    startTime: "2024-03-20 08:00 AM",
    endTime: "2024-03-20 09:00 AM",
    status: "Completed",
    checkpoints: "12/12",
    incidents: "0",
  },
  {
    id: "R002",
    patrolOfficer: "Sarah Johnson",
    location: "Parking Garage",
    startTime: "2024-03-20 09:15 AM",
    endTime: "2024-03-20 10:15 AM",
    status: "Completed",
    checkpoints: "8/8",
    incidents: "1",
  },
  {
    id: "R003",
    patrolOfficer: "Mike Wilson",
    location: "South Wing",
    startTime: "2024-03-20 10:30 AM",
    endTime: "-",
    status: "In Progress",
    checkpoints: "6/10",
    incidents: "0",
  },
  {
    id: "R004",
    patrolOfficer: "Emily Brown",
    location: "Main Entrance",
    startTime: "2024-03-20 11:45 AM",
    endTime: "-",
    status: "In Progress",
    checkpoints: "2/6",
    incidents: "0",
  },
];

export default function CompleteRoundsPage() {
  const [currentTime] = useClientTime();
  const isClient = typeof window !== 'undefined';
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [selectedRound, setSelectedRound] = useState<CompleteRound | null>(
    null
  );
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [downloadingReport, setDownloadingReport] = useState<string | null>(
    null
  );

  const _handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleDownloadPDF = async (round: CompleteRound) => {
    try {
      setDownloadingReport(round.id);
      setIsGeneratingPDF(true);

      const reportId = Math.random().toString(36).substr(2, 9);
      const blob = await pdf(
        <PatrolReport 
          round={round} 
          checkpoints={mockCheckpoints[round.id]} 
          generatedTime={isClient ? currentTime.toISOString() : ''}
          reportId={reportId}
        />
      ).toBlob();

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `patrol-report-${round.id}-${
        new Date().toISOString().split("T")[0]
      }.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("Report downloaded successfully");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to generate report");
    } finally {
      setIsGeneratingPDF(false);
      setDownloadingReport(null);
    }
  };

  const columns = [
    {
      key: "id",
      header: "Round ID",
    },
    {
      key: "patrolOfficer",
      header: "Patrol Officer",
    },
    {
      key: "location",
      header: "Location",
    },
    {
      key: "startTime",
      header: "Start Time",
    },
    {
      key: "endTime",
      header: "End Time",
    },
    {
      key: "status",
      header: "Status",
      cell: (item: CompleteRound) => (
        <Badge variant={item.status === "Completed" ? "default" : "secondary"}>
          {item.status}
        </Badge>
      ),
    },
    {
      key: "checkpoints",
      header: "Checkpoints Covered",
    },
    {
      key: "incidents",
      header: "Incidents Reported",
    },
    {
      key: "actions",
      header: "Actions",
      cell: (item: CompleteRound) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleDownloadPDF(item)}
            disabled={isGeneratingPDF && downloadingReport === item.id}
          >
            {isGeneratingPDF && downloadingReport === item.id ? (
              <Loader2 className="h-4 w-4 mr-1 animate-spin" />
            ) : (
              <Download className="h-4 w-4 mr-1" />
            )}
            Report
          </Button>
          {item.status === "In Progress" ? (
            <>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedRound(item)}
                  >
                    View Checkpoints
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Checkpoints for Round {item.id}</DialogTitle>
                    <DialogDescription>
                      Review checkpoint status before completing the round
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    {mockCheckpoints[item.id]?.map((checkpoint) => (
                      <div
                        key={checkpoint.id}
                        className="flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-medium">{checkpoint.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {checkpoint.timestamp || "Not visited"}
                          </p>
                        </div>
                        {checkpoint.status === "completed" ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-yellow-500" />
                        )}
                      </div>
                    ))}
                  </div>
                  <DialogFooter>
                    <Button
                      onClick={() => {
                        setShowConfirmDialog(true);
                        setSelectedRound(item);
                      }}
                    >
                      Complete Round
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </>
          ) : null}
        </div>
      ),
    },
  ];

  const filteredData = data.filter((item) => {
    const matchesSearch = Object.values(item).some((value) =>
      value.toString().toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesLocation = locationFilter === "all" || item.location === locationFilter;
    return matchesSearch && matchesStatus && matchesLocation;
  });

  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Complete Rounds</h1>
            <p className="text-sm text-muted-foreground mt-1">
              View and complete ongoing patrol rounds
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Patrol Rounds</CardTitle>
            <CardDescription>
              View all patrol rounds and their current status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <div className="relative w-full max-w-full md:max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search rounds..."
                  value={searchQuery}
                  onChange={_handleSearch}
                  className="pl-8 border-b focus:border-b"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                </SelectContent>
              </Select>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="North Wing">North Wing</SelectItem>
                  <SelectItem value="Parking Garage">Parking Garage</SelectItem>
                  <SelectItem value="South Wing">South Wing</SelectItem>
                  <SelectItem value="Main Entrance">Main Entrance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DataTable columns={columns} data={filteredData} />
            <div className="mb-4" />
          </CardContent>
        </Card>

        {/* Confirmation Dialog */}
        <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Complete Round</DialogTitle>
              <DialogDescription>
                Are you sure you want to complete this round? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                // Here you would typically make an API call to update the round status
                console.log("Completing round:", selectedRound?.id);
                setShowConfirmDialog(false);
              }}>
                Complete Round
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
