"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/auth-context-unified';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  CreditCard,
  Shield,
  Lock,
  CheckCircle,
  ArrowLeft,
  Smartphone,
  Eye,
  EyeOff,
  Loader2,
  X
} from 'lucide-react';
import { PaymentMethod } from '@/types/subscription';

interface CartItem {
  id: string;
  name: string;
  cost: number;
  description?: string;
  type: 'subscription' | 'addon' | 'service';
}

interface PaymentFormData {
  paymentMethod: 'saved_card' | 'new_card' | 'mobile_money';
  selectedCardId?: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
  mobileNumber: string;
  saveCard: boolean;
}

export default function SecurePaymentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user: _user } = useAuth();
  
  // State management
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [savedPaymentMethods, setSavedPaymentMethods] = useState<PaymentMethod[]>([]);
  const [_selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null);
  const [paymentForm, setPaymentForm] = useState<PaymentFormData>({
    paymentMethod: 'saved_card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    mobileNumber: '',
    saveCard: false
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCvv, setShowCvv] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Mock payment service (replace with actual service)
  // const _paymentService = new PaymentProcessingService({} as Record<string, unknown>);

  // Load cart items from URL params or localStorage
  useEffect(() => {
    const cartData = searchParams.get('cart');
    if (cartData) {
      try {
        const parsedCart = JSON.parse(decodeURIComponent(cartData));
        setCartItems(parsedCart);
      } catch (error) {
        console.error('Error parsing cart data:', error);
        // Fallback to mock data
        setCartItems([
          {
            id: 'property-management-pro',
            name: 'Property Management PRO',
            cost: 8300,
            description: 'Advanced property management features',
            type: 'subscription'
          }
        ]);
      }
    }

    // Load saved payment methods
    loadSavedPaymentMethods();
  }, [searchParams]);

  const loadSavedPaymentMethods = async () => {
    try {
      // Mock saved payment methods (replace with actual API call)
      const mockMethods: PaymentMethod[] = [
        {
          id: '1',
          organizationId: 'org-1',
          type: 'credit_card',
          isDefault: true,
          isActive: true,
          cardType: 'Visa',
          lastFourDigits: '1234',
          expiryDate: '12/25',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: '2',
          organizationId: 'org-1',
          type: 'mobile_money',
          isDefault: false,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];
      setSavedPaymentMethods(mockMethods);
      
      // Set default payment method
      const defaultMethod = mockMethods.find(method => method.isDefault);
      if (defaultMethod) {
        setSelectedPaymentMethod(defaultMethod);
        setPaymentForm(prev => ({ ...prev, selectedCardId: defaultMethod.id }));
      }
    } catch (_error) {
      console.error('Error loading payment methods:', _error);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.cost, 0);
  };

  const handlePaymentMethodChange = (method: 'saved_card' | 'new_card' | 'mobile_money') => {
    setPaymentForm(prev => ({ ...prev, paymentMethod: method }));
    setErrorMessage('');
  };

  const handleCardSelection = (cardId: string) => {
    const selectedCard = savedPaymentMethods.find(method => method.id === cardId);
    setSelectedPaymentMethod(selectedCard || null);
    setPaymentForm(prev => ({ ...prev, selectedCardId: cardId }));
  };

  const validateForm = (): boolean => {
    if (paymentForm.paymentMethod === 'saved_card') {
      if (!paymentForm.selectedCardId) {
        setErrorMessage('Please select a payment method');
        return false;
      }
    } else if (paymentForm.paymentMethod === 'new_card') {
      if (!paymentForm.cardNumber || !paymentForm.expiryDate || !paymentForm.cvv || !paymentForm.cardholderName) {
        setErrorMessage('Please fill in all card details');
        return false;
      }
    } else if (paymentForm.paymentMethod === 'mobile_money') {
      if (!paymentForm.mobileNumber) {
        setErrorMessage('Please enter your mobile number');
        return false;
      }
    }
    return true;
  };

  const processPayment = async () => {
    if (!validateForm()) return;

    setIsProcessing(true);
    setPaymentStatus('processing');
    setErrorMessage('');

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock successful payment
      setPaymentStatus('success');
      setSuccessMessage('Payment processed successfully! Your subscription has been updated.');
      
      // Clear cart and redirect after success
      setTimeout(() => {
        router.push('/workspace/settings/manage-plan?dev=true');
      }, 3000);

    } catch {
      setPaymentStatus('failed');
      setErrorMessage('Payment failed. Please try again or contact support.');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatCardNumber = (value: string) => {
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

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto max-w-4xl px-4">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Plan Management
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-full">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Secure Payment</h1>
              <p className="text-muted-foreground">Complete your purchase securely</p>
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          {/* Security Notice */}
          <Alert className="border-green-200 bg-green-50">
            <Lock className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Your payment information is encrypted and secure. We use industry-standard SSL encryption to protect your data.
            </AlertDescription>
          </Alert>

          {/* Payment Method Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Payment Method</span>
              </CardTitle>
              <CardDescription>
                Choose how you'd like to pay for your subscription
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup
                value={paymentForm.paymentMethod}
                onValueChange={(value: 'saved_card' | 'new_card' | 'mobile_money') => handlePaymentMethodChange(value)}
              >
                {/* Saved Payment Methods */}
                {savedPaymentMethods.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="saved_card" id="saved_card" />
                      <Label htmlFor="saved_card" className="font-medium">Use Saved Payment Method</Label>
                    </div>
                    
                    {paymentForm.paymentMethod === 'saved_card' && (
                      <div className="ml-6 space-y-3">
                        {savedPaymentMethods.map((method) => (
                          <div
                            key={method.id}
                            className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                              paymentForm.selectedCardId === method.id
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => handleCardSelection(method.id)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                {method.type === 'credit_card' ? (
                                  <CreditCard className="h-5 w-5 text-gray-600" />
                                ) : (
                                  <Smartphone className="h-5 w-5 text-gray-600" />
                                )}
                                <div>
                                  <div className="font-medium">
                                    {method.type === 'credit_card' 
                                      ? `${method.cardType} •••• ${method.lastFourDigits}`
                                      : 'Mobile Money'
                                    }
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    {method.type === 'credit_card' 
                                      ? `Expires ${method.expiryDate}`
                                      : 'Safaricom M-Pesa'
                                    }
                                  </div>
                                </div>
                              </div>
                              {method.isDefault && (
                                <Badge variant="secondary">Default</Badge>
                              )}
                              {paymentForm.selectedCardId === method.id && (
                                <CheckCircle className="h-5 w-5 text-blue-600" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* New Card Option */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="new_card" id="new_card" />
                    <Label htmlFor="new_card" className="font-medium">Add New Card</Label>
                  </div>
                  
                  {paymentForm.paymentMethod === 'new_card' && (
                    <div className="ml-6 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input
                            id="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            value={paymentForm.cardNumber}
                            onChange={(e) => setPaymentForm(prev => ({
                              ...prev,
                              cardNumber: formatCardNumber(e.target.value)
                            }))}
                            maxLength={19}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cardholderName">Cardholder Name</Label>
                          <Input
                            id="cardholderName"
                            placeholder="John Doe"
                            value={paymentForm.cardholderName}
                            onChange={(e) => setPaymentForm(prev => ({
                              ...prev,
                              cardholderName: e.target.value
                            }))}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiryDate">Expiry Date</Label>
                          <Input
                            id="expiryDate"
                            placeholder="MM/YY"
                            value={paymentForm.expiryDate}
                            onChange={(e) => setPaymentForm(prev => ({
                              ...prev,
                              expiryDate: formatExpiryDate(e.target.value)
                            }))}
                            maxLength={5}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvv">CVV</Label>
                          <div className="relative">
                            <Input
                              id="cvv"
                              type={showCvv ? "text" : "password"}
                              placeholder="123"
                              value={paymentForm.cvv}
                              onChange={(e) => setPaymentForm(prev => ({
                                ...prev,
                                cvv: e.target.value.replace(/\D/g, '').slice(0, 4)
                              }))}
                              maxLength={4}
                            />
                            <button
                              type="button"
                              onClick={() => setShowCvv(!showCvv)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2"
                            >
                              {showCvv ? (
                                <EyeOff className="h-4 w-4 text-gray-400" />
                              ) : (
                                <Eye className="h-4 w-4 text-gray-400" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="saveCard"
                          checked={paymentForm.saveCard}
                          onChange={(e) => setPaymentForm(prev => ({
                            ...prev,
                            saveCard: e.target.checked
                          }))}
                          className="rounded"
                        />
                        <Label htmlFor="saveCard" className="text-sm">
                          Save this card for future payments
                        </Label>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Money Option */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="mobile_money" id="mobile_money" />
                    <Label htmlFor="mobile_money" className="font-medium">Mobile Money (M-Pesa)</Label>
                  </div>
                  
                  {paymentForm.paymentMethod === 'mobile_money' && (
                    <div className="ml-6 space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="mobileNumber">Mobile Number</Label>
                        <Input
                          id="mobileNumber"
                          placeholder="254700000000"
                          value={paymentForm.mobileNumber}
                          onChange={(e) => setPaymentForm(prev => ({
                            ...prev,
                            mobileNumber: e.target.value.replace(/\D/g, '')
                          }))}
                        />
                        <p className="text-xs text-muted-foreground">
                          Enter your Safaricom M-Pesa number (format: 254700000000)
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Cart Items */}
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="font-medium">{item.name}</div>
                      {item.description && (
                        <div className="text-sm text-muted-foreground">{item.description}</div>
                      )}
                    </div>
                    <div className="font-medium">KSH {item.cost.toLocaleString()}</div>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>KSH {calculateTotal().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax (16% VAT)</span>
                  <span>KSH {(calculateTotal() * 0.16).toLocaleString()}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>KSH {(calculateTotal() * 1.16).toLocaleString()}</span>
                </div>
              </div>

              {/* Security Badges */}
              <div className="pt-4 space-y-2">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>SSL Encrypted</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Lock className="h-4 w-4" />
                  <span>PCI DSS Compliant</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Error Message */}
          {errorMessage && (
            <Alert variant="destructive">
              <X className="h-4 w-4" />
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

          {/* Success Message */}
          {successMessage && (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">{successMessage}</AlertDescription>
            </Alert>
          )}

          {/* Process Payment Button */}
          <Button
            onClick={processPayment}
            disabled={isProcessing || paymentStatus === 'success'}
            className="w-full h-12 text-lg"
            size="lg"
          >
            {isProcessing ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processing Payment...
              </>
            ) : paymentStatus === 'success' ? (
              <>
                <CheckCircle className="mr-2 h-5 w-5" />
                Payment Successful!
              </>
            ) : (
              <>
                <Lock className="mr-2 h-5 w-5" />
                Pay Securely - KSH {calculateTotal().toLocaleString()}
              </>
            )}
          </Button>

          {/* Need Help */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">Need help with your payment?</p>
                <Button variant="outline" size="sm" className="w-full">
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
