import { useEffect, useRef } from "react";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import {
  Animated,
  Easing,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { storage } from "@/lib/storage";

export default function Index() {
  // ----- Animation refs (visual only, no logic touched) -----
  const badgeScale = useRef(new Animated.Value(0)).current;
  const badgeRotate = useRef(new Animated.Value(0)).current;
  const brandOpacity = useRef(new Animated.Value(0)).current;
  const brandTranslateY = useRef(new Animated.Value(14)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const trustOpacity = useRef(new Animated.Value(0)).current;
  const trustTranslateY = useRef(new Animated.Value(10)).current;

  const sheetTranslateY = useRef(new Animated.Value(60)).current;
  const sheetOpacity = useRef(new Animated.Value(0)).current;

  const agencyCardX = useRef(new Animated.Value(-80)).current;
  const agencyCardOpacity = useRef(new Animated.Value(0)).current;
  const groceryCardX = useRef(new Animated.Value(80)).current;
  const groceryCardOpacity = useRef(new Animated.Value(0)).current;

  const agencyScale = useRef(new Animated.Value(1)).current;
  const groceryScale = useRef(new Animated.Value(1)).current;

  const pulse1 = useRef(new Animated.Value(0)).current;
  const pulse2 = useRef(new Animated.Value(0)).current;

 useEffect(() => {
  const checkSession = async () => {
    const token = await storage.getToken();
    const user = await storage.getUser();

    if (!token || !user) {
      return;
    }

    if (user.role === "AGENCY") {
      router.replace("/(agency)");
      return;
    }

    if (user.role === "SHOP") {
      router.replace("/(grocery)");
      return;
    }
  };

  checkSession();

  Animated.sequence([
    Animated.spring(badgeScale, {
      toValue: 1,
      friction: 5,
      tension: 60,
      useNativeDriver: true,
    }),

    Animated.parallel([
      Animated.timing(brandOpacity, {
        toValue: 1,
        duration: 380,
        useNativeDriver: true,
      }),
      Animated.timing(brandTranslateY, {
        toValue: 0,
        duration: 380,
        useNativeDriver: true,
      }),
    ]),

    Animated.timing(taglineOpacity, {
      toValue: 1,
      duration: 320,
      useNativeDriver: true,
    }),

    Animated.parallel([
      Animated.timing(trustOpacity, {
        toValue: 1,
        duration: 320,
        useNativeDriver: true,
      }),
      Animated.timing(trustTranslateY, {
        toValue: 0,
        duration: 320,
        useNativeDriver: true,
      }),
    ]),

    Animated.parallel([
      Animated.timing(sheetOpacity, {
        toValue: 1,
        duration: 380,
        useNativeDriver: true,
      }),
      Animated.spring(sheetTranslateY, {
        toValue: 0,
        friction: 8,
        tension: 50,
        useNativeDriver: true,
      }),
    ]),

    Animated.stagger(120, [
      Animated.parallel([
        Animated.timing(agencyCardOpacity, {
          toValue: 1,
          duration: 320,
          useNativeDriver: true,
        }),
        Animated.spring(agencyCardX, {
          toValue: 0,
          friction: 7,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),

      Animated.parallel([
        Animated.timing(groceryCardOpacity, {
          toValue: 1,
          duration: 320,
          useNativeDriver: true,
        }),
        Animated.spring(groceryCardX, {
          toValue: 0,
          friction: 7,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
    ]),
  ]).start();

  Animated.loop(
    Animated.sequence([
      Animated.timing(badgeRotate, {
        toValue: 1,
        duration: 2400,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
      Animated.timing(badgeRotate, {
        toValue: 0,
        duration: 2400,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
    ])
  ).start();

  Animated.loop(
    Animated.sequence([
      Animated.timing(pulse1, {
        toValue: 1,
        duration: 2800,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(pulse1, {
        toValue: 0,
        duration: 2800,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ])
  ).start();

  Animated.loop(
    Animated.sequence([
      Animated.timing(pulse2, {
        toValue: 1,
        duration: 3400,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(pulse2, {
        toValue: 0,
        duration: 3400,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ])
  ).start();
}, []);

  const badgeRotateInterpolate = badgeRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["-8deg", "8deg"],
  });

  const pulse1Scale = pulse1.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.15],
  });
  const pulse2Scale = pulse2.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.2],
  });

  const pressIn = (val: Animated.Value) =>
    Animated.spring(val, { toValue: 0.96, useNativeDriver: true }).start();
  const pressOut = (val: Animated.Value) =>
    Animated.spring(val, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      {/* Top gradient hero — now a vivid multi-stop gradient */}
      <LinearGradient
        colors={["#0F172A", "#134E4A", "#15803D", "#22C55E"]}
        locations={[0, 0.35, 0.7, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        {/* Decorative shapes */}
        <Animated.View
          style={[
            styles.decorCircleLarge,
            { transform: [{ scale: pulse1Scale }] },
          ]}
        />
        <Animated.View
          style={[
            styles.decorCircleSmall,
            { transform: [{ scale: pulse2Scale }] },
          ]}
        />
        <View style={styles.decorRing} />
        <View style={styles.decorDotGrid}>
          {Array.from({ length: 12 }).map((_, i) => (
            <View key={i} style={styles.decorDot} />
          ))}
        </View>

        <SafeAreaView style={styles.heroSafe}>
          <Animated.View
            style={[
              styles.logoBadge,
              {
                transform: [
                  { scale: badgeScale },
                  { rotate: badgeRotateInterpolate },
                ],
              },
            ]}
          >
            <MaterialCommunityIcons
              name="cart-variant"
              size={34}
              color="#22C55E"
            />
          </Animated.View>

          <Animated.Text
            style={[
              styles.brand,
              {
                opacity: brandOpacity,
                transform: [{ translateY: brandTranslateY }],
              },
            ]}
          >
            Grocery<Text style={{ color: "#4ADE80" }}> +</Text>
          </Animated.Text>

          <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
            Connecting Agencies & Grocery Shops
          </Animated.Text>

          {/* Trust indicator row */}
          <Animated.View
            style={[
              styles.trustRow,
              {
                opacity: trustOpacity,
                transform: [{ translateY: trustTranslateY }],
              },
            ]}
          >
            <View style={styles.trustItem}>
              <Ionicons
                name="shield-checkmark"
                size={13}
                color="#4ADE80"
              />
              <Text style={styles.trustText}>Verified Network</Text>
            </View>
            <View style={styles.trustDivider} />
            <View style={styles.trustItem}>
              <Ionicons name="flash" size={13} color="#4ADE80" />
              <Text style={styles.trustText}>Fast Onboarding</Text>
            </View>
          </Animated.View>
        </SafeAreaView>
      </LinearGradient>

      {/* Bottom action sheet */}
      <Animated.View
        style={[
          styles.sheet,
          {
            opacity: sheetOpacity,
            transform: [{ translateY: sheetTranslateY }],
          },
        ]}
      >
        <View style={styles.sheetHandle} />

        <Text style={styles.sheetTitle}>Get Started</Text>
        <Text style={styles.sheetSubtitle}>
          Choose how you'd like to continue
        </Text>

        {/* Agency card */}
        <Animated.View
          style={{
            opacity: agencyCardOpacity,
            transform: [{ translateX: agencyCardX }, { scale: agencyScale }],
          }}
        >
          <Pressable
            onPress={() => router.push("/(auth)/agency-login")}
            onPressIn={() => pressIn(agencyScale)}
            onPressOut={() => pressOut(agencyScale)}
            style={({ pressed }) => [
              styles.card,
              styles.agencyCard,
              pressed && styles.cardPressed,
            ]}
          >
            <LinearGradient
              colors={["#DBEAFE", "#BFDBFE"]}
              style={styles.iconCircle}
            >
              <Ionicons name="business" size={26} color="#2563EB" />
            </LinearGradient>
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
        </Animated.View>

        {/* Grocery Shop card */}
        <Animated.View
          style={{
            opacity: groceryCardOpacity,
            transform: [
              { translateX: groceryCardX },
              { scale: groceryScale },
            ],
          }}
        >
          <Pressable
            onPress={() => router.push("/(auth)/grocery-login")}
            onPressIn={() => pressIn(groceryScale)}
            onPressOut={() => pressOut(groceryScale)}
            style={({ pressed }) => [
              styles.card,
              styles.groceryCard,
              pressed && styles.cardPressed,
            ]}
          >
            <LinearGradient
              colors={["#DCFCE7", "#BBF7D0"]}
              style={styles.iconCircle}
            >
              <MaterialCommunityIcons
                name="storefront"
                size={26}
                color="#16A34A"
              />
            </LinearGradient>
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
        </Animated.View>

        <View style={styles.footerRow}>
          <Ionicons name="lock-closed" size={12} color="#94A3B8" />
          <Text style={styles.footerNote}>
            By continuing, you agree to our Terms & Privacy Policy
          </Text>
        </View>
      </Animated.View>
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
    backgroundColor: "rgba(74,222,128,0.16)",
    top: -80,
    right: -60,
  },
  decorCircleSmall: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(96,165,250,0.18)",
    bottom: -40,
    left: -30,
  },
  decorRing: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.10)",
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
    backgroundColor: "rgba(255,255,255,0.3)",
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
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  brand: {
    fontSize: 34,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 14,
    color: "#E2E8F0",
    marginTop: 6,
    textAlign: "center",
  },

  trustRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    backgroundColor: "rgba(255,255,255,0.10)",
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
    color: "#F1F5F9",
    fontWeight: "600",
  },
  trustDivider: {
    width: 1,
    height: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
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