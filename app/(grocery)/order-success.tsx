import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";

export default function OrderSuccess() {
  const { count } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <View style={styles.iconRing}>
          <Ionicons
            name="checkmark-circle"
            size={110}
            color="#0F7B4C"
          />
        </View>
      </View>

      <Text style={styles.title}>
        Thank You!
      </Text>

      <Text style={styles.subtitle}>
        Your order has been placed successfully.
      </Text>

      <View style={styles.summaryCard}>
        <View style={styles.summaryTitleRow}>
          <Ionicons name="receipt-outline" size={15} color="#0F7B4C" />
          <Text style={styles.summaryTitle}>
            Orders Created
          </Text>
        </View>

        <Text style={styles.summaryValue}>
          {count}
        </Text>

        <View style={styles.summaryDivider} />

        <Text style={styles.summaryText}>
          Your agencies have received your order.
          You can track delivery progress from the
          Orders page.
        </Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.primaryButton}
        onPress={() =>
          router.replace("/(grocery)/orders")
        }
      >
        <Ionicons
          name="receipt-outline"
          size={20}
          color="#FFF"
        />

        <Text style={styles.primaryText}>
          View My Orders
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.secondaryButton}
        onPress={() =>
          router.replace("/(grocery)")
        }
      >
        <Ionicons
          name="storefront-outline"
          size={20}
          color="#0F7B4C"
        />

        <Text style={styles.secondaryText}>
          Continue Shopping
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F9F6",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  iconContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#E3F3EA",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 28,
  },

  iconRing: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#0F7B4C",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 14,
    elevation: 4,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#10241B",
    letterSpacing: -0.3,
  },

  subtitle: {
    marginTop: 10,
    textAlign: "center",
    color: "#5B6B63",
    fontSize: 15,
    lineHeight: 22,
    paddingHorizontal: 20,
  },

  summaryCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 22,
    marginTop: 32,
    borderWidth: 1,
    borderColor: "#E9F3EE",
    shadowColor: "#0B3D26",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },

  summaryTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  summaryTitle: {
    color: "#5B6B63",
    fontSize: 12.5,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },

  summaryValue: {
    marginTop: 10,
    fontSize: 44,
    fontWeight: "800",
    color: "#0F7B4C",
  },

  summaryDivider: {
    height: 1,
    backgroundColor: "#EEF3F0",
    marginTop: 16,
    marginBottom: 14,
  },

  summaryText: {
    color: "#5B6B63",
    lineHeight: 21,
    fontSize: 14,
  },

  primaryButton: {
    marginTop: 32,
    width: "100%",
    height: 58,
    backgroundColor: "#0F7B4C",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    shadowColor: "#0F7B4C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },

  primaryText: {
    color: "#FFF",
    fontSize: 17,
    fontWeight: "700",
    marginLeft: 10,
  },

  secondaryButton: {
    marginTop: 14,
    width: "100%",
    height: 58,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#0F7B4C",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: "#FFF",
  },

  secondaryText: {
    color: "#0F7B4C",
    fontSize: 17,
    fontWeight: "700",
    marginLeft: 10,
  },
});