"use client";

import { Button } from '@/components/ui/unified';
import { useRouter } from "next/navigation";
import { FileText, FileSpreadsheet, Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { useState } from "react";

export default function DesignReportsPage() {
  const router = useRouter();
  const [reportsSearchQuery, setReportsSearchQuery] = useState("");
  const [briefsSearchQuery, setBriefsSearchQuery] = useState("");
  const [reportsCurrentPage, setReportsCurrentPage] = useState(1);
  const [briefsCurrentPage, setBriefsCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Mock data for saved reports and briefs
  const savedReports = [
    { id: 1, name: "Monthly Sales Report", description: "Sales data for the current month", date: "2023-05-15" },
    { id: 2, name: "Quarterly Financial Summary", description: "Financial overview for Q2 2023", date: "2023-06-30" },
    { id: 3, name: "Annual Performance Review", description: "Year-end performance metrics", date: "2023-12-31" },
    { id: 4, name: "Weekly Analytics Dashboard", description: "Weekly analytics and metrics", date: "2023-07-10" },
    { id: 5, name: "Customer Satisfaction Report", description: "Customer feedback and satisfaction metrics", date: "2023-08-05" },
    { id: 6, name: "Inventory Status Report", description: "Current inventory levels and status", date: "2023-09-15" },
    { id: 7, name: "Marketing Campaign Results", description: "Results from recent marketing campaigns", date: "2023-10-20" },
    { id: 8, name: "Employee Performance Review", description: "Employee performance metrics and reviews", date: "2023-11-25" },
    { id: 9, name: "Budget Allocation Report", description: "Budget allocation and spending analysis", date: "2023-12-10" },
  ];

  const savedBriefs = [
    { id: 1, name: "Executive Summary Q2", description: "Executive brief for Q2 2023", date: "2023-06-30" },
    { id: 2, name: "Project Status Update", description: "Current status of ongoing projects", date: "2023-07-15" },
    { id: 3, name: "Market Analysis Report", description: "Analysis of current market trends", date: "2023-08-01" },
    { id: 4, name: "Product Launch Brief", description: "Brief for upcoming product launch", date: "2023-09-10" },
    { id: 5, name: "Competitor Analysis", description: "Analysis of competitor strategies", date: "2023-10-15" },
    { id: 6, name: "Customer Feedback Summary", description: "Summary of customer feedback", date: "2023-11-20" },
    { id: 7, name: "Year-End Review", description: "Year-end performance and achievements", date: "2023-12-31" },
    { id: 8, name: "Strategic Planning Brief", description: "Strategic planning for next year", date: "2024-01-10" },
    { id: 9, name: "Resource Allocation Brief", description: "Resource allocation and planning", date: "2024-02-15" },
  ];

  // Filter reports and briefs based on search query
  const filteredReports = savedReports.filter(report => 
    report.name.toLowerCase().includes(reportsSearchQuery.toLowerCase()) || 
    report.description.toLowerCase().includes(reportsSearchQuery.toLowerCase())
  );

  const filteredBriefs = savedBriefs.filter(brief => 
    brief.name.toLowerCase().includes(briefsSearchQuery.toLowerCase()) || 
    brief.description.toLowerCase().includes(briefsSearchQuery.toLowerCase())
  );

  // Calculate pagination for reports
  const reportsTotalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const reportsStartIndex = (reportsCurrentPage - 1) * itemsPerPage;
  const reportsEndIndex = reportsStartIndex + itemsPerPage;
  const paginatedReports = filteredReports.slice(reportsStartIndex, reportsEndIndex);

  // Calculate pagination for briefs
  const briefsTotalPages = Math.ceil(filteredBriefs.length / itemsPerPage);
  const briefsStartIndex = (briefsCurrentPage - 1) * itemsPerPage;
  const briefsEndIndex = briefsStartIndex + itemsPerPage;
  const paginatedBriefs = filteredBriefs.slice(briefsStartIndex, briefsEndIndex);

  // Handle page changes
  const handleReportsPageChange = (page: number) => {
    setReportsCurrentPage(page);
  };

  const handleBriefsPageChange = (page: number) => {
    setBriefsCurrentPage(page);
  };

  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Design Reports</h1>
              <p className="text-sm text-muted-foreground mt-1">Create and manage reports and briefs</p>
            </div>
            <div className="flex gap-4">
              <Button
                onClick={() => router.push("/workspace/studio/design-reports/briefs/create?dev=true")}
                className="flex items-center gap-2"
              >
                <FileText className="h-4 w-4" />
                Create Brief
              </Button>
              <Button
                onClick={() => router.push("/workspace/studio/design-reports/create?dev=true")}
                className="flex items-center gap-2"
              >
                <FileSpreadsheet className="h-4 w-4" />
                Create Report
              </Button>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Reports and Briefs</CardTitle>
            <CardDescription>View and manage your saved reports and briefs</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="reports" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="reports">Saved Reports</TabsTrigger>
                <TabsTrigger value="briefs">Saved Briefs</TabsTrigger>
              </TabsList>

              <TabsContent value="reports">
                <div className="mb-4">
                  <div className="relative w-full max-w-full md:max-w-sm">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                      placeholder="Search reports..."
                      className="pl-8 border-b focus:border-b"
                      value={reportsSearchQuery}
                      onChange={(e) => setReportsSearchQuery(e.target.value)}
                    />
          </div>
        </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paginatedReports.map((report) => (
                    <Card key={report.id}>
                      <CardHeader>
                <CardTitle className="text-sm font-medium">{report.name}</CardTitle>
                        <CardDescription>{report.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-xs text-muted-foreground">Created: {report.date}</p>
                      </CardContent>
                      <CardFooter className="flex justify-between">
                        <Button variant="outline" size="sm">View</Button>
                        <Button variant="outline" size="sm">Edit</Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
                {reportsTotalPages > 1 && (
                  <div className="flex items-center justify-between mt-4">
                    <div className="text-sm text-muted-foreground">
                      Showing {reportsStartIndex + 1}-{Math.min(reportsEndIndex, filteredReports.length)} of {filteredReports.length} reports
                    </div>
                <div className="flex items-center space-x-2">
                  <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReportsPageChange(1)}
                        disabled={reportsCurrentPage === 1}
                      >
                        <ChevronsLeft className="h-4 w-4" />
                        <span className="sr-only">First page</span>
                  </Button>
                  <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReportsPageChange(reportsCurrentPage - 1)}
                        disabled={reportsCurrentPage === 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span className="sr-only">Previous page</span>
                      </Button>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: reportsTotalPages }, (_, i) => i + 1).map((page) => (
                          <Button
                            key={page}
                            variant={page === reportsCurrentPage ? "default" : "outline"}
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => handleReportsPageChange(page)}
                          >
                            {page}
                          </Button>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReportsPageChange(reportsCurrentPage + 1)}
                        disabled={reportsCurrentPage === reportsTotalPages}
                      >
                        <ChevronRight className="h-4 w-4" />
                        <span className="sr-only">Next page</span>
                  </Button>
                  <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReportsPageChange(reportsTotalPages)}
                        disabled={reportsCurrentPage === reportsTotalPages}
                      >
                        <ChevronsRight className="h-4 w-4" />
                        <span className="sr-only">Last page</span>
                  </Button>
                </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="briefs">
                <div className="mb-4">
                  <div className="relative w-full max-w-full md:max-w-sm">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search briefs..."
                      className="pl-8 border-b focus:border-b"
                      value={briefsSearchQuery}
                      onChange={(e) => setBriefsSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paginatedBriefs.map((brief) => (
                    <Card key={brief.id}>
                      <CardHeader>
                        <CardTitle className="text-sm font-medium">{brief.name}</CardTitle>
                        <CardDescription>{brief.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-xs text-muted-foreground">Created: {brief.date}</p>
                      </CardContent>
                      <CardFooter className="flex justify-between">
                        <Button variant="outline" size="sm">View</Button>
                        <Button variant="outline" size="sm">Edit</Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
                {briefsTotalPages > 1 && (
                  <div className="flex items-center justify-between mt-4">
                    <div className="text-sm text-muted-foreground">
                      Showing {briefsStartIndex + 1}-{Math.min(briefsEndIndex, filteredBriefs.length)} of {filteredBriefs.length} briefs
                  </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleBriefsPageChange(1)}
                        disabled={briefsCurrentPage === 1}
                      >
                        <ChevronsLeft className="h-4 w-4" />
                        <span className="sr-only">First page</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleBriefsPageChange(briefsCurrentPage - 1)}
                        disabled={briefsCurrentPage === 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span className="sr-only">Previous page</span>
                      </Button>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: briefsTotalPages }, (_, i) => i + 1).map((page) => (
                          <Button
                            key={page}
                            variant={page === briefsCurrentPage ? "default" : "outline"}
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => handleBriefsPageChange(page)}
                          >
                            {page}
                          </Button>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleBriefsPageChange(briefsCurrentPage + 1)}
                        disabled={briefsCurrentPage === briefsTotalPages}
                      >
                        <ChevronRight className="h-4 w-4" />
                        <span className="sr-only">Next page</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleBriefsPageChange(briefsTotalPages)}
                        disabled={briefsCurrentPage === briefsTotalPages}
                      >
                        <ChevronsRight className="h-4 w-4" />
                        <span className="sr-only">Last page</span>
                      </Button>
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 