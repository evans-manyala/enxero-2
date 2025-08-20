"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from '@/components/ui/unified';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Mail, Phone, User, Shield, UserCheck, Pencil } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/unified';
import { useForm } from "react-hook-form";

interface Worker {
  id: string;
  workerId: string;
  isUser: boolean;
  isEmployee: boolean;
  title: "Mr." | "Mrs." | "Ms." | "Dr." | "Prof." | "Hon.";
  fullName: string;
  workerPicture: string;
  phone: string;
  email: string;
  idNumber: string;
  policeClearanceNumber: string | null;
  policeClearanceExpiry: Date | null;
  status: "active" | "suspended" | "blacklisted";
  nextOfKinFullName: string | null;
  nextOfKinRelationship: string | null;
  nextOfKinPhone: string | null;
  workerType: "Worker" | "Cleaner" | "Gardener" | "Maintenance";
  shift: "Morning" | "Night" | "Afternoon";
  location: string;
  licenseNumber: string;
  licenseExpiry: Date;
  lastActive: Date;
}

// Mock data - replace with actual API call
const mockWorkers: Worker[] = [
  {
    id: "1",
    workerId: "W001",
    isUser: true,
    isEmployee: true,
    title: "Mr.",
    fullName: "John Doe",
    workerPicture: "/images/workers/john-doe.jpg",
    email: "john@example.com",
    phone: "+254712345678",
    idNumber: "1234567890",
    policeClearanceNumber: "PC123456",
    policeClearanceExpiry: new Date("2025-03-20"),
    status: "active",
    nextOfKinFullName: "Jane Doe",
    nextOfKinRelationship: "Spouse",
    nextOfKinPhone: "+254723456789",
    workerType: "Worker",
    shift: "Morning",
    location: "Main Gate",
    licenseNumber: "G123456",
    licenseExpiry: new Date("2025-03-20"),
    lastActive: new Date("2024-03-20"),
  },
  {
    id: "2",
    workerId: "W002",
    isUser: false,
    isEmployee: true,
    title: "Mrs.",
    fullName: "Jane Smith",
    workerPicture: "/images/workers/jane-smith.jpg",
    email: "jane@example.com",
    phone: "+254723456789",
    idNumber: "1234567891",
    policeClearanceNumber: null,
    policeClearanceExpiry: null,
    status: "active",
    nextOfKinFullName: null,
    nextOfKinRelationship: null,
    nextOfKinPhone: null,
    workerType: "Worker",
    shift: "Night",
    location: "Back Gate",
    licenseNumber: "G123457",
    licenseExpiry: new Date("2025-03-21"),
    lastActive: new Date("2024-03-19"),
  },
];

export default function WorkerProfilePage() {
  const params = useParams();
  const router = useRouter();
  const [worker, setWorker] = useState<Worker | null>(null);
  const [loading, setLoading] = useState(true);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [addNextOfKinOpen, setAddNextOfKinOpen] = useState(false);
  const nextOfKinForm = useForm({
    defaultValues: {
      fullName: "",
      relationship: "",
      phone: "",
    },
  });

  useEffect(() => {
    // Simulate API call
    const fetchWorker = () => {
      const foundWorker = mockWorkers.find(w => w.id === params.id);
      setWorker(foundWorker || null);
      setLoading(false);
    };

    fetchWorker();
  }, [params.id]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="container space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Worker Profile</h1>
              <p className="text-sm text-muted-foreground mt-1">Loading worker details...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="space-y-6">
        <div className="container space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Worker Profile</h1>
              <p className="text-sm text-muted-foreground mt-1">Worker not found</p>
            </div>
            <Button onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Worker Profile</h1>
              <p className="text-sm text-muted-foreground mt-1">
                View and manage worker details
              </p>
            </div>
          </div>
          <Button onClick={() => setEditDialogOpen(true)}>
            <Pencil className="h-4 w-4 mr-2" />
            Edit Worker
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader>
              <div className="flex flex-col items-center space-y-4">
                <div className="h-32 w-32 rounded-full overflow-hidden bg-muted flex items-center justify-center">
                  {worker.workerPicture && typeof worker.workerPicture === 'string' && worker.workerPicture.trim() !== '' && !imageError ? (
                    <Image 
                      src={worker.workerPicture} 
                      alt={worker.fullName} 
                      width={128}
                      height={128}
                      className="h-full w-full object-cover"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <span className="text-2xl font-bold text-muted-foreground">
                      {worker.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="text-center">
                  <CardTitle className="text-lg">{worker.fullName}</CardTitle>
                  <CardDescription>Worker ID: {worker.workerId}</CardDescription>
                </div>
                <Badge 
                  variant={worker.status === "active" ? "default" : "secondary"}
                  className="text-sm"
                >
                  {worker.status.charAt(0).toUpperCase() + worker.status.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span className="text-xs">{worker.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span className="text-xs">{worker.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span className="text-xs">{worker.workerType}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span className="text-xs">{worker.isUser ? "System User" : "Not a System User"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span className="text-xs">{worker.isEmployee ? "Employee" : "Contractor"}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="md:col-span-2">
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="nextOfKin">Next of Kin</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Worker's personal details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Title</p>
                        <p className="text-sm">{worker.title}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Full Name</p>
                        <p className="text-sm">{worker.fullName}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">ID/Passport</p>
                        <p className="text-sm">{worker.idNumber}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Worker Type</p>
                        <p className="text-sm">{worker.workerType}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Shift</p>
                        <p className="text-sm">{worker.shift}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Location</p>
                        <p className="text-sm">{worker.location}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>License Information</CardTitle>
                    <CardDescription>Worker's license details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">License Number</p>
                        <p className="text-sm">{worker.licenseNumber}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">License Expiry</p>
                        <p className="text-sm">{worker.licenseExpiry.toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground">Upload License Document</label>
                      <Input type="file" accept="application/pdf,image/*" />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="documents" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Police Clearance</CardTitle>
                    <CardDescription>Police clearance information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {worker.policeClearanceNumber ? (
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">Clearance Number</p>
                          <p className="text-sm">{worker.policeClearanceNumber}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">Expiry Date</p>
                          <p className="text-sm">{worker.policeClearanceExpiry?.toLocaleDateString()}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground">No police clearance information available</p>
                    )}
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground">Upload Police Clearance Document</label>
                      <Input type="file" accept="application/pdf,image/*" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground">Upload ID Document</label>
                      <Input type="file" accept="application/pdf,image/*" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground">Upload Passport Document</label>
                      <Input type="file" accept="application/pdf,image/*" />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="nextOfKin" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Next of Kin</CardTitle>
                    <CardDescription>Emergency contact information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {worker.nextOfKinFullName ? (
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">Full Name</p>
                          <p className="text-sm">{worker.nextOfKinFullName}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">Relationship</p>
                          <p className="text-sm">{worker.nextOfKinRelationship}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">Phone Number</p>
                          <p className="text-sm">{worker.nextOfKinPhone}</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-xs text-muted-foreground">No next of kin information available</p>
                        <Button size="sm" onClick={() => setAddNextOfKinOpen(true)}>
                          Add Next of Kin
                        </Button>
                      </>
                    )}
                  </CardContent>
                </Card>
                <Dialog open={addNextOfKinOpen} onOpenChange={setAddNextOfKinOpen}>
                  <DialogContent className="sm:max-w-[400px]">
                    <DialogHeader>
                      <DialogTitle>Add Next of Kin</DialogTitle>
                      <DialogDescription>Enter next of kin details below.</DialogDescription>
                    </DialogHeader>
                    <form className="space-y-4">
                      <div>
                        <label className="text-xs font-medium text-muted-foreground">Full Name</label>
                        <Input {...nextOfKinForm.register("fullName")} placeholder="Full Name" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted-foreground">Relationship</label>
                        <Input {...nextOfKinForm.register("relationship")} placeholder="Relationship" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted-foreground">Phone Number</label>
                        <Input {...nextOfKinForm.register("phone")} placeholder="Phone Number" />
                      </div>
                      <DialogFooter>
                        <Button variant="outline" type="button" onClick={() => setAddNextOfKinOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit">Save</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Worker</DialogTitle>
            <DialogDescription>
              Update worker information. All fields marked with * are required.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
            <p className="text-sm text-muted-foreground">Edit functionality will be implemented here.</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
} 