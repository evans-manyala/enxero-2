import { PermissionAuditLog, RoleAuditLog } from '@/types/rbac/unifiedRBAC';

// Audit analysis utilities
export const analyzeAuditLogs = (
  permissionLogs: PermissionAuditLog[],
  roleLogs: RoleAuditLog[]
): {
  totalEvents: number;
  successRate: number;
  failedEvents: number;
  mostActiveUser: string | null;
  mostActiveResource: string | null;
  commonFailures: string[];
  timeDistribution: Record<string, number>;
  securityAlerts: string[];
} => {
  const allEvents = [...permissionLogs, ...roleLogs];
  const totalEvents = allEvents.length;
  const successfulEvents = allEvents.filter(event => event.success).length;
  const failedEventsCount = totalEvents - successfulEvents;
  const successRate = totalEvents > 0 ? (successfulEvents / totalEvents) * 100 : 0;
  
  // Find most active user
  const userActivity = allEvents.reduce((activity, event) => {
    activity[event.userId] = (activity[event.userId] || 0) + 1;
    return activity;
  }, {} as Record<string, number>);
  
  const mostActiveUser = Object.entries(userActivity)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || null;
  
  // Find most active resource (for permission logs)
  const resourceActivity = permissionLogs.reduce((activity, event) => {
    activity[event.resource] = (activity[event.resource] || 0) + 1;
    return activity;
  }, {} as Record<string, number>);
  
  const mostActiveResource = Object.entries(resourceActivity)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || null;
  
  // Find common failures
  const failedEvents = allEvents.filter(event => !event.success);
  const failureReasons = failedEvents.map(event => event.errorMessage || 'Unknown error');
  const commonFailures = failureReasons
    .reduce((acc, reason) => {
      acc[reason] = (acc[reason] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  
  const topFailures = Object.entries(commonFailures)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([reason]) => reason);
  
  // Time distribution (by hour)
  const timeDistribution = allEvents.reduce((distribution, event) => {
    const hour = new Date(event.timestamp).getHours();
    const hourKey = `${hour}:00`;
    distribution[hourKey] = (distribution[hourKey] || 0) + 1;
    return distribution;
  }, {} as Record<string, number>);
  
  // Security alerts
  const securityAlerts: string[] = [];
  
  // Check for suspicious activity patterns
  const recentEvents = allEvents.filter(event => {
    const eventTime = new Date(event.timestamp);
    const now = new Date();
    return now.getTime() - eventTime.getTime() < 24 * 60 * 60 * 1000; // Last 24 hours
  });
  
  // Multiple failed attempts by same user
  const failedByUser = recentEvents
    .filter(event => !event.success)
    .reduce((acc, event) => {
      acc[event.userId] = (acc[event.userId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  
  Object.entries(failedByUser).forEach(([userId, count]) => {
    if (count > 10) {
      securityAlerts.push(`User ${userId} has ${count} failed attempts in 24 hours`);
    }
  });
  
  // Unusual access patterns
  const resourceAccessByUser = recentEvents.reduce((acc, event) => {
    if (!acc[event.userId]) acc[event.userId] = new Set();
    // Only PermissionAuditLog has resource property
    const resource = 'resource' in event ? event.resource : 'role_management';
    acc[event.userId].add(resource || 'unknown');
    return acc;
  }, {} as Record<string, Set<string>>);
  
  Object.entries(resourceAccessByUser).forEach(([userId, resources]) => {
    if (resources.size > 20) {
      securityAlerts.push(`User ${userId} accessed ${resources.size} different resources in 24 hours`);
    }
  });
  
  return {
    totalEvents,
    successRate,
    failedEvents: failedEventsCount,
    mostActiveUser,
    mostActiveResource,
    commonFailures: topFailures,
    timeDistribution,
    securityAlerts
  };
};

// Audit filtering utilities
export const filterAuditLogsByDateRange = (
  logs: (PermissionAuditLog | RoleAuditLog)[],
  startDate: Date,
  endDate: Date
): (PermissionAuditLog | RoleAuditLog)[] => {
  return logs.filter(log => {
    const logDate = new Date(log.timestamp);
    return logDate >= startDate && logDate <= endDate;
  });
};

export const filterAuditLogsByUser = (
  logs: (PermissionAuditLog | RoleAuditLog)[],
  userId: string
): (PermissionAuditLog | RoleAuditLog)[] => {
  return logs.filter(log => log.userId === userId);
};

export const filterAuditLogsBySuccess = (
  logs: (PermissionAuditLog | RoleAuditLog)[],
  success: boolean
): (PermissionAuditLog | RoleAuditLog)[] => {
  return logs.filter(log => log.success === success);
};

export const filterAuditLogsByAction = (
  logs: (PermissionAuditLog | RoleAuditLog)[],
  action: string
): (PermissionAuditLog | RoleAuditLog)[] => {
  return logs.filter(log => log.action === action);
};

// Audit reporting utilities
export const generateAuditReport = (
  permissionLogs: PermissionAuditLog[],
  roleLogs: RoleAuditLog[],
  options: {
    includeCharts?: boolean;
    includeDetails?: boolean;
    format?: 'json' | 'csv' | 'html';
  } = {}
): string => {
  const analysis = analyzeAuditLogs(permissionLogs, roleLogs);
  
  if (options.format === 'json') {
    return JSON.stringify({
      summary: analysis,
      permissionLogs: options.includeDetails ? permissionLogs : permissionLogs.length,
      roleLogs: options.includeDetails ? roleLogs : roleLogs.length,
      generatedAt: new Date().toISOString()
    }, null, 2);
  }
  
  if (options.format === 'csv') {
    const headers = [
      'Metric',
      'Value',
      'Description'
    ];
    
    const rows = [
      ['Total Events', analysis.totalEvents.toString(), 'Total number of audit events'],
      ['Success Rate', `${analysis.successRate.toFixed(2)}%`, 'Percentage of successful events'],
      ['Failed Events', analysis.failedEvents.toString(), 'Number of failed events'],
      ['Most Active User', analysis.mostActiveUser || 'N/A', 'User with most activity'],
      ['Most Active Resource', analysis.mostActiveResource || 'N/A', 'Most accessed resource'],
      ['Security Alerts', analysis.securityAlerts.length.toString(), 'Number of security alerts']
    ];
    
    return [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
  }
  
  // Default HTML format
  return `
    <html>
      <head>
        <title>RBAC Audit Report</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .metric { margin: 10px 0; padding: 10px; background: #f5f5f5; }
          .alert { color: red; font-weight: bold; }
          .success { color: green; }
        </style>
      </head>
      <body>
        <h1>RBAC Audit Report</h1>
        <p>Generated: ${new Date().toLocaleString()}</p>
        
        <div class="metric">
          <strong>Total Events:</strong> ${analysis.totalEvents}
        </div>
        
        <div class="metric">
          <strong>Success Rate:</strong> 
          <span class="${analysis.successRate > 90 ? 'success' : ''}">${analysis.successRate.toFixed(2)}%</span>
        </div>
        
        <div class="metric">
          <strong>Failed Events:</strong> ${analysis.failedEvents}
        </div>
        
        <div class="metric">
          <strong>Most Active User:</strong> ${analysis.mostActiveUser || 'N/A'}
        </div>
        
        <div class="metric">
          <strong>Most Active Resource:</strong> ${analysis.mostActiveResource || 'N/A'}
        </div>
        
        ${analysis.securityAlerts.length > 0 ? `
          <div class="metric alert">
            <strong>Security Alerts:</strong>
            <ul>
              ${analysis.securityAlerts.map(alert => `<li>${alert}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </body>
    </html>
  `;
};

// Audit export utilities
export const exportAuditLogsToCSV = (
  permissionLogs: PermissionAuditLog[],
  roleLogs: RoleAuditLog[]
): string => {
  const permissionHeaders = [
    'ID', 'User ID', 'Action', 'Resource', 'Module ID', 'Success', 
    'Timestamp', 'IP Address', 'User Agent', 'Error Message'
  ];
  
  const roleHeaders = [
    'ID', 'User ID', 'Role ID', 'Role Name', 'Action', 'Success',
    'Timestamp', 'IP Address', 'User Agent', 'Error Message'
  ];
  
  const permissionRows = permissionLogs.map(log => [
    log.id,
    log.userId,
    log.action,
    log.resource,
    log.moduleId || '',
    log.success ? 'Yes' : 'No',
    new Date(log.timestamp).toISOString(),
    log.ipAddress || '',
    log.userAgent || '',
    log.errorMessage || ''
  ]);
  
  const roleRows = roleLogs.map(log => [
    log.id,
    log.userId,
    log.roleId,
    log.roleName,
    log.action,
    log.success ? 'Yes' : 'No',
    new Date(log.timestamp).toISOString(),
    log.ipAddress || '',
    log.userAgent || '',
    log.errorMessage || ''
  ]);
  
  const permissionCSV = [permissionHeaders, ...permissionRows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');
  
  const roleCSV = [roleHeaders, ...roleRows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');
  
  return `Permission Logs\n${permissionCSV}\n\nRole Logs\n${roleCSV}`;
};

// Audit performance utilities
export const measureAuditPerformance = (
  logs: (PermissionAuditLog | RoleAuditLog)[]
): {
  averageEventsPerHour: number;
  peakHour: string;
  slowestOperations: Array<{ action: string; avgDuration: number }>;
  cacheHitRate: number;
} => {
  // Calculate events per hour
  const hourlyEvents = logs.reduce((acc, log) => {
    const hour = new Date(log.timestamp).getHours();
    const hourKey = `${hour}:00`;
    acc[hourKey] = (acc[hourKey] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const totalHours = Object.keys(hourlyEvents).length;
  const totalEvents = logs.length;
  const averageEventsPerHour = totalHours > 0 ? totalEvents / totalHours : 0;
  
  const peakHour = Object.entries(hourlyEvents)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || 'N/A';
  
  // Analyze operation performance (mock data for now)
  const slowestOperations = [
    { action: 'permission_check', avgDuration: 150 },
    { action: 'role_assignment', avgDuration: 200 },
    { action: 'audit_logging', avgDuration: 50 }
  ];
  
  return {
    averageEventsPerHour,
    peakHour,
    slowestOperations,
    cacheHitRate: 0.85 // Mock cache hit rate
  };
};

// Audit security utilities
export const detectSecurityThreats = (
  logs: (PermissionAuditLog | RoleAuditLog)[]
): Array<{
  type: 'brute_force' | 'privilege_escalation' | 'unusual_access' | 'data_exfiltration';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  affectedUsers: string[];
  timestamp: Date;
}> => {
  const threats: Array<{
    type: 'brute_force' | 'privilege_escalation' | 'unusual_access' | 'data_exfiltration';
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    affectedUsers: string[];
    timestamp: Date;
  }> = [];
  
  // Check for brute force attempts
  const failedByUser = logs
    .filter(log => !log.success)
    .reduce((acc, log) => {
      acc[log.userId] = (acc[log.userId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  
  Object.entries(failedByUser).forEach(([userId, count]) => {
    if (count > 20) {
      threats.push({
        type: 'brute_force',
        severity: count > 50 ? 'critical' : count > 30 ? 'high' : 'medium',
        description: `User ${userId} has ${count} failed attempts`,
        affectedUsers: [userId],
        timestamp: new Date()
      });
    }
  });
  
  // Check for privilege escalation attempts
  const adminActions = logs.filter(log => 
    log.action.includes('admin') || 
    log.action.includes('super') ||
    (log as PermissionAuditLog).resource === 'system'
  );
  
  const adminByUser = adminActions.reduce((acc, log) => {
    acc[log.userId] = (acc[log.userId] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  Object.entries(adminByUser).forEach(([userId, count]) => {
    if (count > 10) {
      threats.push({
        type: 'privilege_escalation',
        severity: 'high',
        description: `User ${userId} attempted ${count} admin actions`,
        affectedUsers: [userId],
        timestamp: new Date()
      });
    }
  });
  
  // Check for unusual access patterns
  const resourceAccessByUser = logs.reduce((acc, log) => {
    if (!acc[log.userId]) acc[log.userId] = new Set();
    acc[log.userId].add((log as PermissionAuditLog).resource || 'unknown');
    return acc;
  }, {} as Record<string, Set<string>>);
  
  Object.entries(resourceAccessByUser).forEach(([userId, resources]) => {
    if (resources.size > 30) {
      threats.push({
        type: 'unusual_access',
        severity: 'medium',
        description: `User ${userId} accessed ${resources.size} different resources`,
        affectedUsers: [userId],
        timestamp: new Date()
      });
    }
  });
  
  return threats;
};

// Audit cleanup utilities
export const cleanupOldAuditLogs = (
  logs: (PermissionAuditLog | RoleAuditLog)[],
  retentionDays: number = 90
): (PermissionAuditLog | RoleAuditLog)[] => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  
  return logs.filter(log => {
    const logDate = new Date(log.timestamp);
    return logDate > cutoffDate;
  });
};

export const compressAuditLogs = (
  logs: (PermissionAuditLog | RoleAuditLog)[]
): string => {
  // Simple compression by removing redundant fields
  const compressed = logs.map(log => ({
    id: log.id,
    userId: log.userId,
    action: log.action,
    success: log.success,
    timestamp: log.timestamp,
    ip: log.ipAddress,
    ua: log.userAgent,
    err: log.errorMessage
  }));
  
  return JSON.stringify(compressed);
}; 