"use client";
import { useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/unified';
import { Download, Loader2, Search } from "lucide-react";
import { PatrolReport as PDFReport } from "@/components/pdf/PatrolReport";
import { pdf } from "@react-pdf/renderer";
import { toast } from "sonner";
import { ReactNode } from "react";
import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import { Input } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useClientTime } from '@/hooks';

interface PatrolReport {
  id: string;
  date: string;
  officer: string;
  shift: string;
  area: string;
  findings: string;
  actionTaken: string;
  severity: "low" | "medium" | "high";
  status: "pending" | "reviewed" | "archived";
  timeDelta?: string;
}

interface PDFReportData {
  id: string;
  patrolOfficer: string;
  location: string;
  startTime: string;
  endTime: string;
  status: "Completed" | "In Progress";
  checkpoints: string;
  incidents: string;
}

interface TableColumn {
  key: string;
  header: string;
  cell?: (item: PatrolReport) => ReactNode;
}

const calculateTimeDelta = (dateStr: string) => {
  const reportDate = new Date(dateStr);
  const now = new Date();
  const diffInHours = Math.abs(now.getTime() - reportDate.getTime()) / 36e5;

  if (diffInHours < 1) {
    return "Less than 1 hour ago";
  } else if (diffInHours < 24) {
    return `${Math.floor(diffInHours)} hours ago`;
  } else {
    const days = Math.floor(diffInHours / 24);
    return `${days} ${days === 1 ? "day" : "days"} ago`;
  }
};

const DownloadButton = ({ item }: { item: PatrolReport }) => {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [currentTime] = useClientTime();
  const isClient = typeof window !== 'undefined';

  const handleDownloadPDF = async () => {
    try {
      setIsGeneratingPDF(true);

      const reportData: PDFReportData = {
        id: item.id,
        patrolOfficer: item.officer,
        location: item.area,
        startTime: item.date,
        endTime: isClient ? currentTime.toISOString() : '',
        status: item.status === "reviewed" ? "Completed" : "In Progress",
        checkpoints: "All",
        incidents: item.findings,
      };

      const blob = await pdf(<PDFReport round={reportData} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `patrol-report-${item.id}-${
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
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleDownloadPDF}
      disabled={isGeneratingPDF}
    >
      {isGeneratingPDF ? (
        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
      ) : (
        <Download className="h-4 w-4 mr-1" />
      )}
      Download Report
    </Button>
  );
};

const columns: TableColumn[] = [
  {
    key: "id",
    header: "Report ID",
  },
  {
    key: "date",
    header: "Date & Time",
  },
  {
    key: "officer",
    header: "Officer",
  },
  {
    key: "shift",
    header: "Shift",
  },
  {
    key: "area",
    header: "Patrol Area",
  },
  {
    key: "findings",
    header: "Findings",
  },
  {
    key: "actionTaken",
    header: "Action Taken",
  },
  {
    key: "severity",
    header: "Severity",
    cell: (item: PatrolReport) => (
      <Badge
        variant={
          item.severity === "high"
            ? "destructive"
            : item.severity === "medium"
            ? "secondary"
            : "outline"
        }
      >
        {item.severity.toUpperCase()}
      </Badge>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (item: PatrolReport) => (
      <Badge
        variant={
          item.status === "reviewed"
            ? "default"
            : item.status === "pending"
            ? "secondary"
            : "outline"
        }
      >
        {item.status.toUpperCase()}
      </Badge>
    ),
  },
  {
    key: "timeDelta",
    header: "Time Ago",
    cell: (item: PatrolReport) => (
      <span className="text-sm text-muted-foreground">
        {calculateTimeDelta(item.date)}
      </span>
    ),
  },
  {
    key: "actions",
    header: "Actions",
    cell: (item: PatrolReport) => <DownloadButton item={item} />,
  },
];

const data: PatrolReport[] = [
  {
    id: "PR001",
    date: "2024-03-20 09:30 AM",
    officer: "John Smith",
    shift: "Morning",
    area: "North Wing",
    findings: "All clear, no incidents to report",
    actionTaken: "Regular patrol completed",
    severity: "low",
    status: "reviewed",
  },
  {
    id: "PR002",
    date: "2024-03-20 02:15 PM",
    officer: "Sarah Johnson",
    shift: "Afternoon",
    area: "Parking Garage",
    findings: "Suspicious vehicle parked in restricted area",
    actionTaken: "Vehicle details recorded and reported to supervisor",
    severity: "medium",
    status: "pending",
  },
  {
    id: "PR003",
    date: "2024-03-20 08:45 PM",
    officer: "Mike Wilson",
    shift: "Evening",
    area: "Main Entrance",
    findings: "Unauthorized access attempt",
    actionTaken: "Individual escorted off premises, incident documented",
    severity: "high",
    status: "reviewed",
  },
  {
    id: "PR004",
    date: "2024-03-21 01:20 AM",
    officer: "Emily Brown",
    shift: "Night",
    area: "South Wing",
    findings: "Maintenance door found unlocked",
    actionTaken: "Door secured and reported to facility management",
    severity: "medium",
    status: "archived",
  },
];

// Create a component for combined PDF
const CombinedPatrolReports = ({ reports }: { reports: PatrolReport[] }) => {
  const [currentTime] = useClientTime();
  const isClient = typeof window !== 'undefined';
  const styles = StyleSheet.create({
    page: {
      padding: 20,
      fontFamily: "Helvetica",
    },
    header: {
      marginBottom: 20,
      alignItems: "center",
      textAlign: "center",
    },
    logo: {
      width: 100,
      height: 40,
      marginBottom: 8,
      objectFit: "contain",
    },
    companyName: {
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 4,
    },
    title: {
      fontSize: 16,
      marginBottom: 4,
      color: "#666666",
    },
    subtitle: {
      fontSize: 8,
      color: "#666666",
      marginBottom: 15,
    },
    statsRow: {
      flexDirection: "row",
      justifyContent: "space-around",
      marginBottom: 15,
      padding: 8,
      backgroundColor: "#f5f5f5",
    },
    statBox: {
      alignItems: "center",
      padding: 8,
    },
    statLabel: {
      fontSize: 8,
      color: "#666666",
    },
    statValue: {
      fontSize: 14,
      fontWeight: "bold",
      color: "#000000",
    },
    table: {
      width: "100%",
      marginTop: 8,
    },
    tableHeader: {
      backgroundColor: "#f0f0f0",
      flexDirection: "row",
      borderBottomWidth: 1,
      borderBottomColor: "#000",
      borderTopWidth: 1,
      borderTopColor: "#000",
    },
    tableRow: {
      flexDirection: "row",
      borderBottomWidth: 1,
      borderBottomColor: "#dddddd",
      minHeight: 20,
    },
    cell: {
      padding: 6,
      fontSize: 7,
      borderRightWidth: 1,
      borderRightColor: "#dddddd",
      justifyContent: "center",
    },
    headerCell: {
      fontSize: 8,
      fontWeight: "bold",
      padding: 6,
      backgroundColor: "#f0f0f0",
      borderRightWidth: 1,
      borderRightColor: "#dddddd",
    },
    footer: {
      position: "absolute",
      bottom: 20,
      left: 20,
      right: 20,
      textAlign: "center",
      fontSize: 8,
      color: "#666666",
      borderTopWidth: 1,
      borderTopColor: "#dddddd",
      paddingTop: 8,
    },
    idColumn: { width: "7%" },
    dateColumn: { width: "10%" },
    timeDeltaColumn: { width: "8%" },
    officerColumn: { width: "10%" },
    areaColumn: { width: "10%" },
    findingsColumn: { width: "20%" },
    actionColumn: { width: "20%" },
    severityColumn: { width: "7%" },
    statusColumn: { width: "8%" },
  });

  const totalReports = reports.length;
  const pendingReports = reports.filter((r) => r.status === "pending").length;
  const reviewedReports = reports.filter((r) => r.status === "reviewed").length;
  const highSeverity = reports.filter((r) => r.severity === "high").length;

  const calculateTimeDelta = (reportDate: string) => {
    const now = new Date();
    const report = new Date(reportDate);
    const diffInMinutes = Math.floor(
      (now.getTime() - report.getTime()) / (1000 * 60)
    );

    const hours = Math.floor(diffInMinutes / 60);
    const minutes = diffInMinutes % 60;

    return `${hours}h ${minutes}m ago`;
  };

  // Sort reports by date
  const sortedReports = [...reports].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <View style={styles.header}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image 
            src="/images/logo-detailed-dark.svg" 
            style={styles.logo}
          />
          <Text style={styles.companyName}>Enxero Systems</Text>
          <Text style={styles.title}>Patrol Reports Summary</Text>
          <Text style={styles.subtitle}>
            Generated on: {isClient ? currentTime.toLocaleString() : ''}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{totalReports}</Text>
            <Text style={styles.statLabel}>Total Records</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{pendingReports}</Text>
            <Text style={styles.statLabel}>Pending Review</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{reviewedReports}</Text>
            <Text style={styles.statLabel}>Reviewed</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{highSeverity}</Text>
            <Text style={styles.statLabel}>High Severity</Text>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.headerCell, styles.idColumn]}>#</Text>
            <Text style={[styles.headerCell, styles.dateColumn]}>
              Date & Time
            </Text>

            <Text style={[styles.headerCell, styles.officerColumn]}>
              Officer
            </Text>
            <Text style={[styles.headerCell, styles.areaColumn]}>Area</Text>
            <Text style={[styles.headerCell, styles.findingsColumn]}>
              Findings
            </Text>
            <Text style={[styles.headerCell, styles.actionColumn]}>
              Action Taken
            </Text>
            <Text style={[styles.headerCell, styles.timeDeltaColumn]}>
              Time Delta
            </Text>
            <Text style={[styles.headerCell, styles.severityColumn]}>
              Severity
            </Text>
            <Text style={[styles.headerCell, styles.statusColumn]}>Status</Text>
          </View>

          {sortedReports.map((report, index) => (
            <View
              key={index}
              style={[
                styles.tableRow,
                index % 2 === 0 ? { backgroundColor: "#fafafa" } : {},
              ]}
            >
              <Text style={[styles.cell, styles.idColumn]}>{index + 1}</Text>
              <Text style={[styles.cell, styles.dateColumn]}>
                {report.date}
              </Text>

              <Text style={[styles.cell, styles.officerColumn]}>
                {report.officer}
              </Text>
              <Text style={[styles.cell, styles.areaColumn]}>
                {report.area}
              </Text>
              <Text style={[styles.cell, styles.findingsColumn]}>
                {report.findings}
              </Text>
              <Text style={[styles.cell, styles.actionColumn]}>
                {report.actionTaken}
              </Text>
              <Text style={[styles.cell, styles.timeDeltaColumn]}>
                {calculateTimeDelta(report.date)}
              </Text>
              <Text style={[styles.cell, styles.severityColumn]}>
                {report.severity.toUpperCase()}
              </Text>
              <Text style={[styles.cell, styles.statusColumn]}>
                {report.status.toUpperCase()}
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.footer}>
          Enxero Systems - Security Management System
        </Text>
      </Page>
    </Document>
  );
};

const PatrolReportsPage = () => {
  const [isGeneratingAllPDF, setIsGeneratingAllPDF] = useState(false);
  const [_generatingPDFId, _setGeneratingPDFId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  
  const handleDownloadAllReports = async () => {
    try {
      setIsGeneratingAllPDF(true);
      const blob = await pdf(<CombinedPatrolReports reports={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Enxero-All-Patrol-Reports-${
        new Date().toISOString().split("T")[0]
      }.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("All reports downloaded successfully");
    } catch (error) {
      console.error("Error generating combined PDF:", error);
      toast.error("Failed to generate combined report");
    } finally {
      setIsGeneratingAllPDF(false);
    }
  };

  const filteredData = data.filter((item) => {
    const matchesSearch = Object.values(item).some((value) =>
      value.toString().toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesSeverity = severityFilter === "all" || item.severity === severityFilter;
    return matchesSearch && matchesStatus && matchesSeverity;
  });

  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Patrol Reports</h1>
            <p className="text-sm text-muted-foreground mt-1">
              View and download detailed patrol reports
            </p>
          </div>
          <Button
            onClick={handleDownloadAllReports}
            disabled={isGeneratingAllPDF}
            className="w-full md:w-auto"
          >
            {isGeneratingAllPDF ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Download className="h-4 w-4 mr-2" />
            )}
            Download All Reports
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Patrol Reports</CardTitle>
            <CardDescription>
              View all patrol reports and their current status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <div className="relative w-full max-w-full md:max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search reports..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 border-b focus:border-b"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="reviewed">Reviewed</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severity</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* Mobile Cards View */}
            <div className="grid gap-4 md:hidden">
              {filteredData.map((report) => (
                <Card key={report.id} className="p-4">
                  <div className="space-y-3">
                    {/* Header with report ID and status */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">Report #{report.id}</h3>
                        <p className="text-sm text-muted-foreground">{report.date}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Badge
                          variant={
                            report.status === "reviewed"
                              ? "default"
                              : report.status === "pending"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {report.status.toUpperCase()}
                        </Badge>
                        <Badge
                          variant={
                            report.severity === "high"
                              ? "destructive"
                              : report.severity === "medium"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {report.severity.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    
                    {/* Report Details */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Officer:</span>
                        <span className="text-sm">{report.officer}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Shift:</span>
                        <span className="text-sm">{report.shift}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Area:</span>
                        <span className="text-sm">{report.area}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">Findings:</span>
                        </div>
                        <p className="text-sm text-muted-foreground ml-4">{report.findings}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">Action Taken:</span>
                        </div>
                        <p className="text-sm text-muted-foreground ml-4">{report.actionTaken}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Time Ago:</span>
                        <span className="text-sm text-muted-foreground">{calculateTimeDelta(report.date)}</span>
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-2 border-t">
                      <DownloadButton item={report} />
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block">
              <DataTable columns={columns} data={filteredData} />
            </div>
            <div className="mb-4" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PatrolReportsPage;
