"use client";
import { useAuth } from '@/context/auth-context-unified';
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Form } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  AlertTriangle,
  Building, 
  Users, 
  CreditCard, 
  Settings, 
  CheckCircle, 
  XCircle,
  Calendar,
  HardDrive,
  MessageSquare,
  ShoppingCart,
  Shield,
  Layout,
  Info,
  Plus
} from "lucide-react";
import { Input } from "@/components/ui/unified";

// Core types
import {
  WorkspaceItems,
  DelegateFormData,
  StorageFormData,
  UserSeatsFormData,
  SMSBundleFormData,
  Delegate,
  STORAGE_OPTIONS,
  USER_SEATS_OPTIONS,
  SMS_BUNDLE_OPTIONS,
  DEFAULT_WORKSPACE_ITEMS,
} from "@/types";

// Sample delegates data (replace with actual data from your backend)
const delegates: Delegate[] = [
  { id: "1", name: "John Smith", position: "Property Manager", endDate: new Date("2024-12-31") },
  { id: "2", name: "Sarah Johnson", position: "HR Manager", endDate: new Date("2024-12-31") },
];

export default function ManagePlanPage() {
  const { user: _user } = useAuth();
  const router = useRouter();
  const [workspaceItems] = useState<WorkspaceItems>(DEFAULT_WORKSPACE_ITEMS);
  const [activeTab, setActiveTab] = useState("overview");
  const [cart, setCart] = useState<{ id: string; name: string; cost: number; icon?: React.ComponentType<{ className?: string }>; description?: string }[]>([]);
  const [serviceCart, setServiceCart] = useState<{ id: string; name: string; description: string; cost: number; type: string; moduleName?: string; effectiveDate: string; message: string; newPlan?: string }[]>([]);
  const [autoRenewalEnabled, setAutoRenewalEnabled] = useState(true);
  const [nextRenewalDate] = useState('Dec 15, 2024');
  const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false);
  const [moduleToDeactivate, setModuleToDeactivate] = useState<{ id: string; name: string; cost: number } | null>(null);
  const [deactivateConfirmation, setDeactivateConfirmation] = useState('');
  const [_paymentMethodDialogOpen, setPaymentMethodDialogOpen] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: '',
    city: '',
    postalCode: '',
    country: 'Kenya',
    mpesaPhone: ''
  });
  const [activeModules, setActiveModules] = useState([
    {
      id: 'property-management-pro',
      name: 'Property Management PRO',
      icon: Building,
      cost: 8300,
      status: 'active',
      activatedDate: 'Dec 1, 2024',
      usage: 75
    }
  ]);

  const [_isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);
  const [_selectedDelegate, setSelectedDelegate] = useState<Delegate | null>(null);

  const _form = useForm<DelegateFormData>({
    defaultValues: {
      delegateId: '',
      endDate: new Date(),
    },
  });

  const [isStorageDialogOpen, setIsStorageDialogOpen] = useState(false);
  const [selectedStorage, setSelectedStorage] = useState(STORAGE_OPTIONS[0]);

  const storageForm = useForm<StorageFormData>({
    defaultValues: {
      storageId: selectedStorage.id,
    },
  });

  const [isUserSeatsDialogOpen, setIsUserSeatsDialogOpen] = useState(false);
  const [selectedUserSeats, setSelectedUserSeats] = useState(USER_SEATS_OPTIONS[0]);
  const [selectedSeatsId, setSelectedSeatsId] = useState('');
  const [selectedStorageId, setSelectedStorageId] = useState('');
  const [selectedBundleId, setSelectedBundleId] = useState('');
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [advanceMonths, setAdvanceMonths] = useState(3);
  const [customMonths, setCustomMonths] = useState(0);

  const userSeatsForm = useForm<UserSeatsFormData>({
    defaultValues: {
      seatsId: '',
    },
  });

  const [isSSMSBundleDialogOpen, setIsSSMSBundleDialogOpen] = useState(false);
  const [selectedSSMSBundle, setSelectedSSMSBundle] = useState(SMS_BUNDLE_OPTIONS[0]);

  const ssmsBundleForm = useForm<SMSBundleFormData>({
    defaultValues: {
      bundleId: selectedSSMSBundle.id,
    },
  });

  const _handleUpdateDelegate = (data: DelegateFormData) => {
    const newDelegate = delegates.find(d => d.id === data.delegateId);
    if (newDelegate) {
      setSelectedDelegate(newDelegate);
      setIsUpdateDialogOpen(false);
      _form.reset();
    }
  };

  const handleUpdateStorage = (data: StorageFormData) => {
    const newStorage = STORAGE_OPTIONS.find(s => s.id === data.storageId);
    if (newStorage) {
      setSelectedStorage(newStorage);
      setIsStorageDialogOpen(false);
      storageForm.reset();
    }
  };

  const handleUpdateUserSeats = (data: UserSeatsFormData) => {
    const newUserSeats = USER_SEATS_OPTIONS.find(s => s.id === data.seatsId);
    if (newUserSeats) {
      setSelectedUserSeats(newUserSeats);
      setIsUserSeatsDialogOpen(false);
      userSeatsForm.reset();
    }
  };

  const handleUpdateSSMSBundle = (data: SMSBundleFormData) => {
    const newBundle = SMS_BUNDLE_OPTIONS.find(b => b.id === data.bundleId);
    if (newBundle) {
      setSelectedSSMSBundle(newBundle);
      setIsSSMSBundleDialogOpen(false);
      ssmsBundleForm.reset();
    }
  };

  // Calculate total HR cost
  const calculateHRTotalCost = () => {
    return Object.values(workspaceItems.hr).reduce((total, item) => {
      return total + (item.enabled ? item.cost : 0);
    }, 0);
  };

  // Calculate total Payroll cost
  const calculatePayrollTotalCost = () => {
    return Object.values(workspaceItems.payroll).reduce((total, item) => {
      return total + (item.enabled ? item.cost : 0);
    }, 0);
  };

  // Calculate total Inventory cost
  const calculateInventoryTotalCost = () => {
    return Object.values(workspaceItems.inventory).reduce((total, item) => {
      return total + (item.enabled ? item.cost : 0);
    }, 0);
  };

  // Cart management functions
  const addToCart = (module: { id: string; name: string; cost: number; icon?: React.ComponentType<{ className?: string }>; description?: string }) => {
    if (!cart.find(item => item.id === module.id)) {
      setCart([...cart, module]);
    }
  };

  const removeFromCart = (moduleId: string) => {
    setCart(cart.filter(item => item.id !== moduleId));
  };

  const isInCart = (moduleId: string) => {
    return cart.some(item => item.id === moduleId);
  };

  const isActiveModule = (moduleId: string) => {
    return activeModules.some(module => module.id === moduleId);
  };

  const cartTotal = cart.reduce((total, item) => total + item.cost, 0);
  const serviceCartTotal = serviceCart.reduce((total, item) => total + item.cost, 0);
  const totalCartItems = cart.length + serviceCart.length;

  const handleContinueShopping = () => {
    setCart([]);
  };

  // Service cart management functions
  const addServiceToCart = (service: { id: string; name: string; description: string; cost: number; type: string; moduleName?: string; effectiveDate: string; message: string; newPlan?: string }) => {
    if (!serviceCart.find(item => item.id === service.id)) {
      setServiceCart([...serviceCart, service]);
    }
  };

  const removeServiceFromCart = (serviceId: string) => {
    setServiceCart(serviceCart.filter(item => item.id !== serviceId));
  };

  const isServiceInCart = (serviceId: string) => {
    return serviceCart.some(service => service.id === serviceId);
  };

  const _handleServiceChange = (serviceId: string, currentCost: number, newCost: number, newOption: { id: string; cost: number; name: string }, currentOption: { id: string; cost: number; name: string }) => {
    const isDowngrade = newCost < currentCost;
    
    if (isDowngrade) {
      // For downgrades, show confirmation dialog
      if (confirm(`Are you sure you want to downgrade from ${currentOption.name} to ${newOption.name}? This may affect your service.`)) {
        // Update the service
        setServiceCart(prev => prev.map(service => 
          service.id === serviceId 
            ? { ...service, cost: newCost, option: newOption }
            : service
        ));
      }
    } else {
      // For upgrades, apply immediately
      setServiceCart(prev => prev.map(service => 
        service.id === serviceId 
          ? { ...service, cost: newCost, option: newOption }
          : service
      ));
    }
  };

  // Module deactivation functions
  const handleDeactivateModule = (module: { id: string; name: string; cost: number }) => {
    setModuleToDeactivate(module);
    setDeactivateConfirmation('');
    setDeactivateDialogOpen(true);
  };

  const confirmDeactivation = () => {
    if (deactivateConfirmation === 'i accept to deactivate' && moduleToDeactivate) {
      // Remove module from active modules
      setActiveModules(prev => prev.filter(m => m.id !== moduleToDeactivate.id));
      
      // Add to service cart as deactivation
      addServiceToCart({
        id: `${moduleToDeactivate.id}-deactivation`,
        name: `Deactivate ${moduleToDeactivate.name}`,
        description: `Module will be deactivated and data retained for 30 days`,
        cost: -moduleToDeactivate.cost, // Negative cost for deactivation
        type: 'deactivation',
        moduleName: moduleToDeactivate.name,
        effectiveDate: nextRenewalDate,
        message: 'Applied at renewal'
      });
      
      setDeactivateDialogOpen(false);
      setModuleToDeactivate(null);
      setDeactivateConfirmation('');
    }
  };

  // Payment method functions
  const _handlePaymentFormChange = (field: string, value: string) => {
    setPaymentForm(prev => ({ ...prev, [field]: value }));
  };

  const _formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const _formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const _handleAddPaymentMethod = () => {
    // Basic validation
    if (paymentForm.paymentMethod === 'card') {
      if (!paymentForm.cardNumber || !paymentForm.cardholderName || !paymentForm.expiryDate || !paymentForm.cvv) {
        alert('Please fill in all required card fields');
        return;
      }
    } else if (paymentForm.paymentMethod === 'mpesa') {
      if (!paymentForm.mpesaPhone) {
        alert('Please enter your M-Pesa phone number');
        return;
      }
    }

    // In a real implementation, you would send this to your payment processor
    console.log('Adding payment method:', paymentForm);
    
    // Close dialog and reset form
    setPaymentMethodDialogOpen(false);
    setPaymentForm({
      paymentMethod: 'card',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: '',
      billingAddress: '',
      city: '',
      postalCode: '',
      country: 'Kenya',
      mpesaPhone: ''
    });
  };

  // Calculate total cost
  const totalCost = calculateHRTotalCost() + calculatePayrollTotalCost() + calculateInventoryTotalCost() + 
                   selectedStorage.cost + selectedUserSeats.cost + selectedSSMSBundle.cost +
                   activeModules.reduce((total, module) => total + module.cost, 0);

  // Navigation function to secure payment page
  const handleProceedToPayment = () => {
    // Prepare cart data for the payment page
    const cartData = {
      items: [
        ...cart.map(item => ({
          id: item.id,
          name: item.name,
          cost: item.cost,
          description: item.description,
          type: 'subscription' as const
        })),
        ...serviceCart.map(item => ({
          id: item.id,
          name: item.name,
          cost: item.cost,
          description: item.description,
          type: 'service' as const
        }))
      ]
    };
    
    // Navigate to secure payment page with cart data
    const cartParam = encodeURIComponent(JSON.stringify(cartData.items));
    router.push(`/workspace/settings/secure-payment?cart=${cartParam}&dev=true`);
  };

  // Navigation function for advance payment to secure payment page
  const handleAdvancePayment = () => {
    const months = advanceMonths === 0 ? customMonths : advanceMonths;
    const totalAmount = totalCost * months;
    
    // Prepare advance payment data for the payment page
    const paymentData = {
      items: [
        {
          id: 'advance-payment',
          name: `Advance Payment - ${months} ${months === 1 ? 'Month' : 'Months'}`,
          cost: totalAmount,
          description: `Advance payment for ${months} ${months === 1 ? 'month' : 'months'} of subscription`,
          type: 'advance' as const,
          months: months
        }
      ]
    };
    
    // Navigate to secure payment page with advance payment data
    const paymentParam = encodeURIComponent(JSON.stringify(paymentData.items));
    router.push(`/workspace/settings/secure-payment?cart=${paymentParam}&dev=true`);
  };

  // Mock usage data
  const usageData = {
    users: { current: 45, limit: parseInt(selectedUserSeats.seats) },
    storage: { current: 750, limit: parseInt(selectedStorage.space.split(' ')[0]) * 1000 },
    modules: { current: 6, limit: 8 },
    sms: { current: 1250, limit: parseInt(selectedSSMSBundle.features.split(' ')[0]) * 1000 },
  };

  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Manage Plan</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your subscription, modules, and billing settings
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Calendar className="mr-2 h-4 w-4" />
              Next Billing: Dec 15, 2024
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cost</CardTitle>
              <div className="flex items-center space-x-2">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                <Badge 
                  variant={autoRenewalEnabled ? "default" : "outline"} 
                  className="text-xs cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setAutoRenewalEnabled(!autoRenewalEnabled)}
                >
                  {autoRenewalEnabled ? "Auto ON" : "Auto OFF"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">KSH {totalCost.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Monthly subscription</p>
              <div className="mt-3">
                <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full" size="sm" variant="outline">
                      Manage Payment
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Pay in Advance</DialogTitle>
                      <DialogDescription>
                        Pay for multiple months in advance to secure your subscription and avoid monthly payments.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-gray-700">Select Payment Period:</h4>
                        <Select value={advanceMonths === 0 ? "custom" : advanceMonths.toString()} onValueChange={(value) => {
                          if (value === "custom") {
                            setAdvanceMonths(0);
                          } else {
                            setAdvanceMonths(parseInt(value));
                          }
                        }}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select payment period" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="3">3 Months</SelectItem>
                            <SelectItem value="6">6 Months</SelectItem>
                            <SelectItem value="12">1 Year</SelectItem>
                            <SelectItem value="custom">Custom</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        {advanceMonths === 0 && (
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Enter Number of Months:</label>
                            <Input
                              type="number"
                              min="1"
                              max="60"
                              placeholder="Enter months (1-60)"
                              value={customMonths}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomMonths(parseInt(e.target.value) || 0)}
                              className="w-full"
                            />
                          </div>
                        )}
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                          <div className="text-xs text-green-800">
                            <p className="font-medium">Payment Summary</p>
                            <p>{(advanceMonths === 0 ? customMonths : advanceMonths)} {(advanceMonths === 0 ? customMonths : advanceMonths) === 1 ? 'month' : 'months'} × KSH {totalCost.toLocaleString()} = KSH {(totalCost * (advanceMonths === 0 ? customMonths : advanceMonths)).toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-gray-700">Active Modules & Services:</h4>
                        <div className="space-y-2">
                          {activeModules.map((module) => (
                            <div key={module.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-2">
                                {module.icon && <module.icon className="h-4 w-4 text-muted-foreground" />}
                                <div>
                                  <div className="font-medium text-sm">{module.name}</div>
                                  <div className="text-xs text-muted-foreground">KSH {module.cost.toLocaleString()}/month</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-semibold text-green-600">
                                  KSH {(module.cost * (advanceMonths === 0 ? customMonths : advanceMonths)).toLocaleString()}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  for {(advanceMonths === 0 ? customMonths : advanceMonths)} {(advanceMonths === 0 ? customMonths : advanceMonths) === 1 ? 'month' : 'months'}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-3">
                          <Button className="w-full" size="sm" variant="outline">
                            <Plus className="h-4 w-4 mr-2" />
                            Add Service or Module
                          </Button>
                        </div>
                      </div>
                      
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-start space-x-2">
                          <CreditCard className="h-4 w-4 text-blue-600 mt-0.5" />
                          <div className="text-xs text-blue-800">
                            <p className="font-medium">Current Plan</p>
                            <p>Monthly subscription: KSH {totalCost.toLocaleString()}</p>
                            <p>Next billing: {nextRenewalDate}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end space-x-2">
                        <Button type="button" variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button 
                          type="button" 
                          onClick={() => {
                            handleAdvancePayment();
                            setIsPaymentDialogOpen(false);
                            setAdvanceMonths(3); // Reset to default
                            setCustomMonths(0);
                          }}
                        >
                          Pay KSH {(totalCost * (advanceMonths === 0 ? customMonths : advanceMonths)).toLocaleString()}
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usageData.users.current}</div>
              <p className="text-xs text-muted-foreground">
                of {usageData.users.limit} seats
              </p>
              <Progress 
                value={(usageData.users.current / usageData.users.limit) * 100} 
                className="mt-2 h-2" 
              />
              <div className="mt-3">
                <Dialog open={isUserSeatsDialogOpen} onOpenChange={setIsUserSeatsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full" size="sm" variant="outline">
                      Manage User Seats
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Manage User Seats</DialogTitle>
                      <DialogDescription>
                        Select a user seats plan to update your current allocation. Changes will be applied at the next billing cycle.
                      </DialogDescription>
                    </DialogHeader>
                    <Form {...userSeatsForm}>
                      <form onSubmit={userSeatsForm.handleSubmit(handleUpdateUserSeats)} className="space-y-4">
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-gray-700">Available Plans:</h4>
                          <div className="grid gap-2">
                            {USER_SEATS_OPTIONS.map((option) => {
                              const isStarterKit = option.id === "1";
                              return (
                                <div 
                                  key={option.id} 
                                  className={`flex items-center justify-between p-3 border rounded-lg transition-colors ${
                                    isStarterKit 
                                      ? 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-75'
                                      : selectedSeatsId === option.id 
                                        ? 'border-green-500 bg-green-50 cursor-pointer' 
                                        : 'hover:bg-gray-50 cursor-pointer'
                                  }`}
                                  onClick={() => !isStarterKit && setSelectedSeatsId(option.id)}
                                >
                                  <div className="flex flex-col">
                                    <span className="font-medium text-sm flex items-center">
                                      {option.name}
                                      {isStarterKit && (
                                        <span className="ml-2 text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">
                                          Current Plan
                                        </span>
                                      )}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                      {option.seats} user seats
                                      {isStarterKit && (
                                        <span className="ml-2 text-green-600 font-medium">
                                          (Your current plan)
                                        </span>
                                      )}
                                    </span>
                                  </div>
                                  <div className="text-right">
                                    <span className="text-sm font-semibold text-green-600">
                                      {option.cost === 0 ? 'Included' : `KSH ${option.cost.toLocaleString()}`}
                                    </span>
                                    <div className="text-xs text-muted-foreground">
                                      {option.cost === 0 ? 'Free' : 'per month'}
                                    </div>
                                  </div>
                                  {selectedSeatsId === option.id && !isStarterKit && (
                                    <div className="ml-2">
                                      <CheckCircle className="h-5 w-5 text-green-600" />
                                    </div>
                                  )}
                                  {isStarterKit && (
                                    <div className="ml-2">
                                      <Info className="h-4 w-4 text-gray-400" />
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        
                        {selectedSeatsId && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                            <div className="flex items-start space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                              <div className="text-xs text-green-800">
                                <p className="font-medium">Selected Plan</p>
                                <p>
                                  {USER_SEATS_OPTIONS.find(opt => opt.id === selectedSeatsId)?.name} - 
                                  KSH {USER_SEATS_OPTIONS.find(opt => opt.id === selectedSeatsId)?.cost === 0 
                                    ? 'Included' 
                                    : USER_SEATS_OPTIONS.find(opt => opt.id === selectedSeatsId)?.cost.toLocaleString()
                                  }
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-start space-x-2">
                            <Users className="h-4 w-4 text-green-600 mt-0.5" />
                            <div className="text-xs text-green-800">
                              <p className="font-medium">Current Usage</p>
                              <p>{usageData.users.current} of {usageData.users.limit} seats in use</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsUserSeatsDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button 
                            type="button" 
                            disabled={!selectedSeatsId}
                            onClick={() => {
                              const selectedOption = USER_SEATS_OPTIONS.find(opt => opt.id === selectedSeatsId);
                              if (selectedOption && selectedOption.id !== selectedUserSeats.id) {
                                addServiceToCart({
                                  id: 'user-seats-change',
                                  name: `Update User Seats to ${selectedOption.name}`,
                                  description: `Change from ${selectedUserSeats.name} to ${selectedOption.name}`,
                                  cost: selectedOption.cost - selectedUserSeats.cost,
                                  type: 'upgrade',
                                  moduleName: 'User Seats',
                                  effectiveDate: nextRenewalDate,
                                  message: 'Applied at next billing cycle',
                                  newPlan: selectedOption.name
                                });
                                setIsUserSeatsDialogOpen(false);
                                setSelectedSeatsId(''); // Reset selection
                              }
                            }}
                          >
                            Add to Cart
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
                {isServiceInCart('user-seats-change') && (
                  <Button 
                    className="w-full mt-2" 
                    size="sm"
                    variant="outline"
                    onClick={() => removeServiceFromCart('user-seats-change')}
                  >
                    Remove from Cart
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
              <HardDrive className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usageData.storage.current} GB</div>
              <p className="text-xs text-muted-foreground">
                of {usageData.storage.limit} GB
              </p>
              <Progress 
                value={(usageData.storage.current / usageData.storage.limit) * 100} 
                className="mt-2 h-2" 
              />
              <div className="mt-3">
                <Dialog open={isStorageDialogOpen} onOpenChange={setIsStorageDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full" size="sm" variant="outline">
                      Manage Storage
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Manage Storage</DialogTitle>
                      <DialogDescription>
                        Select a storage plan to upgrade or downgrade your current storage allocation.
                      </DialogDescription>
                    </DialogHeader>
                    <Form {...storageForm}>
                      <form onSubmit={storageForm.handleSubmit(handleUpdateStorage)} className="space-y-4">
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-gray-700">Available Storage Plans:</h4>
                          <div className="grid gap-2">
                            {STORAGE_OPTIONS.map((option) => {
                              const isStarterKit = option.id === "1";
                              return (
                                <div 
                                  key={option.id} 
                                  className={`flex items-center justify-between p-3 border rounded-lg transition-colors ${
                                    isStarterKit 
                                      ? 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-75'
                                      : selectedStorageId === option.id 
                                        ? 'border-green-500 bg-green-50 cursor-pointer' 
                                        : 'hover:bg-gray-50 cursor-pointer'
                                  }`}
                                  onClick={() => !isStarterKit && setSelectedStorageId(option.id)}
                                >
                                  <div className="flex flex-col">
                                    <span className="font-medium text-sm flex items-center">
                                      {option.name}
                                      {isStarterKit && (
                                        <span className="ml-2 text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">
                                          Current Plan
                                        </span>
                                      )}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                      {option.space} storage
                                      {isStarterKit && (
                                        <span className="ml-2 text-green-600 font-medium">
                                          (Your current plan)
                                        </span>
                                      )}
                                    </span>
                                  </div>
                                  <div className="text-right">
                                    <span className="text-sm font-semibold text-green-600">
                                      {option.cost === 0 ? 'Included' : `KSH ${option.cost.toLocaleString()}`}
                                    </span>
                                    <div className="text-xs text-muted-foreground">
                                      {option.cost === 0 ? 'Free' : 'per month'}
                                    </div>
                                  </div>
                                  {selectedStorageId === option.id && !isStarterKit && (
                                    <div className="ml-2">
                                      <CheckCircle className="h-5 w-5 text-green-600" />
                                    </div>
                                  )}
                                  {isStarterKit && (
                                    <div className="ml-2">
                                      <Info className="h-4 w-4 text-gray-400" />
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        
                        {selectedStorageId && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                            <div className="flex items-start space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                              <div className="text-xs text-green-800">
                                <p className="font-medium">Selected Plan</p>
                                <p>
                                  {STORAGE_OPTIONS.find(opt => opt.id === selectedStorageId)?.name} - 
                                  KSH {STORAGE_OPTIONS.find(opt => opt.id === selectedStorageId)?.cost === 0 
                                    ? 'Included' 
                                    : STORAGE_OPTIONS.find(opt => opt.id === selectedStorageId)?.cost.toLocaleString()
                                  }
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-start space-x-2">
                            <HardDrive className="h-4 w-4 text-green-600 mt-0.5" />
                            <div className="text-xs text-green-800">
                              <p className="font-medium">Current Usage</p>
                              <p>{usageData.storage.current} of {usageData.storage.limit} GB used</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsStorageDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button 
                            type="button" 
                            disabled={!selectedStorageId}
                            onClick={() => {
                              const selectedOption = STORAGE_OPTIONS.find(opt => opt.id === selectedStorageId);
                              if (selectedOption && selectedOption.id !== selectedStorage.id) {
                                addServiceToCart({
                                  id: 'storage-change',
                                  name: `Update Storage to ${selectedOption.name}`,
                                  description: `Change from ${selectedStorage.name} to ${selectedOption.name}`,
                                  cost: selectedOption.cost - selectedStorage.cost,
                                  type: 'upgrade',
                                  moduleName: 'Storage',
                                  effectiveDate: nextRenewalDate,
                                  message: 'Applied at next billing cycle',
                                  newPlan: selectedOption.name
                                });
                                setIsStorageDialogOpen(false);
                                setSelectedStorageId(''); // Reset selection
                              }
                            }}
                          >
                            Add to Cart
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
                {isServiceInCart('storage-change') && (
                  <Button 
                    className="w-full mt-2" 
                    size="sm"
                    variant="outline"
                    onClick={() => removeServiceFromCart('storage-change')}
                  >
                    Remove from Cart
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">SMS Bundle</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usageData.sms.current}</div>
              <p className="text-xs text-muted-foreground">
                of {usageData.sms.limit} SMS
              </p>
              <Progress 
                value={(usageData.sms.current / usageData.sms.limit) * 100} 
                className="mt-2 h-2" 
              />
              <div className="mt-3">
                <Dialog open={isSSMSBundleDialogOpen} onOpenChange={setIsSSMSBundleDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full" size="sm" variant="outline">
                      Manage Bundle
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Manage SMS Bundle</DialogTitle>
                      <DialogDescription>
                        Select an SMS bundle to add to your current plan.
                      </DialogDescription>
                    </DialogHeader>
                    <Form {...ssmsBundleForm}>
                      <form onSubmit={ssmsBundleForm.handleSubmit(handleUpdateSSMSBundle)} className="space-y-4">
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-gray-700">Available SMS Bundles:</h4>
                          <div className="grid gap-2">
                            {SMS_BUNDLE_OPTIONS.map((option) => (
                              <div 
                                key={option.id} 
                                className={`flex items-center justify-between p-3 border rounded-lg transition-colors ${
                                  selectedBundleId === option.id 
                                    ? 'border-green-500 bg-green-50 cursor-pointer' 
                                    : 'hover:bg-gray-50 cursor-pointer'
                                }`}
                                onClick={() => setSelectedBundleId(option.id)}
                              >
                                <div className="flex flex-col">
                                  <span className="font-medium text-sm">{option.name}</span>
                                  <span className="text-xs text-muted-foreground">{option.features}</span>
                                </div>
                                <div className="text-right">
                                  <span className="text-sm font-semibold text-green-600">
                                    KSH {option.cost.toLocaleString()}
                                  </span>
                                  <div className="text-xs text-muted-foreground">
                                    per bundle
                                  </div>
                                </div>
                                {selectedBundleId === option.id && (
                                  <div className="ml-2">
                                    <CheckCircle className="h-5 w-5 text-green-600" />
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {selectedBundleId && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                            <div className="flex items-start space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                              <div className="text-xs text-green-800">
                                <p className="font-medium">Selected Bundle</p>
                                <p>
                                  {SMS_BUNDLE_OPTIONS.find(opt => opt.id === selectedBundleId)?.name} - 
                                  KSH {SMS_BUNDLE_OPTIONS.find(opt => opt.id === selectedBundleId)?.cost.toLocaleString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-start space-x-2">
                            <MessageSquare className="h-4 w-4 text-green-600 mt-0.5" />
                            <div className="text-xs text-green-800">
                              <p className="font-medium">Current Usage</p>
                              <p>{usageData.sms.current} of {usageData.sms.limit} SMS used</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsSSMSBundleDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button 
                            type="button" 
                            disabled={!selectedBundleId}
                            onClick={() => {
                              const selectedOption = SMS_BUNDLE_OPTIONS.find(opt => opt.id === selectedBundleId);
                              if (selectedOption) {
                                addServiceToCart({
                                  id: 'sms-bundle-change',
                                  name: `Add ${selectedOption.name}`,
                                  description: `Add ${selectedOption.features} to your SMS bundle`,
                                  cost: selectedOption.cost,
                                  type: 'upgrade',
                                  moduleName: 'SMS Bundle',
                                  effectiveDate: nextRenewalDate,
                                  message: 'Applied immediately',
                                  newPlan: selectedOption.name
                                });
                                setIsSSMSBundleDialogOpen(false);
                                setSelectedBundleId(''); // Reset selection
                              }
                            }}
                          >
                            Add to Cart
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
                {isServiceInCart('sms-bundle-change') && (
                  <Button 
                    className="w-full mt-2" 
                    size="sm"
                    variant="outline"
                    onClick={() => removeServiceFromCart('sms-bundle-change')}
                  >
                    Remove from Cart
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="modules">Modules</TabsTrigger>
            <TabsTrigger value="cart">Cart ({totalCartItems})</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Active Modules */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Active Modules</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeModules.map((module) => {
                  const IconComponent = module.icon;
                  // Get the full module data from the modules array
                  const _fullModuleData = [
                    {
                      id: 'property-management-pro',
                      name: 'Property Management PRO',
                      icon: Building,
                      cost: 8300,
                      description: 'Comprehensive property management solution with advanced features for tenant management, worker scheduling, and shift management. Includes all core property management features plus enhanced capabilities for larger properties.',
                      features: ['Property Management CORE', 'Tenant Management', 'Worker Management', 'Shift Scheduling', 'Advanced Reporting', 'Priority Support']
                    },
                    {
                      id: 'visitor-management',
                      name: 'Visitor Management',
                      icon: Users,
                      cost: 2500,
                      description: 'Visitor registration, pass management, and visitor settings',
                      features: ['Visitor Registration', 'Pass Management', 'Visitor Settings']
                    },
                    {
                      id: 'worker-management',
                      name: 'Worker Management',
                      icon: Users,
                      cost: 2800,
                      description: 'Worker registration, schedule management, and shift management',
                      features: ['Worker Registration', 'Schedule Management', 'Shift Management']
                    },
                    {
                      id: 'patrol-management',
                      name: 'Patrol Management',
                      icon: Shield,
                      cost: 2200,
                      description: 'Patrol tracking, complete rounds, and patrol reports',
                      features: ['Patrol Tracking', 'Complete Rounds', 'Patrol Reports']
                    },
                    {
                      id: 'studio',
                      name: 'Studio',
                      icon: Layout,
                      cost: 4000,
                      description: 'Design reports, create forms, and design dashboards',
                      features: ['Design Reports', 'Create Forms', 'Design Dashboards']
                    }
                  ].find(m => m.id === module.id) || {
                    ...module,
                    description: 'Module description not available',
                    features: []
                  };

                  return (
                    <Card key={module.id}>
                      <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                          {IconComponent && <IconComponent className="h-5 w-5" />}
                            <span>{module.name}</span>
                          </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-start">
                          <Badge variant="default">
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Active
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Next Due Payment</span>
                            <span className="text-muted-foreground">{module.activatedDate}</span>
                          </div>
                        </div>
                        <div className="pt-4 border-t">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium">Monthly Cost</span>
                            <span className="font-bold">KSH {module.cost.toLocaleString()}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </TabsContent>

          {/* Modules Tab */}
          <TabsContent value="modules" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Property Management PRO */}
              <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                    <Building className="h-5 w-5" />
                    <span>Property Management PRO</span>
                        </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isActiveModule('property-management-pro') ? (
                    <div className="flex justify-start">
                           <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                             <CheckCircle className="mr-1 h-3 w-3" />
                             Active
                           </Badge>
                    </div>
                  ) : isInCart('property-management-pro') ? (
                    <div className="flex justify-start">
                          <Badge variant="default">
                            In Cart
                          </Badge>
                    </div>
                        ) : null}
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Comprehensive property management solution with advanced features for tenant management, 
                      worker scheduling, and shift management. Includes all core property management features 
                      plus enhanced capabilities for larger properties.
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Property Management CORE
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Tenant Management
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Worker Management
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Shift Scheduling
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Advanced Reporting
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Priority Support
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between text-sm mb-3">
                      <span className="font-medium">Monthly Cost</span>
                      <span className="font-bold">KSH 8,300.00</span>
                    </div>
                    {isActiveModule('property-management-pro') ? (
                      <div className="space-y-2">
                        <Button className="w-full" variant="outline" disabled>
                          Already Active
                        </Button>
                        <Button 
                          className="w-full" 
                          variant="destructive"
                          onClick={() => handleDeactivateModule({
                            id: 'property-management-pro',
                            name: 'Property Management PRO',
                            cost: 8300
                          })}
                        >
                          Deactivate Module
                        </Button>
                      </div>
                    ) : isInCart('property-management-pro') ? (
                      <Button 
                        className="w-full" 
                        variant="outline"
                        onClick={() => removeFromCart('property-management-pro')}
                      >
                        Remove from Cart
                      </Button>
                    ) : (
                      <Button 
                        className="w-full" 
                        onClick={() => addToCart({
                          id: 'property-management-pro',
                          name: 'Property Management PRO',
                          cost: 8300,
                          description: 'Includes tenants, workers, shifts'
                        })}
                      >
                        Add to Cart
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Visitors Management System (VMS) */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5" />
                    <span>Visitors Management System (VMS)</span>
                  </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                                    {isActiveModule('visitors-management-system') ? (
                    <div className="flex justify-start">
                      <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Active
                      </Badge>
                    </div>
                  ) : isInCart('visitors-management-system') ? (
                    <div className="flex justify-start">
                      <Badge variant="default">
                        In Cart
                      </Badge>
                    </div>
                  ) : null}
                      <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Complete visitor management solution with digital passes, visitor registration, 
                      and access control. Automatically includes Property Management CORE for seamless 
                      integration with your property data.
                    </p>
                        <div className="space-y-1">
                      <div className="flex items-center text-sm">
                              <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Property Management CORE
                            </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Visitor Registration
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Digital Pass Management
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Access Control Integration
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Visitor Tracking
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        SMS Notifications
                      </div>
                        </div>
                      </div>
                      <div className="pt-4 border-t">
                        <div className="flex items-center justify-between text-sm mb-3">
                          <span className="font-medium">Monthly Cost</span>
                      <span className="font-bold">KSH 6,500.00</span>
                        </div>
                    {isActiveModule('visitors-management-system') ? (
                          <div className="space-y-2">
                            <Button className="w-full" variant="outline" disabled>
                              Already Active
                            </Button>
                            <Button 
                              className="w-full" 
                              variant="destructive"
                          onClick={() => handleDeactivateModule({
                            id: 'visitors-management-system',
                            name: 'Visitors Management System (VMS)',
                            cost: 6500
                          })}
                            >
                              Deactivate Module
                            </Button>
                          </div>
                    ) : isInCart('visitors-management-system') ? (
                          <Button 
                            className="w-full" 
                            variant="outline"
                        onClick={() => removeFromCart('visitors-management-system')}
                          >
                            Remove from Cart
                          </Button>
                        ) : (
                          <Button 
                            className="w-full" 
                        onClick={() => addToCart({
                          id: 'visitors-management-system',
                          name: 'Visitors Management System (VMS)',
                          cost: 6500,
                          description: 'Includes Property Management CORE'
                        })}
                          >
                            Add to Cart
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>

              {/* Patrol & Critical Control Points (PATROL) */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Patrol & Critical Control Points (PATROL)</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isActiveModule('patrol-critical-control') ? (
                    <div className="flex justify-start">
                      <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Active
                      </Badge>
                    </div>
                  ) : isInCart('patrol-critical-control') ? (
                    <div className="flex justify-start">
                      <Badge variant="default">
                        In Cart
                      </Badge>
                    </div>
                  ) : null}
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Advanced security and patrol management system with critical control point monitoring, 
                      complete rounds tracking, and comprehensive patrol reports. Includes Property Management 
                      CORE for property integration.
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Property Management CORE
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Patrol Tracking
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Critical Control Points
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Complete Rounds
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Patrol Reports
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        Incident Management
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between text-sm mb-3">
                      <span className="font-medium">Monthly Cost</span>
                      <span className="font-bold">KSH 4,200.00</span>
                    </div>
                    {isActiveModule('patrol-critical-control') ? (
                      <div className="space-y-2">
                        <Button className="w-full" variant="outline" disabled>
                          Already Active
                        </Button>
                        <Button 
                          className="w-full" 
                          variant="destructive"
                          onClick={() => handleDeactivateModule({
                            id: 'patrol-critical-control',
                            name: 'Patrol & Critical Control Points (PATROL)',
                            cost: 4200
                          })}
                        >
                          Deactivate Module
                        </Button>
                      </div>
                    ) : isInCart('patrol-critical-control') ? (
                      <Button 
                        className="w-full" 
                        variant="outline"
                        onClick={() => removeFromCart('patrol-critical-control')}
                      >
                        Remove from Cart
                      </Button>
                    ) : (
                      <Button 
                        className="w-full" 
                        onClick={() => addToCart({
                          id: 'patrol-critical-control',
                          name: 'Patrol & Critical Control Points (PATROL)',
                          cost: 4200,
                          description: 'Includes Property Management CORE'
                        })}
                      >
                        Add to Cart
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Cart Tab */}
          <TabsContent value="cart" className="space-y-6">
            {totalCartItems === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground mb-4">
                  Add modules from the Modules tab or change services to get started
                </p>
                <div className="flex gap-2 justify-center">
                  <Button onClick={() => setActiveTab("modules")}>
                    Browse Modules
                  </Button>
                  <Button variant="outline" onClick={() => setActiveTab("services")}>
                    Browse Services
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Shopping Cart</h3>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setCart([]);
                      setServiceCart([]);
                    }}
                    disabled={totalCartItems === 0}
                  >
                    Clear Cart
                  </Button>
                </div>
                
                {/* Order Summary Only */}
                <div className="max-w-2xl mx-auto">

                  <Card>
                    <CardHeader>
                      <CardTitle>Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {cart.map((item) => (
                          <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                {item.icon && <item.icon className="h-4 w-4 text-gray-600" />}
                                <span className="font-medium text-sm">{item.name}</span>
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                Monthly subscription
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-sm">KSH {item.cost.toLocaleString()}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFromCart(item.id)}
                                className="h-6 w-6 p-0"
                              >
                                <XCircle className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                        {serviceCart.map((item) => (
                          <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <Settings className="h-4 w-4 text-gray-600" />
                                <span className="font-medium text-sm">{item.name}</span>
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {item.effectiveDate}
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-sm">
                                {item.cost === 0 ? 'Free' : `KSH ${item.cost.toLocaleString()}`}
                              </span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeServiceFromCart(item.id)}
                                className="h-6 w-6 p-0"
                              >
                                <XCircle className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="border-t pt-4">
                        <div className="flex items-center justify-between font-semibold">
                          <span>Total Monthly Change</span>
                          <span>KSH {(cartTotal + serviceCartTotal).toLocaleString()}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Billed monthly</span>
                          <span>Next billing: Dec 15, 2024</span>
                        </div>
                      </div>
                      <Button className="w-full" size="lg" onClick={handleProceedToPayment}>
                        <CreditCard className="mr-2 h-4 w-4" />
                        Proceed to Payment
                      </Button>
                      <Button className="w-full" variant="outline" onClick={handleContinueShopping}>
                        Continue Shopping
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </TabsContent>




        </Tabs>

        {/* Module Deactivation Confirmation Dialog */}
        <Dialog open={deactivateDialogOpen} onOpenChange={setDeactivateDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <span>Deactivate Module</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm">
                  You are about to deactivate <strong>{moduleToDeactivate?.name}</strong>. 
                  This action will:
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Remove access to all module features</li>
                  <li>• Stop billing for this module at next renewal</li>
                  <li>• Retain your data for 30 days</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-yellow-800">Data Retention Warning</p>
                    <p className="text-yellow-700 mt-1">
                      Your data will be retained for 30 days. If you don't reactivate the module within this period, 
                      all data will be permanently erased. We recommend backing up any important information.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Type "i accept to deactivate" to confirm:
                </label>
                <input
                  type="text"
                  value={deactivateConfirmation}
                  onChange={(e) => setDeactivateConfirmation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  placeholder="i accept to deactivate"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setDeactivateDialogOpen(false);
                    setModuleToDeactivate(null);
                    setDeactivateConfirmation('');
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  variant="destructive"
                  onClick={confirmDeactivation}
                  disabled={deactivateConfirmation !== 'i accept to deactivate'}
                >
                  Deactivate Module
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
} 