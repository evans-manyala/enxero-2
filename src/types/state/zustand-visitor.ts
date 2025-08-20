import { useState } from 'react';
import type { Pass } from '@/lib/validations/vms';
import type { Visitor } from '@/types';

// Sample data for development
const initialVisitors: Visitor[] = [
  {
    id: 'VIS001',
    fullName: 'Alice Johnson',
    phone: '+254712345678',
    email: 'alice@example.com',
    idNumber: 'ID123456',
    isPhoneVerified: true,
    isIdVerified: true,
    houseNumber: 'A123',
    numberOfVisitors: 2,
    itemsCarried: 'Laptop, Documents',
    comingFrom: 'Nairobi',
    checkInTime: new Date(),
    checkOutTime: new Date(),
    visitorType: 'business_guest',
    status: 'checked-in',
    purpose: 'Business Meeting',
    host: 'John Smith',
    comments: 'Regular visitor',
    isBlacklisted: false,
    blacklistReason: undefined,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'VIS002',
    fullName: 'Bob Wilson',
    phone: '+254723456789',
    email: 'bob@example.com',
    idNumber: 'ID789012',
    isPhoneVerified: false,
    isIdVerified: true,
    houseNumber: 'B456',
    numberOfVisitors: 1,
    itemsCarried: 'Package',
    comingFrom: 'Mombasa',
    checkInTime: new Date(),
    checkOutTime: new Date(),
    visitorType: 'delivery',
    status: 'checked-out',
    purpose: 'Package Delivery',
    host: 'Jane Doe',
    comments: 'Delivery service',
    isBlacklisted: false,
    blacklistReason: undefined,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'VIS003',
    fullName: 'Carol Brown',
    phone: '+254734567890',
    email: 'carol@example.com',
    idNumber: 'ID345678',
    isPhoneVerified: true,
    isIdVerified: false,
    houseNumber: 'C789',
    numberOfVisitors: 3,
    itemsCarried: 'Tools',
    comingFrom: 'Kisumu',
    checkInTime: new Date(),
    checkOutTime: new Date(),
    visitorType: 'service_provider',
    status: 'expected',
    purpose: 'Maintenance Work',
    host: 'Mike Johnson',
    comments: 'Scheduled maintenance',
    isBlacklisted: false,
    blacklistReason: undefined,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const initialPasses: Pass[] = [
  {
    id: 'PASS001',
    visitorId: 'VIS001',
    type: 'visitor',
    validFrom: new Date('2024-03-25T09:00:00'),
    validUntil: new Date('2024-03-26T17:00:00'),
    status: 'active',
    qrCode: 'sample-qr-code-1',
    createdAt: new Date('2024-03-25T09:00:00'),
    updatedAt: new Date('2024-03-25T09:00:00'),
  },
  {
    id: 'PASS002',
    visitorId: 'VIS002',
    type: 'visitor',
    validFrom: new Date('2024-03-24T08:00:00'),
    validUntil: new Date('2024-03-30T18:00:00'),
    status: 'active',
    qrCode: 'sample-qr-code-2',
    createdAt: new Date('2024-03-24T08:00:00'),
    updatedAt: new Date('2024-03-24T08:00:00'),
  },
  {
    id: 'PASS003',
    visitorId: 'VIS001',
    type: 'visitor',
    validFrom: new Date('2024-03-20T10:00:00'),
    validUntil: new Date('2024-03-21T16:00:00'),
    status: 'expired',
    qrCode: 'sample-qr-code-3',
    createdAt: new Date('2024-03-20T10:00:00'),
    updatedAt: new Date('2024-03-21T16:00:00'),
  },
  {
    id: 'PASS004',
    visitorId: 'VIS002',
    type: 'visitor',
    validFrom: new Date('2024-03-22T09:00:00'),
    validUntil: new Date('2024-03-22T17:00:00'),
    status: 'expired',
    qrCode: 'sample-qr-code-4',
    createdAt: new Date('2024-03-22T09:00:00'),
    updatedAt: new Date('2024-03-22T17:00:00'),
  },
  {
    id: 'PASS005',
    visitorId: 'VIS001',
    type: 'visitor',
    validFrom: new Date('2024-03-23T14:00:00'),
    validUntil: new Date('2024-03-23T16:00:00'),
    status: 'revoked',
    qrCode: 'sample-qr-code-5',
    createdAt: new Date('2024-03-23T14:00:00'),
    updatedAt: new Date('2024-03-23T16:00:00'),
  }
];

export function useVisitorStore() {
  const [visitors, setVisitors] = useState<Visitor[]>(initialVisitors);
  const [passes, setPasses] = useState<Pass[]>(initialPasses);
  const [_loading, setLoading] = useState(false);

  const addVisitor = async (visitor: Omit<Visitor, 'id'>) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      const newVisitor = {
        ...visitor,
        id: `VIS${String(visitors.length + 1).padStart(3, '0')}`,
        createdAt: new Date(),
      };
      setVisitors(prev => [...prev, newVisitor]);
      return newVisitor;
    } finally {
      setLoading(false);
    }
  };

  const updateVisitor = async (id: string, data: Partial<Visitor>) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setVisitors(prev =>
        prev.map(visitor =>
          visitor.id === id ? { ...visitor, ...data } : visitor
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteVisitor = async (id: string) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setVisitors(prev => prev.filter(visitor => visitor.id !== id));
    } finally {
      setLoading(false);
    }
  };

  const addPass = async (pass: Omit<Pass, 'id'>) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      const newPass = {
        ...pass,
        id: `PASS${String(passes.length + 1).padStart(3, '0')}`,
        qrCode: pass.qrCode || `qr-${Date.now()}`,
      };
      setPasses(prev => [...prev, newPass]);
      return newPass;
    } finally {
      setLoading(false);
    }
  };

  const updatePass = async (id: string, data: Partial<Pass>) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPasses(prev =>
        prev.map(pass =>
          pass.id === id ? { ...pass, ...data } : pass
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const deletePass = async (id: string) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPasses(prev => prev.filter(pass => pass.id !== id));
    } finally {
      setLoading(false);
    }
  };

  const getStats = () => {
    const totalVisitors = visitors.length;
    const blacklistedVisitors = visitors.filter(v => v.isBlacklisted).length;
    const totalPasses = passes.length;
    const activePasses = passes.filter(p => p.status === 'active').length;
    const expiredPasses = passes.filter(p => p.status === 'expired').length;
    const revokedPasses = passes.filter(p => p.status === 'revoked').length;

    return {
      totalVisitors,
      blacklistedVisitors,
      totalPasses,
      activePasses,
      expiredPasses,
      revokedPasses,
      _loading,
    };
  };

  return {
    visitors,
    passes,
    _loading,
    addVisitor,
    updateVisitor,
    deleteVisitor,
    addPass,
    updatePass,
    deletePass,
    getStats,
  };
} 