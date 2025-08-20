"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Plus, Trash2, CreditCard, Banknote, FileText, Download, Eye, Settings, Users, AlertTriangle } from "lucide-react";

export default function PaymentMethodsSettingsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('payment-methods');

  // Function to handle navigation to secure payment page for invoice payment
  const handlePayInvoice = (invoice: { id: string; amount: number; description: string; dueDate: string }) => {
    const paymentData = {
      items: [
        {
          id: invoice.id,
          name: `Invoice Payment - ${invoice.id}`,
          cost: invoice.amount,
          description: invoice.description,
          type: 'invoice' as const,
          dueDate: invoice.dueDate
        }
      ]
    };
    
    // Navigate to secure payment page with invoice data
    const paymentParam = encodeURIComponent(JSON.stringify(paymentData.items));
    router.push(`/workspace/settings/secure-payment?cart=${paymentParam}&dev=true`);
  };

  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your payment methods and invoices.
            </p>
          </div>
        </div>

        {/* Tabbed Content */}
                 <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
           <TabsList className="grid w-full grid-cols-3">
             <TabsTrigger value="payment-methods" className="flex items-center space-x-2">
               <CreditCard className="h-4 w-4" />
               <span>Payment Methods</span>
             </TabsTrigger>
             <TabsTrigger value="invoices" className="flex items-center space-x-2">
               <FileText className="h-4 w-4" />
               <span>Invoices</span>
             </TabsTrigger>
             <TabsTrigger value="settings" className="flex items-center space-x-2">
               <Settings className="h-4 w-4" />
               <span>Settings</span>
             </TabsTrigger>
           </TabsList>

          {/* Payment Methods Tab */}
          <TabsContent value="payment-methods" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configured Payment Methods</CardTitle>
                <CardDescription>
                  View and manage your payment methods.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Active Payment Methods</h3>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Payment Method
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Method</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        Credit Card
                      </TableCell>
                      <TableCell>**** **** **** 1234</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                          Active
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="flex items-center gap-2">
                        <Banknote className="h-4 w-4" />
                        Bank Transfer
                      </TableCell>
                      <TableCell>Account ending in 5678</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                          Active
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button>Save Changes</Button>
            </div>
          </TabsContent>

          {/* Invoices Tab */}
          <TabsContent value="invoices" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Invoice History</CardTitle>
                <CardDescription>
                  View and manage your billing invoices.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                                 <div>
                   <h3 className="text-lg font-medium">Recent Invoices</h3>
                   <p className="text-sm text-muted-foreground mt-1">
                     Click on pending or overdue invoices to pay them securely
                   </p>
                 </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice #</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow 
                      className="cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => handlePayInvoice({
                        id: 'INV-2024-003',
                        amount: 450.00,
                        description: 'Overdue invoice for December 2024 subscription',
                        dueDate: 'Dec 15, 2024'
                      })}
                    >
                      <TableCell className="font-medium">INV-2024-003</TableCell>
                      <TableCell>Dec 15, 2024</TableCell>
                      <TableCell>KSH 45,000</TableCell>
                      <TableCell>
                        <Badge variant="destructive" className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          Overdue
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow 
                      className="cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => handlePayInvoice({
                        id: 'INV-2024-004',
                        amount: 350.00,
                        description: 'Pending invoice for January 2025 subscription',
                        dueDate: 'Jan 15, 2025'
                      })}
                    >
                      <TableCell className="font-medium">INV-2024-004</TableCell>
                      <TableCell>Jan 15, 2025</TableCell>
                      <TableCell>KSH 35,000</TableCell>
                      <TableCell>
                        <Badge variant="secondary">Pending</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">INV-2024-001</TableCell>
                      <TableCell>Jan 15, 2024</TableCell>
                      <TableCell>KSH 29,900</TableCell>
                      <TableCell>
                        <Badge variant="default">Paid</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">INV-2024-002</TableCell>
                      <TableCell>Jan 10, 2024</TableCell>
                      <TableCell>KSH 19,900</TableCell>
                      <TableCell>
                        <Badge variant="default">Paid</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">INV-2023-012</TableCell>
                      <TableCell>Dec 15, 2023</TableCell>
                      <TableCell>KSH 29,900</TableCell>
                      <TableCell>
                        <Badge variant="default">Paid</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
                     </TabsContent>

           {/* Settings Tab */}
           <TabsContent value="settings" className="space-y-6">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               {/* Billing Settings */}
               <Card>
                 <CardHeader>
                   <CardTitle className="flex items-center space-x-2">
                     <Settings className="h-5 w-5" />
                     <span>Billing Settings</span>
                   </CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                   <div className="flex items-center justify-between">
                     <div>
                       <div className="font-medium">Auto-renewal</div>
                       <div className="text-sm text-muted-foreground">
                         Automatically renew your subscription. Next renewal: Dec 15, 2024
                       </div>
                     </div>
                     <Switch defaultChecked />
                   </div>
                   <div className="flex items-center justify-between">
                     <div>
                       <div className="font-medium">Email notifications</div>
                       <div className="text-sm text-muted-foreground">Receive billing notifications</div>
                     </div>
                     <Switch defaultChecked />
                   </div>
                   <div className="flex items-center justify-between">
                     <div>
                       <div className="font-medium">SMS notifications</div>
                       <div className="text-sm text-muted-foreground">Receive SMS notifications</div>
                     </div>
                     <Switch />
                   </div>
                 </CardContent>
               </Card>

               {/* Delegate Management */}
               <Card>
                 <CardHeader>
                   <CardTitle className="flex items-center space-x-2">
                     <Users className="h-5 w-5" />
                     <span>Delegate Management</span>
                   </CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                   <div className="text-center py-4 text-muted-foreground">
                     No delegate assigned
                   </div>
                   <Button className="w-full" variant="outline">
                     Assign Delegate
                   </Button>
                 </CardContent>
               </Card>
             </div>
           </TabsContent>
         </Tabs>
       </div>
     </div>
   );
}
