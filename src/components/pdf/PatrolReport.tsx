import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";

interface CompleteRound {
  id: string;
  patrolOfficer: string;
  location: string;
  startTime: string;
  endTime: string;
  status: "Completed" | "In Progress";
  checkpoints: string;
  incidents: string;
}

interface CheckpointDetails {
  id: string;
  name: string;
  status: "completed" | "pending";
  timestamp?: string;
}

interface PatrolReportProps {
  round: CompleteRound;
  checkpoints?: CheckpointDetails[];
  generatedTime?: string;
  reportId?: string;
}

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: "Helvetica",
  },
  header: {
    marginBottom: 20,
    borderBottom: "1px solid #666",
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 12,
    color: "#666",
    marginBottom: 5,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    marginBottom: 10,
    backgroundColor: "#f5f5f5",
    padding: 8,
    color: "#333",
  },
  row: {
    flexDirection: "row",
    marginBottom: 8,
    paddingHorizontal: 8,
  },
  label: {
    width: 150,
    fontSize: 11,
    color: "#444",
  },
  value: {
    flex: 1,
    fontSize: 11,
    color: "#000",
  },
  checkpointItem: {
    marginBottom: 10,
    padding: 8,
    backgroundColor: "#fafafa",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: "center",
    color: "#666",
    fontSize: 10,
    borderTop: "1px solid #eee",
    paddingTop: 10,
  },
  completed: {
    color: "#16a34a",
  },
  pending: {
    color: "#ca8a04",
  },
});

export const PatrolReport = ({ round, checkpoints, generatedTime, reportId }: PatrolReportProps) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Patrol Round Report</Text>
        <Text style={styles.subtitle}>
          Generated on {generatedTime || 'Loading...'}
        </Text>
        <Text style={styles.subtitle}>
          Report ID: {round.id}-{reportId || 'loading'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Round Details</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Round ID:</Text>
          <Text style={styles.value}>{round.id}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Patrol Officer:</Text>
          <Text style={styles.value}>{round.patrolOfficer}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Location:</Text>
          <Text style={styles.value}>{round.location}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Start Time:</Text>
          <Text style={styles.value}>{round.startTime}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>End Time:</Text>
          <Text style={styles.value}>{round.endTime}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Status:</Text>
          <Text
            style={[
              styles.value,
              round.status === "Completed" ? styles.completed : styles.pending,
            ]}
          >
            {round.status}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Checkpoints Covered:</Text>
          <Text style={styles.value}>{round.checkpoints}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Incidents Reported:</Text>
          <Text style={styles.value}>{round.incidents}</Text>
        </View>
      </View>

      {checkpoints && checkpoints.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Checkpoint Details</Text>
          {checkpoints.map((checkpoint) => (
            <View key={checkpoint.id} style={styles.checkpointItem}>
              <View style={styles.row}>
                <Text style={styles.label}>Checkpoint:</Text>
                <Text style={styles.value}>{checkpoint.name}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Status:</Text>
                <Text
                  style={[
                    styles.value,
                    checkpoint.status === "completed"
                      ? styles.completed
                      : styles.pending,
                  ]}
                >
                  {checkpoint.status.toUpperCase()}
                </Text>
              </View>
              {checkpoint.timestamp && (
                <View style={styles.row}>
                  <Text style={styles.label}>Timestamp:</Text>
                  <Text style={styles.value}>{checkpoint.timestamp}</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      )}

      <Text style={styles.footer}>
        This is an automatically generated report. Please verify all information
        for accuracy. Generated by Enxero Systems Security Management.
      </Text>
    </Page>
  </Document>
);
