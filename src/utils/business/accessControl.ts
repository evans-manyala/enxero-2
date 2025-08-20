import { AccessPoint, PropertyPass, AccessPointFormData, PropertyPassFormData } from '@/types/business';

// Access Point Validation
export function validateAccessPointData(data: AccessPointFormData): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!data.name?.trim()) {
    errors.push('Access point name is required');
  }

  if (!data.location?.trim()) {
    errors.push('Location is required');
  }

  if (!data.type || !['main_entrance', 'parking_entrance', 'service_entrance', 'emergency_exit'].includes(data.type)) {
    errors.push('Valid access point type is required');
  }

  if (!data.status || !['active', 'inactive', 'maintenance'].includes(data.status)) {
    errors.push('Valid status is required');
  }

  if (!data.accessMethods || data.accessMethods.length === 0) {
    errors.push('At least one access method is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

// Property Pass Validation
export function validatePropertyPassData(data: PropertyPassFormData): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!data.passNumber?.trim()) {
    errors.push('Pass number is required');
  }

  if (!data.passType || !['resident', 'visitor', 'contractor', 'service'].includes(data.passType)) {
    errors.push('Valid pass type is required');
  }

  if (!data.issuedTo?.trim()) {
    errors.push('Issued to is required');
  }

  if (!data.validFrom?.trim()) {
    errors.push('Valid from date is required');
  }

  if (!data.validUntil?.trim()) {
    errors.push('Valid until date is required');
  }

  // Validate dates
  if (data.validFrom && data.validUntil) {
    const validFrom = new Date(data.validFrom);
    const validUntil = new Date(data.validUntil);
    
    if (isNaN(validFrom.getTime())) {
      errors.push('Invalid valid from date');
    }
    
    if (isNaN(validUntil.getTime())) {
      errors.push('Invalid valid until date');
    }
    
    if (validFrom >= validUntil) {
      errors.push('Valid until date must be after valid from date');
    }
  }

  if (!data.status || !['active', 'expired', 'revoked'].includes(data.status)) {
    errors.push('Valid status is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

// Access Control Statistics
export function calculateAccessControlStats(accessPoints: AccessPoint[], propertyPasses: PropertyPass[]) {
  const totalAccessPoints = accessPoints.length;
  const activeAccessPoints = accessPoints.filter(ap => ap.status === 'active').length;
  const maintenanceAccessPoints = accessPoints.filter(ap => ap.status === 'inactive').length;

  const totalPasses = propertyPasses.length;
  const activePasses = propertyPasses.filter(pass => pass.status === 'active').length;
  const expiredPasses = propertyPasses.filter(pass => 
    new Date(pass.validUntil) < new Date()
  ).length;
  const revokedPasses = propertyPasses.filter(pass => pass.status === 'revoked').length;

  const byPassType = propertyPasses.reduce((acc, pass) => {
    acc[pass.passType] = (acc[pass.passType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byAccessPoint = propertyPasses.reduce((acc, pass) => {
    acc[pass.accessPointId] = (acc[pass.accessPointId] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byStatus = propertyPasses.reduce((acc, pass) => {
    acc[pass.status] = (acc[pass.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalAccessPoints,
    activeAccessPoints,
    maintenanceAccessPoints,
    totalPasses,
    activePasses,
    expiredPasses,
    revokedPasses,
    byPassType,
    byAccessPoint,
    byStatus,
  };
}

// Pass Code Generation
export function generatePassCode(accessPointId: string, passType: string): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  const prefix = passType.substring(0, 3).toUpperCase();
  
  return `${prefix}-${accessPointId.substring(0, 4)}-${timestamp}-${random}`.toUpperCase();
}

export function generateQRCode(passNumber: string, accessPointId: string): string {
  const data = {
    passNumber,
    accessPointId,
    timestamp: new Date().toISOString(),
  };
  
  return btoa(JSON.stringify(data));
}

// Pass Validation
export function validatePass(pass: PropertyPass, accessPointId: string): {
  isValid: boolean;
  message: string;
  reason?: string;
} {
  // Check if pass is active
  if (pass.status !== 'active') {
    return {
      isValid: false,
      message: 'Pass is not active',
      reason: pass.status,
    };
  }

  // Check if pass is for the correct access point
  if (pass.accessPointId !== accessPointId) {
    return {
      isValid: false,
      message: 'Pass is not valid for this access point',
      reason: 'wrong_access_point',
    };
  }

  // Check if pass is within valid date range
  const now = new Date();
  const validFrom = new Date(pass.validFrom);
  const validUntil = new Date(pass.validUntil);

  if (now < validFrom) {
    return {
      isValid: false,
      message: 'Pass is not yet valid',
      reason: 'not_yet_valid',
    };
  }

  if (now > validUntil) {
    return {
      isValid: false,
      message: 'Pass has expired',
      reason: 'expired',
    };
  }

  return {
    isValid: true,
    message: 'Pass is valid',
  };
}

// Pass Expiry Management
export function getExpiringPasses(passes: PropertyPass[], daysThreshold: number = 7) {
  const now = new Date();
  const thresholdDate = new Date(now.getTime() + (daysThreshold * 24 * 60 * 60 * 1000));

  return passes.filter(pass => {
    if (pass.status !== 'active') return false;
    const validUntil = new Date(pass.validUntil);
    return validUntil <= thresholdDate && validUntil > now;
  });
}

export function getExpiredPasses(passes: PropertyPass[]) {
  const now = new Date();

  return passes.filter(pass => {
    if (pass.status === 'revoked') return false;
    const validUntil = new Date(pass.validUntil);
    return validUntil < now;
  });
}

// Access Point Management
export function getAccessPointsByType(accessPoints: AccessPoint[], type: string): AccessPoint[] {
  return accessPoints.filter(ap => ap.type === type);
}

export function getActiveAccessPoints(accessPoints: AccessPoint[]): AccessPoint[] {
  return accessPoints.filter(ap => ap.status === 'active');
}

export function getAccessPointsByLocation(accessPoints: AccessPoint[], location: string): AccessPoint[] {
  return accessPoints.filter(ap => 
    ap.location.toLowerCase().includes(location.toLowerCase())
  );
}

// Pass Management
export function revokePass(pass: PropertyPass): PropertyPass {
  return {
    ...pass,
    status: 'revoked',
    updatedAt: new Date(),
  };
}

export function extendPass(pass: PropertyPass, newExpiryDate: Date): PropertyPass {
  return {
    ...pass,
    validUntil: newExpiryDate,
    updatedAt: new Date(),
  };
}

export function renewPass(pass: PropertyPass, newValidFrom: Date, newValidUntil: Date): PropertyPass {
  return {
    ...pass,
    validFrom: newValidFrom,
    validUntil: newValidUntil,
    status: 'active',
    usageCount: 0,
    updatedAt: new Date(),
  };
}

// Access Logging
export function logAccessAttempt(
  accessPointId: string,
  passNumber: string,
  success: boolean,
  metadata?: {
    userAgent?: string;
    ipAddress?: string;
    location?: string;
  }
) {
  const logEntry = {
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    accessPointId,
    passNumber,
    success,
    timestamp: new Date().toISOString(),
    ...metadata,
  };

  return logEntry;
}

// Access Control Health Check
export function checkAccessControlHealth(accessPoints: AccessPoint[], propertyPasses: PropertyPass[]) {
  const issues: string[] = [];
  const warnings: string[] = [];

  // Check for inactive access points
  const inactiveAccessPoints = accessPoints.filter(ap => ap.status !== 'active');
  if (inactiveAccessPoints.length > 0) {
    warnings.push(`${inactiveAccessPoints.length} inactive access points`);
  }

  // Check for expired passes
  const expiredPasses = getExpiredPasses(propertyPasses);
  if (expiredPasses.length > 0) {
    warnings.push(`${expiredPasses.length} expired passes`);
  }

  // Check for expiring passes
  const expiringPasses = getExpiringPasses(propertyPasses);
  if (expiringPasses.length > 0) {
    warnings.push(`${expiringPasses.length} passes expiring soon`);
  }

  // Check for access points without passes
  const accessPointsWithPasses = new Set(propertyPasses.map(pass => pass.accessPointId));
  const accessPointsWithoutPasses = accessPoints.filter(ap => !accessPointsWithPasses.has(ap.id));
  if (accessPointsWithoutPasses.length > 0) {
    warnings.push(`${accessPointsWithoutPasses.length} access points without active passes`);
  }

  return {
    isHealthy: issues.length === 0,
    issues,
    warnings,
    score: Math.max(0, 100 - (issues.length * 25) - (warnings.length * 10)),
  };
}

// Access Control Report Generation
export function generateAccessControlReport(accessPoints: AccessPoint[], propertyPasses: PropertyPass[], propertyId?: string) {
  const stats = calculateAccessControlStats(accessPoints, propertyPasses);
  const expiringPasses = getExpiringPasses(propertyPasses);
  const expiredPasses = getExpiredPasses(propertyPasses);

  const report = {
    summary: {
      totalAccessPoints: stats.totalAccessPoints,
      activeAccessPoints: stats.activeAccessPoints,
      totalPasses: stats.totalPasses,
      activePasses: stats.activePasses,
      expiredPasses: expiredPasses.length,
      revokedPasses: stats.revokedPasses,
    },
    breakdown: {
      byPassType: stats.byPassType,
      byAccessPoint: stats.byAccessPoint,
      byStatus: stats.byStatus,
    },
    alerts: {
      expiringPasses,
      expiredPasses,
    },
    propertyId,
    generatedAt: new Date().toISOString(),
  };

  return report;
}

// Access Control Data Export
export function exportAccessControlData(
  accessPoints: AccessPoint[], 
  propertyPasses: PropertyPass[], 
  format: 'json' | 'csv' = 'json'
) {
  if (format === 'json') {
    return JSON.stringify({ accessPoints, propertyPasses }, null, 2);
  }

  // CSV format for access points
  const accessPointHeaders = [
    'ID', 'Name', 'Type', 'Location', 'Status', 'Access Methods', 'Authorized Users', 'Notes'
  ];

  const accessPointData = [accessPointHeaders];
  accessPoints.forEach(ap => {
    accessPointData.push([
      ap.id,
      ap.name,
      ap.type,
      ap.location,
      ap.status,
      ap.accessMethods.join('; '),
      ap.authorizedUsers.join('; '),
      ap.notes || '',
    ]);
  });

  // CSV format for property passes
  const passHeaders = [
    'ID', 'Property ID', 'Access Point ID', 'Pass Number', 'Pass Type', 'Issued To',
    'Valid From', 'Valid Until', 'Status', 'Usage Count', 'Last Used', 'Notes'
  ];

  const passData = [passHeaders];
  propertyPasses.forEach(pass => {
    passData.push([
      pass.id,
      pass.propertyId,
      pass.accessPointId,
      pass.passNumber,
      pass.passType,
      pass.issuedTo,
      pass.validFrom.toISOString().split('T')[0],
      pass.validUntil.toISOString().split('T')[0],
      pass.status,
      pass.usageCount.toString(),
      pass.lastUsed?.toISOString().split('T')[0] || '',
      pass.notes || '',
    ]);
  });

  return {
    accessPoints: accessPointData.map(row => row.join(',')).join('\n'),
    propertyPasses: passData.map(row => row.join(',')).join('\n'),
  };
}

// Access Control Utilities
export function formatPassNumber(passNumber: string): string {
  return passNumber.toUpperCase().replace(/\s+/g, '-');
}

export function validatePassNumber(passNumber: string): boolean {
  // Basic validation - can be customized based on requirements
  const passRegex = /^[A-Z0-9-]{8,20}$/i;
  return passRegex.test(passNumber);
}

export function getAccessPointDisplayName(accessPoint: AccessPoint): string {
  return `${accessPoint.name} (${accessPoint.type.replace('_', ' ')})`;
}

export function getPassDisplayName(pass: PropertyPass): string {
  return `${pass.passNumber} - ${pass.passType} (${pass.issuedTo})`;
}

// Access Control Comparison
export function compareAccessPoints(ap1: AccessPoint, ap2: AccessPoint) {
  const differences: string[] = [];

  if (ap1.name !== ap2.name) differences.push('name');
  if (ap1.type !== ap2.type) differences.push('type');
  if (ap1.location !== ap2.location) differences.push('location');
  if (ap1.status !== ap2.status) differences.push('status');
  if (JSON.stringify(ap1.accessMethods) !== JSON.stringify(ap2.accessMethods)) differences.push('accessMethods');

  return differences;
}

export function comparePropertyPasses(pass1: PropertyPass, pass2: PropertyPass) {
  const differences: string[] = [];

  if (pass1.passNumber !== pass2.passNumber) differences.push('passNumber');
  if (pass1.passType !== pass2.passType) differences.push('passType');
  if (pass1.issuedTo !== pass2.issuedTo) differences.push('issuedTo');
  if (pass1.status !== pass2.status) differences.push('status');
  if (pass1.accessPointId !== pass2.accessPointId) differences.push('accessPointId');

  return differences;
} 