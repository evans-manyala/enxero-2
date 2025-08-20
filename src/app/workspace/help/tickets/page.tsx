"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { FormField } from '@/components/ui/unified/FormField';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Ticket,
  CheckCircle,
  Clock,
  User,
  Mail,
  Phone,
  FileText,
  Send,
  HelpCircle,
  Info,
  AlertTriangle,
  MessageCircle,
  Settings,
  Shield,
  Building2,
  Users,
  Calendar,
  Route,
  Play,
  BarChart3,
  FileText as FileTextIcon,
  CreditCard,
  Plus,
  Eye,
  Search,
  Tag,
} from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from '@/context/auth-context-unified';
import { format } from 'date-fns';

// Form validation schema
const ticketFormSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(100, "Title must be less than 100 characters"),
  description: z.string().min(20, "Description must be at least 20 characters").max(1000, "Description must be less than 1000 characters"),
  category: z.string().min(1, "Please select a category"),
  priority: z.string().min(1, "Please select a priority"),
  contactEmail: z.string().email("Please enter a valid email address"),
  contactPhone: z.string().optional(),
  attachments: z.array(z.string()).optional(),
});

type TicketFormData = z.infer<typeof ticketFormSchema>;

interface Ticket {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  createdAt: Date;
  clientName: string;
  clientEmail: string;
  contactPhone?: string;
  attachments?: string[];
}

// Ticket categories with icons
const ticketCategories = [
  { value: "authentication", label: "Authentication & Login", icon: Shield, description: "Login issues, password problems, access denied" },
  { value: "property-management", label: "Property Management", icon: Building2, description: "Property listings, tenant management, settings" },
  { value: "visitor-management", label: "Visitor Management", icon: Users, description: "VMS system, visitor passes, check-ins" },
  { value: "worker-management", label: "Worker Management", icon: Users, description: "Worker schedules, assignments, permissions" },
  { value: "patrol-system", label: "Patrol System", icon: Route, description: "Patrol routes, checkpoints, incidents" },
  { value: "analytics", label: "Analytics & Reports", icon: BarChart3, description: "Data analysis, reporting, dashboards" },
  { value: "mobile-app", label: "Mobile Application", icon: Play, description: "Mobile app issues, crashes, performance" },
  { value: "billing", label: "Billing & Payments", icon: CreditCard, description: "Invoices, payments, subscription issues" },
  { value: "settings", label: "Account Settings", icon: Settings, description: "Profile, preferences, company settings" },
  { value: "technical", label: "Technical Support", icon: Settings, description: "System errors, performance issues, bugs" },
  { value: "feature-request", label: "Feature Request", icon: FileTextIcon, description: "New features, improvements, suggestions" },
  { value: "other", label: "Other", icon: HelpCircle, description: "General inquiries, other issues" },
];

// Priority levels
const priorityLevels = [
  { value: "low", label: "Low", description: "Minor issue, no immediate impact", color: "bg-green-100 text-green-800" },
  { value: "medium", label: "Medium", description: "Moderate issue, some impact on workflow", color: "bg-yellow-100 text-yellow-800" },
  { value: "high", label: "High", description: "Significant issue, affecting operations", color: "bg-orange-100 text-orange-800" },
  { value: "urgent", label: "Urgent", description: "Critical issue, immediate attention required", color: "bg-red-100 text-red-800" },
];

export default function HelpTicketsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<Ticket | null>(null);
  const [userTickets, setUserTickets] = useState<Ticket[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<TicketFormData>({
    resolver: zodResolver(ticketFormSchema),
    defaultValues: {
      contactEmail: user?.email || "",
      priority: "medium",
    },
  });

  const selectedCategory = watch("category");
  const selectedPriority = watch("priority");

  const getCategoryInfo = (categoryValue: string) => {
    return ticketCategories.find(cat => cat.value === categoryValue);
  };

  const getPriorityInfo = (priorityValue: string) => {
    return priorityLevels.find(priority => priority.value === priorityValue);
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Filter user tickets
  const filteredTickets = userTickets.filter(ticket => {
    return ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           ticket.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
           ticket.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const onSubmit = async (data: TicketFormData) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const ticket = {
        id: `TICK-${Date.now()}`,
        ...data,
        status: 'open',
        createdAt: new Date(),
        clientName: user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : 'Anonymous',
        clientEmail: data.contactEmail,
        category: getCategoryInfo(data.category)?.label || data.category,
        priority: data.priority,
      };

      setSubmittedTicket(ticket);
      setUserTickets(prev => [ticket, ...prev]);
      setShowSuccessDialog(true);
      reset();
      
      toast({
        title: "Ticket Submitted Successfully",
        description: `Your ticket (${ticket.id}) has been submitted and will be reviewed by our support team.`,
      });
    } catch {
      toast({
        title: "Error Submitting Ticket",
        description: "There was an error submitting your ticket. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

     return (
     <div className="mx-auto max-w-full px-8 sm:px-12 lg:px-16 py-6">
      <div className="space-y-6">
             {/* Header */}
       <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
         <div>
           <h1 className="text-2xl font-bold tracking-tight">Support Tickets</h1>
           <p className="text-sm text-muted-foreground mt-1">Submit new support tickets or view your existing tickets. Our team is here to help you resolve any issues.</p>
         </div>
       </div>

      <Tabs defaultValue="submit" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="submit" className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Submit New Ticket
          </TabsTrigger>
          <TabsTrigger value="view" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            My Tickets ({userTickets.length})
          </TabsTrigger>
        </TabsList>

                 {/* Submit Ticket Tab */}
         <TabsContent value="submit" className="space-y-6">
           <div className="grid gap-6 lg:grid-cols-4">
                         {/* Main Form */}
             <div className="lg:col-span-3 space-y-6">
              <Card>
                                 <CardHeader>
                   <CardTitle className="text-lg font-semibold flex items-center gap-2">
                     <Ticket className="h-5 w-5" />
                     Ticket Information
                   </CardTitle>
                 </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Title */}
                                                               <FormField
                        name="title"
                        label="Ticket Title"
                        placeholder="Brief description of your issue"
                        required
                        register={register}
                        error={errors.title?.message}
                        leftIcon={<FileText className="h-4 w-4" />}
                      />

                    {/* Category */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Category *</label>
                                                                    <Select onValueChange={(value) => register("category").onChange({ target: { value } })}>
                          <SelectTrigger className="focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        <SelectContent>
                          {ticketCategories.map((category) => (
                            <SelectItem key={category.value} value={category.value}>
                              <div className="flex items-center gap-2">
                                <category.icon className="h-4 w-4" />
                                <span>{category.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.category && (
                        <p className="text-sm text-red-600">{errors.category.message}</p>
                      )}
                    </div>

                    {/* Priority */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Priority *</label>
                                                                    <Select onValueChange={(value) => register("priority").onChange({ target: { value } })} defaultValue="medium">
                          <SelectTrigger className="focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors">
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                        <SelectContent>
                          {priorityLevels.map((priority) => (
                            <SelectItem key={priority.value} value={priority.value}>
                              <div className="flex items-center gap-2">
                                <Badge className={priority.color}>
                                  {priority.label}
                                </Badge>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.priority && (
                        <p className="text-sm text-red-600">{errors.priority.message}</p>
                      )}
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Description *</label>
                                                                     <Textarea
                          placeholder="Please provide detailed information about your issue, including steps to reproduce, error messages, and any relevant context..."
                          className="min-h-[120px] border border-input rounded-md focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
                          {...register("description")}
                        />
                      {errors.description && (
                        <p className="text-sm text-red-600">{errors.description.message}</p>
                      )}
                    </div>

                                         {/* Contact Information */}
                     <div className="space-y-4">
                       <h3 className="text-base font-semibold">Contact Information</h3>
                      
                                                                     <FormField
                          name="contactEmail"
                          label="Email Address"
                          type="email"
                          placeholder="your.email@example.com"
                          required
                          register={register}
                          error={errors.contactEmail?.message}
                          leftIcon={<Mail className="h-4 w-4" />}
                        />

                                                                     <FormField
                          name="contactPhone"
                          label="Phone Number (Optional)"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          register={register}
                          error={errors.contactPhone?.message}
                          leftIcon={<Phone className="h-4 w-4" />}
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end">
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="min-w-[120px]"
                      >
                        {isSubmitting ? (
                          <>
                            <Clock className="h-4 w-4 mr-2 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Submit Ticket
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
                             {/* Category Info */}
               {selectedCategory && (
                 <Card className="shadow-lg">
                                     <CardHeader className="pb-2">
                     <CardTitle className="text-sm font-medium">Category Information</CardTitle>
                   </CardHeader>
                  <CardContent>
                    {(() => {
                      const category = getCategoryInfo(selectedCategory);
                      if (!category) return null;
                      
                      return (
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <category.icon className="h-5 w-5 text-primary" />
                            <span className="font-medium">{category.label}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{category.description}</p>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
              )}

                             {/* Priority Info */}
               {selectedPriority && (
                 <Card className="shadow-lg">
                                     <CardHeader className="pb-2">
                     <CardTitle className="text-sm font-medium">Priority Level</CardTitle>
                   </CardHeader>
                  <CardContent>
                    {(() => {
                      const priority = getPriorityInfo(selectedPriority);
                      if (!priority) return null;
                      
                      return (
                        <div className="space-y-3">
                          <Badge className={priority.color}>
                            {priority.label}
                          </Badge>
                          <p className="text-sm text-muted-foreground">{priority.description}</p>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
              )}

                             {/* Help Tips */}
               <Card className="shadow-lg">
                                 <CardHeader className="pb-2">
                   <CardTitle className="text-sm font-medium flex items-center gap-2">
                     <Info className="h-4 w-4" />
                     Tips for Better Support
                   </CardTitle>
                 </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span>Include specific error messages and screenshots if possible</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Describe when the issue started and how often it occurs</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Settings className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Mention your browser, device, and any recent changes</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MessageCircle className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>We typically respond within 24 hours during business days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

                             {/* Contact Info */}
               <Card className="shadow-lg">
                                 <CardHeader className="pb-2">
                   <CardTitle className="text-sm font-medium flex items-center gap-2">
                     <HelpCircle className="h-4 w-4" />
                     Need Immediate Help?
                   </CardTitle>
                 </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <p className="text-muted-foreground">
                      For urgent issues, you can also:
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-green-600" />
                        <span>Call: +1 (555) 123-4567</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-blue-600" />
                        <span>Email: support@enxero.com</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-purple-600" />
                        <span>Live Chat: Available 9AM-6PM EST</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

                 {/* View Tickets Tab */}
         <TabsContent value="view" className="space-y-6">
           <Card className="shadow-lg">
                         <CardHeader>
               <CardTitle className="text-lg font-semibold flex items-center justify-between">
                 <span>My Support Tickets</span>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                              <input
                        type="text"
                        placeholder="Search tickets..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8 pr-4 py-2 border rounded-md text-sm w-64 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
                      />
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {filteredTickets.length === 0 ? (
                <div className="text-center py-8">
                  <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                     <h3 className="text-base font-semibold mb-2">No tickets found</h3>
                  <p className="text-muted-foreground">
                    {userTickets.length === 0 
                      ? "You haven't submitted any tickets yet. Submit your first ticket to get started."
                      : "No tickets match your search criteria."
                    }
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => {
                        setSelectedTicket(ticket);
                        setViewDialogOpen(true);
                      }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{ticket.title}</h3>
                            <Badge className={getStatusColor(ticket.status)}>
                              {ticket.status.replace('_', ' ')}
                            </Badge>
                            <Badge className={getPriorityInfo(ticket.priority)?.color}>
                              {ticket.priority}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {ticket.description}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>ID: {ticket.id}</span>
                            <span>Category: {ticket.category}</span>
                            <span>Created: {format(ticket.createdAt, 'MMM d, yyyy')}</span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
                         <DialogTitle className="text-lg font-semibold flex items-center gap-2">
               <CheckCircle className="h-5 w-5 text-green-600" />
               Ticket Submitted Successfully
             </DialogTitle>
            <DialogDescription>
              Your support ticket has been submitted and will be reviewed by our team.
            </DialogDescription>
          </DialogHeader>
          
          {submittedTicket && (
            <div className="space-y-4">
              <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Ticket ID:</span>
                    <Badge variant="outline">{submittedTicket.id}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Category:</span>
                    <span>{submittedTicket.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Priority:</span>
                    <Badge className={getPriorityInfo(submittedTicket.priority)?.color}>
                      {submittedTicket.priority}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <div className="text-sm text-muted-foreground">
                <p>We'll send updates to: <strong>{submittedTicket.clientEmail}</strong></p>
                <p className="mt-2">You can track your ticket status in your account dashboard.</p>
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowSuccessDialog(false)}>
                  Close
                </Button>
                <Button onClick={() => {
                  setShowSuccessDialog(false);
                  // Switch to view tab
                  const tabsTrigger = document.querySelector('[data-value="view"]') as HTMLElement;
                  if (tabsTrigger) tabsTrigger.click();
                }}>
                  View My Tickets
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* View Ticket Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
                         <DialogTitle className="text-lg font-semibold flex items-center gap-2">
               <Ticket className="h-5 w-5" />
               Ticket Details
             </DialogTitle>
            <DialogDescription>
              View complete ticket information and status
            </DialogDescription>
          </DialogHeader>
          
          {selectedTicket && (
            <div className="space-y-6">
              {/* Ticket Header */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{selectedTicket.title}</h3>
                    <p className="text-sm text-muted-foreground">{selectedTicket.id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(selectedTicket.status)}>
                      {selectedTicket.status.replace('_', ' ')}
                    </Badge>
                    <Badge className={getPriorityInfo(selectedTicket.priority)?.color}>
                      {selectedTicket.priority}
                    </Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                     <div>
                     <h4 className="text-sm font-semibold mb-2">Contact Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedTicket.clientName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedTicket.clientEmail}</span>
                      </div>
                      {selectedTicket.contactPhone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedTicket.contactPhone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                                     <div>
                     <h4 className="text-sm font-semibold mb-2">Ticket Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-muted-foreground" />
                        <span>Category: {selectedTicket.category}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Created: {format(selectedTicket.createdAt, 'PPP')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

                             {/* Description */}
               <div>
                 <h4 className="text-sm font-semibold mb-2">Description</h4>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">{selectedTicket.description}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-4 border-t">
                <Button variant="outline">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Add Comment
                </Button>
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          )}
                 </DialogContent>
       </Dialog>
       </div>
     </div>
   );
 }
