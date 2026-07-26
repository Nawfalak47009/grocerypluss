import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { storage } from "@/lib/storage";

import {
  getOrders,
  updateOrder,
} from "@/services/agency";

export default function OrdersScreen() {
  const [loading, setLoading] =
    useState(true);

  const [orders, setOrders] =
    useState<any[]>([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders =
    async () => {
      try {
        const user =
  await storage.getUser();

if (!user) {
  setLoading(false);
  return;
}

        const data =
          await getOrders(
            user.id,
          );

        setOrders(data);
      } catch (error) {
        console.log(
          "ORDERS ERROR:",
          error,
        );
      } finally {
        setLoading(false);
      }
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
            label:
              "Out For Delivery",
            value:
              "OUT_FOR_DELIVERY",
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

  if (loading) {
    return (
      <View
        style={
          styles.loader
        }
      >
        <ActivityIndicator
          size="large"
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
        renderItem={({
          item,
        }) => {
          const action =
            getNextStatus(
              item.status,
            );

          return (
            <View
              style={
                styles.card
              }
            >
              <View
                style={
                  styles.row
                }
              >
                <Text
                  style={
                    styles.shop
                  }
                >
                  Shop ID:
                </Text>

                <Text>
                  {
                    item.shopId
                  }
                </Text>
              </View>

              <Text
                style={
                  styles.status
                }
              >
                Status:
                {" "}
                {
                  item.status
                }
              </Text>

              {action && (
                <TouchableOpacity
                  style={
                    styles.button
                  }
                  onPress={() =>
                    handleUpdate(
                      item.id,
                      action.value,
                    )
                  }
                >
                  <Text
                    style={
                      styles.buttonText
                    }
                  >
                    {
                      action.label
                    }
                  </Text>
                </TouchableOpacity>
              )}

              {item.status ===
                "DELIVERED" && (
                <View
                  style={
                    styles.delivered
                  }
                >
                  <Ionicons
                    name="checkmark-circle"
                    size={
                      18
                    }
                    color="green"
                  />

                  <Text>
                    Delivered
                  </Text>
                </View>
              )}
            </View>
          );
        }}
        ListEmptyComponent={() => (
          <View
            style={
              styles.empty
            }
          >
            <Ionicons
              name="cart-outline"
              size={80}
              color="#CBD5E1"
            />

            <Text
              style={
                styles.emptyText
              }
            >
              No Orders
              Yet
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F8FAFC",
      padding: 20,
    },

    loader: {
      flex: 1,
      justifyContent:
        "center",
      alignItems:
        "center",
    },

    heading: {
      fontSize: 32,
      fontWeight:
        "700",
      marginTop: 50,
    },

    subtitle: {
      color:
        "#64748B",
      marginBottom: 20,
    },

    card: {
      backgroundColor:
        "#FFF",

      padding: 20,

      borderRadius: 20,

      marginBottom: 15,

      elevation: 3,
    },

    row: {
      flexDirection:
        "row",
    },

    shop: {
      fontWeight:
        "700",
      marginRight: 5,
    },

    status: {
      marginTop: 10,
      fontWeight:
        "600",
    },

    button: {
      marginTop: 15,

      backgroundColor:
        "#2563EB",

      padding: 12,

      borderRadius: 12,

      alignItems:
        "center",
    },

    buttonText: {
      color:
        "#FFF",

      fontWeight:
        "700",
    },

    delivered: {
      marginTop: 15,

      flexDirection:
        "row",

      gap: 5,

      alignItems:
        "center",
    },

    empty: {
      marginTop: 120,

      alignItems:
        "center",
    },

    emptyText: {
      marginTop: 15,

      fontSize: 20,

      fontWeight:
        "700",
    },
  });