import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { storage } from "@/lib/storage";
import { getOrders, getProducts, getShops } from "@/services/agency";

function AnimatedStatCard({
  icon,
  iconColor,
  iconBg,
  value,
  label,
  delay,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  value: number;
  label: string;
  delay: number;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;
  const scale = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          friction: 7,
          tension: 60,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 7,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity,
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
      <LinearGradient
        colors={[iconBg, "#FFFFFF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.iconWrap}
      >
        <Ionicons name={icon} size={22} color={iconColor} />
      </LinearGradient>
      <Text style={styles.cardValue}>{value}</Text>
      <Text style={styles.cardLabel}>{label}</Text>
    </Animated.View>
  );
}

export default function AgencyDashboard() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [user, setUser] = useState<any>(null);

  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [shops, setShops] = useState<any[]>([]);

  // ----- Animation refs (visual only, no logic touched) -----
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const headerTranslateY = useRef(new Animated.Value(-16)).current;
  const glowPulse = useRef(new Animated.Value(0)).current;

  const greeting = useMemo(() => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";

    return "Good Evening";
  }, []);

  const deliveredCount = useMemo(
    () => orders.filter((o) => o.status === "Delivered").length,
    [orders]
  );

  const loadData = async (showLoader = true) => {
    try {
      if (showLoader) {
        setLoading(true);
      }

      const currentUser = await storage.getUser();

      if (!currentUser) {
        Alert.alert("Session Expired", "Please login again.");
        return;
      }

      setUser(currentUser);

      const [productsData, ordersData, shopsData] =
  await Promise.all([
    getProducts(),
    getOrders(),
    getShops(),
  ]);

      setProducts(productsData);
      setOrders(ordersData);
      setShops(shopsData);
    } catch (error) {
      Alert.alert("Error", "Unable to load dashboard.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadData(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();

      const interval = setInterval(() => {
        loadData(false);
      }, 15000);

      return () => clearInterval(interval);
    }, [])
  );

  useEffect(() => {
    if (!loading) {
      Animated.parallel([
        Animated.timing(headerOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(headerTranslateY, {
          toValue: 0,
          friction: 7,
          tension: 50,
          useNativeDriver: true,
        }),
      ]).start();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 2600,
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0,
          duration: 2600,
          useNativeDriver: true,
        }),
      ])
    ).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const glowScale = glowPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.15],
  });
  const glowOpacity = glowPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 0.9],
  });

  if (loading) {
    return (
      <LinearGradient
        colors={["#14231B", "#1F4A37", "#2E5E45"]}
        style={styles.loader}
      >
        <ActivityIndicator size="large" color="#F7F4EE" />
        <Text style={styles.loaderText}>Loading dashboard…</Text>
      </LinearGradient>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={["#2E5E45"]}
          tintColor="#2E5E45"
        />
      }
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View
        style={{
          opacity: headerOpacity,
          transform: [{ translateY: headerTranslateY }],
        }}
      >
        <LinearGradient
          colors={["#14231B", "#1F4A37", "#2E5E45", "#4C7A5E"]}
          locations={[0, 0.4, 0.75, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Animated.View
            style={[
              styles.headerGlow,
              { transform: [{ scale: glowScale }], opacity: glowOpacity },
            ]}
          />
          <View pointerEvents="none" style={styles.headerBlobSmall} />

          <Text style={styles.eyebrow}>AGENCY OVERVIEW</Text>

          <Text style={styles.greeting}>{greeting}</Text>

          <Text style={styles.username}>
            {user?.ownerName ?? user?.agencyName ?? "Agency"}
          </Text>

          {user?.agencyName ? (
            <Text style={styles.company}>{user.agencyName}</Text>
          ) : null}

          <Text style={styles.subtitle}>
            Manage your products, orders and business from one place.
          </Text>
        </LinearGradient>
      </Animated.View>

      <View style={styles.statsContainer}>
        <AnimatedStatCard
          icon="cube"
          iconColor="#2E5E45"
          iconBg="#EAF2ED"
          value={products.length}
          label="Products"
          delay={0}
        />

        <AnimatedStatCard
          icon="cart"
          iconColor="#B9762E"
          iconBg="#FBF1E4"
          value={orders.length}
          label="Orders"
          delay={90}
        />
      </View>

      <View style={styles.statsContainer}>
        <AnimatedStatCard
          icon="storefront"
          iconColor="#7A5B3E"
          iconBg="#F3ECE2"
          value={shops.length}
          label="Shops"
          delay={180}
        />

        <AnimatedStatCard
          icon="trending-up"
          iconColor="#4F5E3E"
          iconBg="#EFF1E3"
          value={deliveredCount}
          label="Delivered"
          delay={270}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F4EE",
  },

  scrollContent: {
    paddingBottom: 40,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loaderText: {
    marginTop: 12,
    color: "#DCE7DE",
    fontSize: 14,
    fontWeight: "600",
  },

  header: {
    paddingHorizontal: 24,
    paddingTop: 70,
    paddingBottom: 35,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: "hidden",
  },

  headerGlow: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(255,255,255,0.10)",
    top: -70,
    right: -50,
  },

  headerBlobSmall: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.07)",
    bottom: -30,
    left: -20,
  },

  eyebrow: {
    color: "#C7DACC",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.4,
  },

  greeting: {
    color: "#DCE7DE",
    fontSize: 16,
    fontWeight: "500",
    marginTop: 10,
  },

  username: {
    color: "#F7F4EE",
    fontSize: 28,
    fontWeight: "700",
    marginTop: 6,
    letterSpacing: -0.5,
  },

  company: {
    color: "#C7DACC",
    fontSize: 15,
    marginTop: 4,
  },

  subtitle: {
    color: "#DCE7DE",
    marginTop: 18,
    fontSize: 14,
    lineHeight: 21,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 20,
    gap: 14,
  },

  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#EAE3D6",
    shadowColor: "#171310",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },

  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  cardValue: {
    fontSize: 26,
    fontWeight: "700",
    color: "#171310",
    marginTop: 14,
  },

  cardLabel: {
    fontSize: 14,
    color: "#6B655D",
    marginTop: 4,
  },
});