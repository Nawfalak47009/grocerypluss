import {
  router,
  useLocalSearchParams,
} from "expo-router";

import {
  useEffect,
  useState,
} from "react";

import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import { getStatus } from "@/services/users";

export default function PendingApproval() {
  const { userId } =
    useLocalSearchParams();

  const [status, setStatus] =
    useState("PENDING");

  useEffect(() => {
    const interval =
      setInterval(
        async () => {
          try {
            const response =
              await getStatus(
                userId as string,
              );

            setStatus(
              response.status,
            );

            if (
              response.status ===
              "APPROVED"
            ) {
              clearInterval(
                interval,
              );

              router.replace(
                "/(agency)",
              );
            }
          } catch (
            error
          ) {
            console.log(
              error,
            );
          }
        },
        5000,
      );

    return () =>
      clearInterval(
        interval,
      );
  }, []);

  const getStatusStyle = (s: string) => {
    if (s === "APPROVED") {
      return {
        color: "#16A34A",
        bg: "#DCFCE7",
        icon: "checkmark-circle-outline" as const,
      };
    }

    if (s === "REJECTED") {
      return {
        color: "#DC2626",
        bg: "#FEE2E2",
        icon: "close-circle-outline" as const,
      };
    }

    return {
      color: "#F59E0B",
      bg: "#FEF3C7",
      icon: "time-outline" as const,
    };
  };

  const current = getStatusStyle(status);

  return (
    <View style={styles.container}>
      {/* Decorative gradient header */}
      <LinearGradient
        colors={["#0F172A", "#1E293B"]}
        style={styles.hero}
      >
        <View style={styles.decorCircleLarge} />
        <View style={styles.decorCircleSmall} />
        <View style={styles.decorRing} />

        <View style={styles.spinnerBadge}>
          <ActivityIndicator size="large" color="#22C55E" />
        </View>

        <Text style={styles.heading}>
          Application Submitted
        </Text>

        <Text style={styles.description}>
          Your documents have been submitted successfully
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.cardGlow} />

        <View style={styles.card}>
          <Text style={styles.label}>Current Status</Text>

          <View
            style={[
              styles.statusPill,
              { backgroundColor: current.bg },
            ]}
          >
            <Ionicons
              name={current.icon}
              size={20}
              color={current.color}
            />
            <Text
              style={[
                styles.status,
                { color: current.color },
              ]}
            >
              {status}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons
              name="document-text-outline"
              size={16}
              color="#64748B"
            />
            <Text style={styles.message}>
              Our team is reviewing your documents
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="hourglass-outline"
              size={16}
              color="#64748B"
            />
            <Text style={styles.time}>
              Estimated Approval Time: 24-48 Hours
            </Text>
          </View>
        </View>

        <View style={styles.noteRow}>
          <Ionicons
            name="refresh-outline"
            size={14}
            color="#94A3B8"
          />
          <Text style={styles.footer}>
            This screen updates automatically when your account
            is approved.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  hero: {
    paddingTop: 64,
    paddingBottom: 44,
    paddingHorizontal: 24,
    alignItems: "center",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: "hidden",
  },

  decorCircleLarge: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(34,197,94,0.10)",
    top: -80,
    right: -60,
  },

  decorCircleSmall: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(37,99,235,0.14)",
    bottom: -40,
    left: -30,
  },

  decorRing: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.08)",
    top: 30,
    left: 24,
  },

  spinnerBadge: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: "rgba(34,197,94,0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  heading: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
    textAlign: "center",
  },

  description: {
    marginTop: 8,
    textAlign: "center",
    color: "#94A3B8",
    fontSize: 13.5,
    maxWidth: 280,
  },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: -28,
  },

  cardGlow: {
    position: "absolute",
    top: 40,
    left: 40,
    right: 40,
    height: 180,
    backgroundColor: "#2563EB",
    opacity: 0.05,
    borderRadius: 40,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 24,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 6,
  },

  label: {
    color: "#64748B",
    textAlign: "center",
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  statusPill: {
    marginTop: 14,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 999,
  },

  status: {
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  divider: {
    height: 1,
    backgroundColor: "#EEF2F6",
    marginTop: 22,
    marginBottom: 18,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  message: {
    flex: 1,
    color: "#64748B",
    fontSize: 13.5,
  },

  time: {
    flex: 1,
    color: "#0F172A",
    fontWeight: "600",
    fontSize: 13.5,
  },

  noteRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    marginTop: 22,
    paddingHorizontal: 8,
  },

  footer: {
    flex: 1,
    color: "#94A3B8",
    lineHeight: 19,
    fontSize: 12,
    textAlign: "left",
  },
});