import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";

import { router } from "expo-router";


import {
  getDashboard,
  getFrequentlyBought,
} from "@/services/shop";

import { addToCart } from "@/services/cart";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [user, setUser] = useState<any>(null);
 const [dashboard, setDashboard] = useState<any>(null);
const [
  frequentlyBought,
  setFrequentlyBought,
] = useState<any[]>([]);

const [
  addingId,
  setAddingId,
] = useState("");
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 17
      ? "Good Afternoon"
      : "Good Evening";

  const loadDashboard = async (
  showLoader = true,
) => {
  try {
    if (showLoader) {
      setLoading(true);
    }

   const [
  dashboardData,
  frequentData,
] = await Promise.all([
  getDashboard(),
  getFrequentlyBought(),
]);

setDashboard(dashboardData);

setUser(
  dashboardData.shop,
);

setFrequentlyBought(
  frequentData,
);
  } catch (error) {
    console.log(error);

    Alert.alert(
      "Error",
      "Unable to load dashboard.",
    );
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
};

  const onRefresh = async () => {
    setRefreshing(true);

    await loadDashboard(false);
  };

  async function addProduct(
  productId: string,
) {
  try {
    setAddingId(productId);

    await addToCart(
      productId,
      1,
    );

    Alert.alert(
      "Success",
      "Product added to cart successfully!",
      [
        {
          text: "Continue Shopping",
          style: "cancel",
        },
        {
          text: "View Cart",
          onPress: () =>
            router.push("/cart"),
        },
      ],
    );

    await loadDashboard(false);
  } catch (e) {
    console.log(e);

    Alert.alert(
      "Error",
      "Unable to add product.",
    );
  } finally {
    setAddingId("");
  }
}

  useFocusEffect(
    useCallback(() => {
      loadDashboard();

      const interval = setInterval(() => {
        loadDashboard(false);
      }, 15000);

      return () => clearInterval(interval);
    }, [])
  );

  

  const shopDisplayName = user?.shopName ?? user?.ownerName ?? "Grocery Shop";
  const initials = shopDisplayName
    .split(" ")
    .map((w: string) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const stats = dashboard?.stats;

const pendingCount = stats?.pendingOrders ?? 0;
const deliveredCount = stats?.deliveredOrders ?? 0;

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0E9F6E" />
        <Text style={styles.loaderText}>Loading your dashboard…</Text>
      </View>
    );
  }

const statCards = [
  {
    key: "agencies",
    icon: "business-outline" as const,
    value: stats?.totalAgencies ?? 0,
label: "Total Agencies",
    tint: "#0E9F6E",
    tintSoft: "#E3F9EE",
  },
  {
    key: "orders",
    icon: "receipt-outline" as const,
    value: stats?.totalOrders ?? 0,
    label: "Orders",
    tint: "#0D9488",
    tintSoft: "#E1F6F3",
  },
  {
    key: "pending",
    icon: "time-outline" as const,
    value: pendingCount,
    label: "Pending",
    tint: "#B8860B",
    tintSoft: "#FBF3DE",
  },
  {
    key: "delivered",
    icon: "checkmark-done-outline" as const,
    value: deliveredCount,
    label: "Delivered",
    tint: "#15803D",
    tintSoft: "#E7F7EC",
  },
];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#0E9F6E"
        />
      }
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.shopName} numberOfLines={1}>
              {shopDisplayName}
            </Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials || "S"}</Text>
          </View>
        </View>

        <View style={styles.welcomePill}>
          <Ionicons name="sparkles-outline" size={14} color="#0B7A56" />
          <Text style={styles.welcomePillText}>Welcome back</Text>
        </View>
      </View>

      {/* Stats grid */}
      <View style={styles.statsGrid}>
        {statCards.map((stat) => (
          <View key={stat.key} style={styles.card}>
            <View
              style={[
                styles.iconBadge,
                { backgroundColor: stat.tintSoft },
              ]}
            >
              <Ionicons name={stat.icon} size={22} color={stat.tint} />
            </View>

            <Text style={styles.cardValue}>{stat.value}</Text>
            <Text style={styles.cardLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Frequently bought */}
      <View style={styles.sectionWrap}>
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionIconBadge}>
            <Ionicons name="flame" size={16} color="#0E9F6E" />
          </View>
          <Text style={styles.sectionTitle}>Frequently Bought</Text>
        </View>

        {frequentlyBought.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconWrap}>
              <Ionicons name="cube-outline" size={40} color="#8FBFA8" />
            </View>
            <Text style={styles.emptyText}>No purchase history yet.</Text>
          </View>
        ) : (
          frequentlyBought.map((item) => (
            <View key={item.id} style={styles.productCard}>
              <Image
                source={{ uri: item.image }}
                style={styles.productImage}
              />

              <View style={styles.productInfo}>
                <Text style={styles.productName} numberOfLines={1}>
                  {item.name}
                </Text>

                <Text style={styles.productPrice}>₹{item.price}</Text>

                <View style={styles.orderedBadge}>
                  <Ionicons
                    name="repeat-outline"
                    size={11}
                    color="#0B7A56"
                  />
                  <Text style={styles.orderedBadgeText}>
                    Ordered {item.orderedCount} times
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.addButton}
                activeOpacity={0.85}
                onPress={() => addProduct(item.id)}
              >
                {addingId === item.id ? (
                  <ActivityIndicator color="#FFF" size="small" />
                ) : (
                  <Ionicons name="add" size={22} color="#FFF" />
                )}
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4FBF6",
  },

  scrollContent: {
    paddingBottom: 40,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4FBF6",
    gap: 12,
  },

  loaderText: {
    color: "#5C7A6C",
    fontSize: 14,
    fontWeight: "500",
  },

  header: {
    backgroundColor: "#FFFFFF",
    paddingTop: 64,
    paddingBottom: 28,
    paddingHorizontal: 22,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#0B4D33",
    shadowOpacity: 0.07,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },

  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  greeting: {
    color: "#6B8577",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.2,
  },

  shopName: {
    color: "#0B3B29",
    fontSize: 26,
    fontWeight: "800",
    marginTop: 4,
    letterSpacing: -0.3,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#0E9F6E",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
    shadowColor: "#0E9F6E",
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },

  welcomePill: {
    marginTop: 16,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#E3F9EE",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  welcomePillText: {
    color: "#0B7A56",
    fontSize: 12,
    fontWeight: "700",
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 22,
    gap: 14,
  },

  card: {
    width: "47%",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#EAF6EF",
    shadowColor: "#0B4D33",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },

  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  cardValue: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0B3B29",
  },

  cardLabel: {
    marginTop: 2,
    color: "#6B8577",
    fontSize: 13,
    fontWeight: "500",
  },

  sectionWrap: {
    paddingHorizontal: 20,
    marginTop: 30,
  },

  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },

  sectionIconBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#E3F9EE",
    alignItems: "center",
    justifyContent: "center",
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#0B3B29",
    letterSpacing: -0.2,
  },

  emptyState: {
    backgroundColor: "#FFFFFF",
    padding: 28,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EAF6EF",
  },

  emptyIconWrap: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#F0FAF4",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },

  emptyText: {
    marginTop: 10,
    color: "#6B8577",
    fontSize: 14,
    fontWeight: "500",
  },

  productCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 14,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EAF6EF",
    shadowColor: "#0B4D33",
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },

  productImage: {
    width: 62,
    height: 62,
    borderRadius: 14,
    backgroundColor: "#F0FAF4",
  },

  productInfo: {
    flex: 1,
    marginLeft: 14,
  },

  productName: {
    fontWeight: "700",
    fontSize: 16,
    color: "#0B3B29",
  },

  productPrice: {
    color: "#5C7A6C",
    marginTop: 3,
    fontSize: 14,
    fontWeight: "600",
  },

  orderedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 6,
    alignSelf: "flex-start",
    backgroundColor: "#E3F9EE",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },

  orderedBadgeText: {
    color: "#0B7A56",
    fontSize: 11,
    fontWeight: "700",
  },

  addButton: {
    backgroundColor: "#0E9F6E",
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
    shadowColor: "#0E9F6E",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
});