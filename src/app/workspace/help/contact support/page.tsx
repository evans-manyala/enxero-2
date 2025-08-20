"use client";

import { useState } from "react";
import { useRouter } from 'next/navigation';
import { Suspense } from 'react';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import {
  MessageCircle,
  Phone,
  Mail,
  Clock,
  MapPin,
  Send,
  HelpCircle,
  FileText,
  Users,
  Globe,
  Building2,
  Shield,
  CheckCircle,
  AlertCircle,
  Star,
  ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ContactMethod {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  contact: string;
  responseTime: string;
  available: boolean;
  hours?: string;
}

// Contact methods - ONLY 3 METHODS
const contactMethods = [
  {
    id: 'email',
    title: 'Email Support',
    description: 'Send us an email and we\'ll get back to you within 24 hours',
    icon: Mail,
    color: '#3B82F6',
    contact: 'support@enxero.com',
    responseTime: '24 hours',
    available: true
  },
  {
    id: 'phone',
    title: 'Phone Support',
    description: 'Call us directly for immediate assistance',
    icon: Phone,
    color: '#10B981',
    contact: '+1 (555) 123-4567',
    responseTime: 'Immediate',
    available: true,
    hours: 'Mon-Fri 9AM-6PM EST'
  },
  {
    id: 'live-chat',
    title: 'Live Chat',
    description: 'Chat with our support team in real-time',
    icon: MessageCircle,
    color: '#F59E0B',
    contact: 'Available on website',
    responseTime: 'Instant',
    available: true,
    hours: '24/7'
  }
];

// Support categories
const supportCategories = [
  {
    id: 'technical',
    title: 'Technical Issues',
    description: 'Platform bugs, performance problems, or technical difficulties',
    icon: AlertCircle,
    color: '#EF4444'
  },
  {
    id: 'account',
    title: 'Account & Billing',
    description: 'Account access, billing questions, or subscription changes',
    icon: Shield,
    color: '#3B82F6'
  },
  {
    id: 'feature',
    title: 'Feature Requests',
    description: 'Suggestions for new features or improvements',
    icon: Star,
    color: '#F59E0B'
  },
  {
    id: 'training',
    title: 'Training & Onboarding',
    description: 'Help with platform training or user onboarding',
    icon: Users,
    color: '#10B981'
  },
  {
    id: 'integration',
    title: 'Integrations',
    description: 'Third-party integrations or API questions',
    icon: Globe,
    color: '#8B5CF6'
  },
  {
    id: 'general',
    title: 'General Inquiry',
    description: 'General questions about our services',
    icon: HelpCircle,
    color: '#6B7280'
  }
];

// Quick links
const quickLinks = [
  {
    title: 'Platform Overview',
    description: 'Learn about Enxero platform features',
    href: '/workspace/help/documentation',
    icon: FileText
  },
  {
    title: 'Frequently Asked Questions',
    description: 'Find answers to common questions',
    href: '/workspace/help/FAQ',
    icon: HelpCircle
  },
  {
    title: 'Submit Support Ticket',
    description: 'Create a detailed support request',
    href: '/workspace/help/tickets',
    icon: MessageCircle
  }
];

function ContactSupportPageContent() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'medium'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        priority: 'medium'
      });
      setSelectedCategory('');
      // Show success message (you can add toast notification here)
      alert('Your message has been sent successfully! We\'ll get back to you soon.');
    }, 2000);
  };

  const handleContactMethodClick = (method: ContactMethod) => {
    switch (method.id) {
      case 'email':
        window.open(`mailto:${method.contact}`, '_blank');
        break;
      case 'phone':
        window.open(`tel:${method.contact}`, '_blank');
        break;
      case 'live-chat':
        // Open live chat widget or redirect to chat page
        alert('Live chat feature coming soon!');
        break;
    }
  };

  return (
    <div className="mx-auto max-w-full px-8 sm:px-12 lg:px-16 py-6">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Contact Support</h1>
          <p className="text-muted-foreground">
            Get in touch with our support team for assistance with any questions or issues
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Card
              key={link.title}
              className="cursor-pointer transition-all hover:shadow-md"
              onClick={() => router.push(link.href)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <link.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-sm">{link.title}</h3>
                    <p className="text-xs text-muted-foreground">{link.description}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Methods - ONLY 3 CARDS */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Contact Methods</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {contactMethods.map((method) => (
              <Card
                key={method.id}
                className={cn(
                  "cursor-pointer transition-all hover:shadow-md",
                  method.available ? "hover:border-primary" : "opacity-60"
                )}
                onClick={() => method.available && handleContactMethodClick(method)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: method.color }}
                    >
                      <method.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{method.title}</h3>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "text-xs",
                          method.available 
                            ? "border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950/20 dark:text-green-400"
                            : "border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950/20 dark:text-red-400"
                        )}
                      >
                        {method.available ? 'Available' : 'Unavailable'}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{method.description}</p>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{method.contact}</p>
                    <p className="text-xs text-muted-foreground">
                      Response time: {method.responseTime}
                    </p>
                    {method.hours && (
                      <p className="text-xs text-muted-foreground">
                        Hours: {method.hours}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Name</label>
                  <Input
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                    className="focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Email</label>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    className="focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
                  />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Subject</label>
                <Input
                  placeholder="Brief description of your issue"
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  required
                  className="focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
                >
                  <option value="">Select a category</option>
                  {supportCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => handleInputChange('priority', e.target.value)}
                  className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Message</label>
                <textarea
                  placeholder="Please describe your issue or question in detail..."
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  required
                  rows={6}
                  className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Support Information */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Support Information</h2>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Support Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Monday - Friday</span>
                  <span className="text-sm font-medium">9:00 AM - 6:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Saturday</span>
                  <span className="text-sm font-medium">10:00 AM - 4:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Sunday</span>
                  <span className="text-sm font-medium">Closed</span>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-xs text-muted-foreground">
                    Emergency support available 24/7 for critical issues
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  Company Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">123 Business Ave, Suite 100<br />New York, NY 10001</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">support@enxero.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  What to Include
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Detailed description of the issue</li>
                  <li>• Steps to reproduce the problem</li>
                  <li>• Screenshots or error messages</li>
                  <li>• Your browser and device information</li>
                  <li>• Any recent changes you made</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactSupportPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ContactSupportPageContent />
    </Suspense>
  );
}
