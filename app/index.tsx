import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      {/* Top gradient hero */}
      <LinearGradient
        colors={["#0F172A", "#1E293B"]}
        style={styles.hero}
      >
        {/* Decorative shapes */}
        <View style={styles.decorCircleLarge} />
        <View style={styles.decorCircleSmall} />
        <View style={styles.decorRing} />
        <View style={styles.decorDotGrid}>
          {Array.from({ length: 12 }).map((_, i) => (
            <View key={i} style={styles.decorDot} />
          ))}
        </View>

        <SafeAreaView style={styles.heroSafe}>
          <View style={styles.logoBadge}>
            <MaterialCommunityIcons
              name="cart-variant"
              size={34}
              color="#22C55E"
            />
          </View>

          <Text style={styles.brand}>
            Grocery<Text style={{ color: "#22C55E" }}> +</Text>
          </Text>

          <Text style={styles.tagline}>
            Connecting Agencies & Grocery Shops
          </Text>

          {/* Trust indicator row */}
          <View style={styles.trustRow}>
            <View style={styles.trustItem}>
              <Ionicons
                name="shield-checkmark"
                size={13}
                color="#22C55E"
              />
              <Text style={styles.trustText}>Verified Network</Text>
            </View>
            <View style={styles.trustDivider} />
            <View style={styles.trustItem}>
              <Ionicons name="flash" size={13} color="#22C55E" />
              <Text style={styles.trustText}>Fast Onboarding</Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {/* Bottom action sheet */}
      <View style={styles.sheet}>
        <View style={styles.sheetHandle} />

        <Text style={styles.sheetTitle}>Get Started</Text>
        <Text style={styles.sheetSubtitle}>
          Choose how you'd like to continue
        </Text>

        {/* Agency card */}
        <Pressable
          onPress={() => router.push("/(auth)/agency-login")}
          style={({ pressed }) => [
            styles.card,
            styles.agencyCard,
            pressed && styles.cardPressed,
          ]}
        >
          <View style={[styles.iconCircle, { backgroundColor: "#DBEAFE" }]}>
            <Ionicons name="business" size={26} color="#2563EB" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Continue as Agency</Text>
            <Text style={styles.cardSubtitle}>
              Manage supply & distribution
            </Text>
          </View>
          <View style={styles.chevronCircle}>
            <Ionicons name="chevron-forward" size={18} color="#2563EB" />
          </View>
        </Pressable>

        {/* Grocery Shop card */}
        <Pressable
          onPress={() => router.push("/(auth)/grocery-login")}
          style={({ pressed }) => [
            styles.card,
            styles.groceryCard,
            pressed && styles.cardPressed,
          ]}
        >
          <View style={[styles.iconCircle, { backgroundColor: "#DCFCE7" }]}>
            <MaterialCommunityIcons
              name="storefront"
              size={26}
              color="#16A34A"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Continue as Grocery Shop</Text>
            <Text style={styles.cardSubtitle}>
              Order stock & track deliveries
            </Text>
          </View>
          <View style={[styles.chevronCircle, { backgroundColor: "#DCFCE7" }]}>
            <Ionicons name="chevron-forward" size={18} color="#16A34A" />
          </View>
        </Pressable>

        <View style={styles.footerRow}>
          <Ionicons name="lock-closed" size={12} color="#94A3B8" />
          <Text style={styles.footerNote}>
            By continuing, you agree to our Terms & Privacy Policy
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#fff",
  },
  hero: {
    height: "44%",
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
    top: 40,
    left: 24,
  },
  decorDotGrid: {
    position: "absolute",
    top: 34,
    right: 28,
    width: 52,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  decorDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.25)",
  },

  heroSafe: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logoBadge: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: "rgba(34,197,94,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  brand: {
    fontSize: 34,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 14,
    color: "#94A3B8",
    marginTop: 6,
    textAlign: "center",
  },

  trustRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  trustItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  trustText: {
    fontSize: 11.5,
    color: "#CBD5E1",
    fontWeight: "600",
  },
  trustDivider: {
    width: 1,
    height: 12,
    backgroundColor: "rgba(255,255,255,0.15)",
    marginHorizontal: 12,
  },

  sheet: {
    flex: 1,
    marginTop: -28,
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 14,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 8,
  },
  sheetHandle: {
    alignSelf: "center",
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E2E8F0",
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
  },
  sheetSubtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
    marginBottom: 26,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  agencyCard: {},
  groceryCard: {},
  cardPressed: {
    backgroundColor: "#F1F5F9",
    transform: [{ scale: 0.98 }],
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
  },
  cardSubtitle: {
    fontSize: 12.5,
    color: "#64748B",
    marginTop: 2,
  },
  chevronCircle: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    marginTop: "auto",
    marginBottom: 24,
  },
  footerNote: {
    textAlign: "center",
    fontSize: 12,
    color: "#94A3B8",
  },
});