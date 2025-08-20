"use client";

import { useState } from "react";
import { useRouter } from 'next/navigation';
import { Suspense } from 'react';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Card, CardContent } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import {
  Search, 
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MessageCircle,
  Settings,
  Shield,
  Building2,
  Users,
  Route,
  BarChart3,
  Play,
  CreditCard,
  ThumbsUp,
  ThumbsDown,
  BookOpen
} from "lucide-react";
import { cn } from "@/lib/utils";

// FAQ Categories
const faqCategories = [
  { id: 'general', name: 'General', icon: HelpCircle, color: '#3B82F6' },
  { id: 'authentication', name: 'Authentication', icon: Shield, color: '#EF4444' },
  { id: 'property', name: 'Property Management', icon: Building2, color: '#10B981' },
  { id: 'visitor', name: 'Visitor Management', icon: Users, color: '#F59E0B' },
  { id: 'worker', name: 'Worker Management', icon: Users, color: '#8B5CF6' },
  { id: 'patrol', name: 'Patrol System', icon: Route, color: '#06B6D4' },
  { id: 'analytics', name: 'Analytics', icon: BarChart3, color: '#84CC16' },
  { id: 'mobile', name: 'Mobile App', icon: Play, color: '#EC4899' },
  { id: 'billing', name: 'Billing', icon: CreditCard, color: '#F97316' },
  { id: 'settings', name: 'Settings', icon: Settings, color: '#6B7280' }
];

// FAQ Data
const faqData = [
  {
    id: '1',
    category: 'general',
    question: 'What is the Enxero platform?',
    answer: 'The Enxero platform is a comprehensive property management and security solution designed to streamline your operations and enhance security.',
    helpful: 45,
    notHelpful: 2,
    tags: ['overview', 'platform']
  },
  {
    id: '2',
    category: 'authentication',
    question: 'How do I reset my password?',
    answer: 'Click "Forgot Password" on the login page, enter your email, and follow the instructions sent to your email.',
    helpful: 67,
    notHelpful: 3,
    tags: ['password', 'reset']
  },
  {
    id: '3',
    category: 'property',
    question: 'How do I add a new property?',
    answer: 'Navigate to Property Management > Add Property and fill in the required information including name, address, and contact details.',
    helpful: 34,
    notHelpful: 1,
    tags: ['property', 'add']
  },
  {
    id: '4',
    category: 'visitor',
    question: 'How do I create a visitor pass?',
    answer: 'Go to Visitor Management > Create Pass, enter visitor information, select property/unit, set duration, and generate the pass.',
    helpful: 56,
    notHelpful: 2,
    tags: ['visitor', 'pass']
  },
  {
    id: '5',
    category: 'worker',
    question: 'How do I assign workers to properties?',
    answer: 'Go to Worker Management > Assignments, select the worker, choose property, set schedule, and assign specific tasks.',
    helpful: 39,
    notHelpful: 2,
    tags: ['workers', 'assignments']
  },
  {
    id: '6',
    category: 'patrol',
    question: 'How do I create a patrol route?',
    answer: 'Navigate to Patrol System > Routes > Create Route, define route name, add checkpoints, set sequence, and configure timing.',
    helpful: 33,
    notHelpful: 1,
    tags: ['patrol', 'routes']
  },
  {
    id: '7',
    category: 'analytics',
    question: 'What analytics are available?',
    answer: 'The platform provides occupancy rates, financial performance, security incidents, visitor statistics, worker productivity, and custom dashboards.',
    helpful: 26,
    notHelpful: 0,
    tags: ['analytics', 'metrics']
  },
  {
    id: '8',
    category: 'mobile',
    question: 'Where can I download the mobile app?',
    answer: 'The Enxero mobile app is available on the App Store for iOS and Google Play Store for Android devices.',
    helpful: 58,
    notHelpful: 1,
    tags: ['download', 'mobile']
  },
  {
    id: '9',
    category: 'billing',
    question: 'How do I view my billing information?',
    answer: 'Navigate to Billing & Payments to view your current plan, usage, billing history, and download invoices.',
    helpful: 29,
    notHelpful: 0,
    tags: ['billing', 'invoices']
  },
  {
    id: '10',
    category: 'settings',
    question: 'How do I update my profile?',
    answer: 'Go to Account Settings > Profile to update your personal information, contact details, and preferences.',
    helpful: 43,
    notHelpful: 0,
    tags: ['profile', 'update']
  }
];

function FAQPageContent() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedFAQs, setExpandedFAQs] = useState<Set<string>>(new Set());
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});

  // Filter FAQs
  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleFAQToggle = (faqId: string) => {
    const newExpanded = new Set(expandedFAQs);
    if (newExpanded.has(faqId)) {
      newExpanded.delete(faqId);
    } else {
      newExpanded.add(faqId);
    }
    setExpandedFAQs(newExpanded);
  };

  const handleHelpfulVote = (faqId: string, isHelpful: boolean) => {
    setHelpfulVotes(prev => ({ ...prev, [faqId]: isHelpful }));
  };

  const getCategoryInfo = (categoryId: string) => {
    return faqCategories.find(cat => cat.id === categoryId);
  };

  return (
    <div className="mx-auto max-w-full px-8 sm:px-12 lg:px-16 py-6">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Frequently Asked Questions</h1>
          <p className="text-muted-foreground">
            Find answers to common questions about the Enxero platform
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Input
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="h-4 w-4" />}
              className="focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-input bg-background rounded-md text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
            >
              <option value="all">All Categories</option>
              {faqCategories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>



        {/* FAQs */}
        <div className="space-y-4">

          <div className="space-y-2">
            {filteredFAQs.map((faq) => {
              const isExpanded = expandedFAQs.has(faq.id);
              const categoryInfo = getCategoryInfo(faq.category);
              const hasVoted = faq.id in helpfulVotes;
              
              return (
                <Card key={faq.id} className="transition-all">
                  <CardContent className="p-0">
                    <div
                      className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => handleFAQToggle(faq.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <div 
                            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ backgroundColor: categoryInfo?.color }}
                          >
                            {categoryInfo?.icon && <categoryInfo.icon className="h-4 w-4 text-white" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-left">{faq.question}</h3>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="secondary" className="text-xs">
                                {categoryInfo?.name}
                              </Badge>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <ThumbsUp className="h-3 w-3" />
                                <span>{faq.helpful}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleHelpfulVote(faq.id, true);
                            }}
                            disabled={hasVoted}
                            className={cn(
                              "h-8 w-8 p-0",
                              hasVoted && helpfulVotes[faq.id] && "text-green-600"
                            )}
                          >
                            <ThumbsUp className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleHelpfulVote(faq.id, false);
                            }}
                            disabled={hasVoted}
                            className={cn(
                              "h-8 w-8 p-0",
                              hasVoted && !helpfulVotes[faq.id] && "text-red-600"
                            )}
                          >
                            <ThumbsDown className="h-4 w-4" />
                          </Button>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {isExpanded && (
                      <div className="px-4 pb-4 border-t bg-muted/30">
                        <div className="pt-4">
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {faq.answer}
                          </p>
                          <div className="flex gap-1 mt-3">
                            {faq.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950/20 dark:text-green-400">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {filteredFAQs.length === 0 && (
          <div className="text-center py-12">
            <HelpCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No questions found</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery ? 'Try adjusting your search terms' : 'No questions are available in this category'}
            </p>
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                onClick={() => router.push('/workspace/help/tickets')}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Submit a Question
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push('/workspace/help/documentation')}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Browse Documentation
              </Button>
            </div>
          </div>
        )}

        {/* Still Need Help Section */}
        {filteredFAQs.length > 0 && (
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20">
            <CardContent className="p-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Still need help?</h3>
                <p className="text-muted-foreground mb-4">
                  Can't find what you're looking for? Our support team is here to help.
                </p>
                <div className="flex items-center justify-center gap-2">
                  <Button
                    onClick={() => router.push('/workspace/help/tickets')}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Submit Support Ticket
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => router.push('/workspace/help/documentation')}
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    Browse Documentation
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

export default function FAQPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FAQPageContent />
    </Suspense>
  );
}
