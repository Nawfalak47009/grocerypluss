import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";

import { getOrders } from "@/services/shop";

const FILTERS = [
  "ALL",
  "PENDING",
  "ACCEPTED",
  "SCHEDULED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

export default function Orders() {
  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [orders, setOrders] =
    useState<any[]>([]);

  const [selected, setSelected] =
    useState("ALL");

  const [search, setSearch] =
    useState("");

  async function loadOrders(showLoader = true) {
    try {
      if (showLoader) {
        setLoading(true);
      }

      const data =
        await getOrders();

      setOrders(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  // Refetches every time this screen comes into focus (e.g. right after
  // placing an order and navigating back), so new orders show up immediately.
  useFocusEffect(
    useCallback(() => {
      loadOrders(orders.length === 0);
    }, []),
  );

  const filtered = useMemo(() => {
    const byStatus =
      selected === "ALL"
        ? orders
        : orders.filter(
            (order) =>
              order.status ===
              selected,
          );

    const query = search.trim().toLowerCase();

    if (!query) {
      return byStatus;
    }

    return byStatus.filter((order) => {
      const orderNo = order.id?.slice(0, 8).toLowerCase() ?? "";
      const agencyName = (order.agencyName ?? "").toLowerCase();

      return (
        orderNo.includes(query) ||
        agencyName.includes(query)
      );
    });
  }, [orders, selected, search]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#0E9F6E"
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      refreshControl={
        <RefreshControl
          refreshing={
            refreshing
          }
          tintColor="#0E9F6E"
          onRefresh={() => {
            setRefreshing(true);
            loadOrders(false);
          }}
        />
      }
    >
      <Text style={styles.heading}>
        My Orders
      </Text>

      <Text style={styles.subtitle}>
        Track your purchases
      </Text>

      <View style={styles.searchBar}>
        <Ionicons
          name="search"
          size={18}
          color="#6B8577"
        />

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search by order # or agency"
          placeholderTextColor="#94A3A0"
          style={styles.searchInput}
          returnKeyType="search"
        />

        {search.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearch("")}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name="close-circle"
              size={18}
              color="#A6B3AC"
            />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={
          false
        }
        style={styles.filterScroll}
      >
        {FILTERS.map((item) => {
          const active =
            item === selected;

          return (
            <TouchableOpacity
              key={item}
              activeOpacity={0.85}
              onPress={() =>
                setSelected(item)
              }
              style={[
                styles.filter,
                active &&
                  styles.filterActive,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  active &&
                    styles.filterTextActive,
                ]}
              >
                {item.replaceAll(
                  "_",
                  " ",
                )}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.resultsRow}>
        <Text style={styles.resultsText}>
          {filtered.length} {filtered.length === 1 ? "order" : "orders"}
        </Text>
      </View>

      {filtered.length === 0 && (
        <View style={styles.empty}>
          <View style={styles.emptyIconWrap}>
            <Ionicons
              name={search ? "search-outline" : "receipt-outline"}
              size={56}
              color="#8FBFA8"
            />
          </View>

          <Text
            style={styles.emptyTitle}
          >
            {search ? "No Matches" : "No Orders"}
          </Text>

          <Text
            style={styles.emptyText}
          >
            {search
              ? "Try a different order number or agency name."
              : "Your placed orders will appear here."}
          </Text>
        </View>
      )}

      {filtered.map((order, index) => (
        <TouchableOpacity
          key={order.id}
          activeOpacity={0.9}
          style={styles.card}
          onPress={() =>
           router.push({
  pathname: "/orders/[id]",
  params: {
    id: order.id,
  },
})
          }
        >
          <View
            style={
              styles.cardHeader
            }
          >
            <View style={styles.cardHeaderLeft}>
              <View style={styles.snoBadge}>
                <Text style={styles.snoText}>
                  {index + 1}
                </Text>
              </View>

              <View>
                <Text
                  style={
                    styles.orderNo
                  }
                >
                  #{order.id.slice(
                    0,
                    8,
                  )}
                </Text>

                <Text
                  style={
                    styles.agency
                  }
                >
                  {order.agencyName ??
                    "Agency"}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.badge,
                badgeStyle(
                  order.status,
                ),
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  badgeTextStyle(
                    order.status,
                  ),
                ]}
              >
                {order.status.replaceAll(
                  "_",
                  " ",
                )}
              </Text>
            </View>
          </View>

          <View
            style={
              styles.divider
            }
          />

          <View
            style={
              styles.bottom
            }
          >
            <View>
  <View style={styles.dateRow}>
    <Ionicons
      name="calendar-outline"
      size={14}
      color="#6B8577"
    />
    <Text style={styles.date}>
      Ordered:{" "}
      {new Date(
        order.createdAt,
      ).toLocaleDateString()}
    </Text>
  </View>

  {order.scheduledDate && (
    <View
      style={[
        styles.dateRow,
        {
          marginTop: 6,
        },
      ]}
    >
      <Ionicons
        name="time-outline"
        size={14}
        color="#16A34A"
      />
      <Text
        style={{
          color: "#16A34A",
          fontWeight: "700",
        }}
      >
        Delivery:{" "}
        {new Date(
          order.scheduledDate,
        ).toLocaleDateString()}
      </Text>
    </View>
  )}
</View>
            <Text
              style={
                styles.total
              }
            >
              ₹
              {order.totalAmount ??
                0}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

function badgeStyle(
  status: string,
) {
  switch (status) {
    case "DELIVERED":
      return {
        backgroundColor:
          "#E3F9EE",
      };

    case "OUT_FOR_DELIVERY":
      return {
        backgroundColor:
          "#E1F0FE",
      };

    case "ACCEPTED":
      return {
        backgroundColor:
          "#EAF3FF",
      };

    case "SCHEDULED":
      return {
        backgroundColor:
          "#FBF3DE",
      };

    default:
      return {
        backgroundColor:
          "#F1F5F3",
      };
  }
}

function badgeTextStyle(
  status: string,
) {
  switch (status) {
    case "DELIVERED":
      return { color: "#0B7A56" };

    case "OUT_FOR_DELIVERY":
      return { color: "#1D6FBF" };

    case "ACCEPTED":
      return { color: "#3454A6" };

    case "SCHEDULED":
      return { color: "#9A6B08" };

    default:
      return { color: "#5C7A6C" };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      "#F4FBF6",
  },

  scrollContent: {
    padding: 18,
    paddingBottom: 40,
  },

  loader: {
    flex: 1,
    justifyContent:
      "center",
    alignItems:
      "center",
    backgroundColor:
      "#F4FBF6",
  },

  heading: {
    marginTop: 55,
    fontSize: 30,
    fontWeight: "800",
    color: "#0B3B29",
    letterSpacing: -0.3,
  },

  subtitle: {
    color: "#6B8577",
    marginTop: 4,
    fontSize: 14,
    fontWeight: "500",
  },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#FFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#E1EEE6",
    shadowColor: "#0B4D33",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
  },

  searchInput: {
    flex: 1,
    fontSize: 14.5,
    color: "#0B3B29",
    fontWeight: "500",
  },

  filterScroll: {
    marginTop: 16,
  },

  resultsRow: {
    marginTop: 2,
    marginBottom: 12,
  },

  resultsText: {
    color: "#8CA69A",
    fontSize: 12.5,
    fontWeight: "700",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },

  filter: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor:
      "#FFF",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#EAF6EF",
  },

  filterActive: {
    backgroundColor:
      "#0E9F6E",
    borderColor: "#0E9F6E",
    shadowColor: "#0E9F6E",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  filterText: {
    fontWeight: "700",
    color: "#4A6357",
    fontSize: 13,
  },

  filterTextActive: {
    color: "#FFF",
  },

  card: {
    backgroundColor:
      "#FFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor:
      "#EAF6EF",
    shadowColor: "#0B4D33",
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "flex-start",
  },

  cardHeaderLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
    flex: 1,
    gap: 12,
  },

  snoBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#0B3B29",
    alignItems: "center",
    justifyContent: "center",
  },

  snoText: {
    color: "#FFF",
    fontWeight: "800",
    fontSize: 12.5,
  },

  orderNo: {
    fontWeight: "800",
    fontSize: 17,
    color: "#0B3B29",
    fontVariant: ["tabular-nums"],
  },

  agency: {
    color: "#6B8577",
    marginTop: 4,
    fontSize: 13,
    fontWeight: "500",
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
  },

  badgeText: {
    fontWeight: "700",
    fontSize: 11,
  },

  divider: {
    height: 1,
    backgroundColor:
      "#EFF6F1",
    marginVertical: 16,
  },

  bottom: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  date: {
    color: "#6B8577",
    fontSize: 13,
    fontWeight: "500",
  },

  total: {
    fontWeight: "800",
    fontSize: 18,
    color: "#0E9F6E",
  },

  empty: {
    marginTop: 60,
    alignItems: "center",
  },

  emptyIconWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#EAF6EF",
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    marginTop: 20,
    fontWeight: "800",
    fontSize: 20,
    color: "#0B3B29",
  },

  emptyText: {
    marginTop: 8,
    color: "#6B8577",
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: 30,
  },
});