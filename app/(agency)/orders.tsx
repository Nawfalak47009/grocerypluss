import { useCallback, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

import { Platform } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { storage } from "@/lib/storage";

import { router, useFocusEffect } from "expo-router";

import {
  getOrders,
  updateOrder,
} from "@/services/agency";

export default function OrdersScreen() {
  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [orders, setOrders] =
    useState<any[]>([]);

    const [showDatePicker, setShowDatePicker] =
  useState(false);

const [selectedOrderId, setSelectedOrderId] =
  useState("");

const [selectedDate, setSelectedDate] =
  useState(new Date());

  const fetchOrders =
    async () => {
      try {
        const user =
  await storage.getUser();

if (!user) {
  setLoading(false);
  return;
}

        // getOrders does not accept parameters; fetch all orders
        const data = await getOrders();

        setOrders(data);
      } catch (error) {
        console.log(
          "ORDERS ERROR:",
          error,
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };

  // Refresh whenever the screen regains focus (e.g. coming back from the
  // order details screen), and keep polling every 15s while it's focused.
  useFocusEffect(
    useCallback(() => {
      fetchOrders();

      const interval = setInterval(() => {
        fetchOrders();
      }, 15000);

      return () => clearInterval(interval);
    }, []),
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchOrders();
  };

  const handleUpdate =
    async (
      id: string,
      status: string,
    ) => {
      try {
        await updateOrder(
          id,
          {
            status,
          },
        );

        fetchOrders();
      } catch (error) {
        console.log(error);
      }
    };


    const scheduleDelivery = async (
  event: any,
  date?: Date,
) => {
  setShowDatePicker(false);

  // User cancelled the picker
  if (event.type === "dismissed") {
    return;
  }

  // Safety
  if (!date) {
    return;
  }

  try {
    await updateOrder(
      selectedOrderId,
      {
        status: "SCHEDULED",
        scheduledDate: date.toISOString(),
      },
    );

    setSelectedDate(date);

    fetchOrders();
  } catch (err) {
    console.log(err);
  }
};

  const getNextStatus =
    (
      status: string,
    ) => {
      switch (
        status
      ) {
        case "PENDING":
          return {
            label:
              "Accept Order",
            value:
              "ACCEPTED",
          };

       case "ACCEPTED":
  return {
    label: "Schedule Delivery",
    value: "SCHEDULED",
  };

case "SCHEDULED":
  return {
    label: "Out For Delivery",
    value: "OUT_FOR_DELIVERY",
  };

        case "OUT_FOR_DELIVERY":
          return {
            label:
              "Mark Delivered",
            value:
              "DELIVERED",
          };

        default:
          return null;
      }
    };

  const getBadgeColors = (status: string) => {
    switch (status) {
      case "PENDING":
        return { bg: "#FDF1D6", text: "#92650B" };
      case "ACCEPTED":
        return { bg: "#DCE9FE", text: "#1D4ED8" };
      case "OUT_FOR_DELIVERY":
        return { bg: "#FBE6C4", text: "#B45309" };
      case "DELIVERED":
        return { bg: "#DFF1E4", text: "#1F4D3A" };
      default:
        return { bg: "#EFECE2", text: "#5C5847" };
    }
  };

  if (loading) {
    return (
      <View
        style={
          styles.loader
        }
      >
        <ActivityIndicator
          size="large"
          color="#1F4D3A"
        />
      </View>
    );
  }

  return (
    <View
      style={
        styles.container
      }
    >
      <Text style={styles.eyebrow}>
        AGENCY · ORDERS
      </Text>

      <Text
        style={
          styles.heading
        }
      >
        Orders
      </Text>

      <Text
        style={
          styles.subtitle
        }
      >
        Manage grocery
        shop orders
      </Text>

      <FlatList
        data={orders}
        keyExtractor={(
          item,
        ) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#1F4D3A"
          />
        }
       renderItem={({ item }) => {
  const action = getNextStatus(item.status);
  const badgeColors = getBadgeColors(item.status);

  return (
    <View style={styles.card}>
      <View style={styles.cardTopRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.shop}>
            {item.shop?.shopName}
          </Text>

          <Text style={styles.owner}>
            {item.shop?.ownerName}
          </Text>

          <Text style={styles.phone}>
            {item.shop?.phone}
          </Text>

          <Text
            style={styles.address}
            numberOfLines={2}
          >
            {item.shop?.address}
          </Text>
        </View>

        <View
          style={[
            styles.badge,
            { backgroundColor: badgeColors.bg },
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              { color: badgeColors.text },
            ]}
          >
            {item.status.replaceAll(
              "_",
              " ",
            )}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>
          Order
        </Text>

        <Text style={styles.infoValue}>
          {item.orderNumber ??
            item.id.substring(0, 8)}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>
          Items
        </Text>

        <Text style={styles.infoValue}>
          {item.totalItems}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>
          Total
        </Text>

        <Text
          style={styles.infoValueStrong}
        >
          ₹{item.totalAmount}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>
          Ordered
        </Text>

        <Text style={styles.infoValue}>
          {new Date(
            item.createdAt,
          ).toLocaleDateString()}
        </Text>
      </View>

      {item.scheduledDate && (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>
      Delivery
    </Text>

    <Text style={styles.scheduleText}>
      {new Date(
        item.scheduledDate,
      ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}

      {" • "}

      {new Date(
        item.scheduledDate,
      ).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })}
    </Text>
  </View>
)}

      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={[
            styles.detailsBtn,
            !action && { flex: 1 },
          ]}
          activeOpacity={0.85}
          onPress={() =>
            router.push({
              pathname:
                "/orders/[id]",
              params: {
                id: item.id,
              },
            })
          }
        >
          <Text
            style={styles.detailsText}
          >
            View Details
          </Text>
        </TouchableOpacity>

        {action && (
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.85}
            onPress={() => {
  if (
    action.value ===
    "SCHEDULED"
  ) {
    setSelectedOrderId(item.id);

// Reset picker to today's date every time
setSelectedDate(new Date());

setShowDatePicker(true);
    return;
  }

  handleUpdate(
    item.id,
    action.value,
  );
}}
          >
            <Text
              style={styles.buttonText}
            >
              {action.label}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}}
        ListEmptyComponent={() => (
          <View
            style={
              styles.empty
            }
          >
            <View style={styles.emptyIconWrap}>
              <Ionicons
                name="cart-outline"
                size={54}
                color="#1F4D3A"
              />
            </View>

            <Text
              style={
                styles.emptyText
              }
            >
              No Orders
              Yet
            </Text>

            <Text style={styles.emptySubtext}>
              New orders from shops will show up here.
            </Text>
          </View>
        )}
      />
      {showDatePicker && (
  <DateTimePicker
    value={selectedDate}
    mode="date"
    minimumDate={
      new Date()
    }
    display={
      Platform.OS === "ios"
        ? "inline"
        : "default"
    }
    onChange={
      scheduleDelivery
    }
  />
)}
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F5F1EA",
      paddingHorizontal: 20,
    },

    loader: {
      flex: 1,
      justifyContent:
        "center",
      alignItems:
        "center",
      backgroundColor: "#F5F1EA",
    },

    eyebrow: {
      marginTop: 58,
      fontSize: 12,
      fontWeight: "800",
      color: "#1F4D3A",
      letterSpacing: 1.4,
    },

    heading: {
      fontSize: 34,
      fontWeight:
        "800",
      color: "#17140F",
      marginTop: 6,
      letterSpacing: -0.4,
    },

    subtitle: {
      color:
        "#8A8578",
      marginTop: 6,
      marginBottom: 20,
      fontSize: 14.5,
    },

    scheduleText: {
  color: "#15803D",
  fontWeight: "700",
  fontSize: 13.5,
},

    listContent: {
      paddingBottom: 40,
    },

    card: {
      backgroundColor:
        "#FFF",

      padding: 20,

      borderRadius: 24,

      marginBottom: 16,

      borderWidth: 1,
      borderColor: "#EFEAE0",

      shadowColor: "#17140F",
      shadowOpacity: 0.05,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 6 },
      elevation: 2,
    },

    cardTopRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },

    shop: {
      fontWeight:
        "800",
      fontSize: 16.5,
      color: "#17140F",
    },

    owner: {
  color: "#5C5847",
  marginTop: 3,
  fontSize: 13.5,
},

phone: {
  color: "#1F4D3A",
  marginTop: 5,
  fontSize: 13.5,
  fontWeight: "700",
},

address: {
  color: "#8A8578",
  marginTop: 5,
  fontSize: 13,
  lineHeight: 18,
},

badge: {
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 20,
  marginLeft: 10,
},

badgeText: {
  fontWeight: "800",
  fontSize: 11,
},

divider: {
  height: 1,
  backgroundColor: "#EFEAE0",
  marginVertical: 16,
},

infoRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 10,
},

infoLabel: {
  color: "#8A8578",
  fontSize: 13.5,
  fontWeight: "500",
},

infoValue: {
  color: "#17140F",
  fontSize: 13.5,
  fontWeight: "600",
},

infoValueStrong: {
  color: "#1F4D3A",
  fontWeight: "800",
  fontSize: 15,
},

actionsRow: {
  flexDirection: "row",
  gap: 10,
  marginTop: 8,
},

detailsBtn: {
  flex: 1,
  borderWidth: 1.5,
  borderColor: "#1F4D3A",
  paddingVertical: 13,
  borderRadius: 14,
  alignItems: "center",
  backgroundColor: "#FFF",
},

detailsText: {
  color: "#1F4D3A",
  fontWeight: "800",
  fontSize: 13.5,
},

    button: {
      flex: 1,

      backgroundColor:
        "#17140F",

      paddingVertical: 13,

      borderRadius: 14,

      alignItems:
        "center",
    },

    buttonText: {
      color:
        "#FFF",

      fontWeight:
        "800",
      fontSize: 13.5,
    },

    empty: {
      marginTop: 100,

      alignItems:
        "center",
    },

    emptyIconWrap: {
      width: 96,
      height: 96,
      borderRadius: 48,
      backgroundColor: "#E4EFE7",
      alignItems: "center",
      justifyContent: "center",
    },

    emptyText: {
      marginTop: 18,

      fontSize: 20,

      fontWeight:
        "800",
      color: "#17140F",
    },

    emptySubtext: {
      marginTop: 6,
      color: "#8A8578",
      fontSize: 13.5,
      textAlign: "center",
    },
  });