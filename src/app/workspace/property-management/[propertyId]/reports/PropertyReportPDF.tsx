import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";

export interface BasePDFProps {
  timeRange: string;
  reportType: string;
}

export interface OccupancyPDFProps extends BasePDFProps {
  occupancyData: {
    totalUnits: number;
    occupiedUnits: number;
    vacancyRate: string;
    trend: string;
  };
  revenueData: Array<{
    month: string;
    revenue: number;
    expenses: number;
    netIncome: number;
  }>;
  maintenanceIssues: Array<{
    description: string;
    status: string;
    priority: string;
    cost: number;
  }>;
}

export interface TenantPDFProps extends BasePDFProps {
  tenantData: {
    totalTenants: number;
    newTenants: number;
    turnoverRate: string;
    trend: string;
  };
}

export interface MaintenancePDFProps extends BasePDFProps {
  maintenanceData: {
    totalRequests: number;
    resolvedRequests: number;
    avgResolutionTime: string;
    trend: string;
  };
  maintenanceIssues: Array<{
    description: string;
    status: string;
    priority: string;
    cost: number;
  }>;
}

export interface FinancialPDFProps extends BasePDFProps {
  financialData: {
    totalRevenue: string;
    expenses: string;
    netIncome: string;
    trend: string;
  };
  revenueData: Array<{
    month: string;
    revenue: number;
    expenses: number;
    netIncome: number;
  }>;
}

export type PropertyReportPDFProps = 
  | OccupancyPDFProps 
  | TenantPDFProps 
  | MaintenancePDFProps 
  | FinancialPDFProps;

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 30,
  },
  header: {
    marginBottom: 20,
    textAlign: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#666666",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 10,
    backgroundColor: "#f0f0f0",
    padding: 5,
  },
  table: {
    display: "flex",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    marginBottom: 10,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#000",
    minHeight: 25,
    alignItems: "center",
  },
  tableCol: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 5,
  },
  tableCell: {
    fontSize: 10,
  },
  metrics: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  metric: {
    width: "30%",
    padding: 10,
    backgroundColor: "#f8f8f8",
    borderRadius: 4,
  },
  metricLabel: {
    fontSize: 10,
    color: "#666666",
    marginBottom: 5,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    marginBottom: 5,
  },
  label: {
    width: 150,
    fontSize: 12,
  },
  value: {
    fontSize: 12,
  },
});

export const PropertyReportPDF = (props: PropertyReportPDFProps) => {
  const renderContent = () => {
    switch (props.reportType) {
      case "occupancy":
        const occupancyProps = props as OccupancyPDFProps;
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Occupancy Overview</Text>
            <View style={styles.row}>
              <Text style={styles.label}>Total Units:</Text>
              <Text style={styles.value}>{occupancyProps.occupancyData.totalUnits}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Occupied Units:</Text>
              <Text style={styles.value}>{occupancyProps.occupancyData.occupiedUnits}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Vacancy Rate:</Text>
              <Text style={styles.value}>{occupancyProps.occupancyData.vacancyRate}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Trend:</Text>
              <Text style={styles.value}>{occupancyProps.occupancyData.trend}</Text>
            </View>
          </View>
        );
      
      case "tenants":
        const tenantProps = props as TenantPDFProps;
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tenant Overview</Text>
            <View style={styles.row}>
              <Text style={styles.label}>Total Tenants:</Text>
              <Text style={styles.value}>{tenantProps.tenantData.totalTenants}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>New Tenants:</Text>
              <Text style={styles.value}>{tenantProps.tenantData.newTenants}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Turnover Rate:</Text>
              <Text style={styles.value}>{tenantProps.tenantData.turnoverRate}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Trend:</Text>
              <Text style={styles.value}>{tenantProps.tenantData.trend}</Text>
            </View>
          </View>
        );
      
      case "maintenance":
        const maintenanceProps = props as MaintenancePDFProps;
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Maintenance Overview</Text>
            <View style={styles.row}>
              <Text style={styles.label}>Total Requests:</Text>
              <Text style={styles.value}>{maintenanceProps.maintenanceData.totalRequests}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Resolved Requests:</Text>
              <Text style={styles.value}>{maintenanceProps.maintenanceData.resolvedRequests}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Avg Resolution Time:</Text>
              <Text style={styles.value}>{maintenanceProps.maintenanceData.avgResolutionTime}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Trend:</Text>
              <Text style={styles.value}>{maintenanceProps.maintenanceData.trend}</Text>
            </View>
          </View>
        );
      
      case "financial":
        const financialProps = props as FinancialPDFProps;
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Financial Overview</Text>
            <View style={styles.row}>
              <Text style={styles.label}>Total Revenue:</Text>
              <Text style={styles.value}>{financialProps.financialData.totalRevenue}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Expenses:</Text>
              <Text style={styles.value}>{financialProps.financialData.expenses}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Net Income:</Text>
              <Text style={styles.value}>{financialProps.financialData.netIncome}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Trend:</Text>
              <Text style={styles.value}>{financialProps.financialData.trend}</Text>
            </View>
          </View>
        );
      
      default:
        return null;
    }
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Property Report</Text>
          <Text style={styles.subtitle}>
            {props.reportType.charAt(0).toUpperCase() + props.reportType.slice(1)} Report - {props.timeRange}
          </Text>
        </View>
        {renderContent()}
      </Page>
    </Document>
  );
}; 