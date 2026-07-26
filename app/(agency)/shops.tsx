import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { storage } from "@/lib/storage";
import { getShops } from "@/services/agency";

export default function ShopsScreen() {
  const [loading, setLoading] =
    useState(true);

  const [shops, setShops] =
    useState<any[]>([]);

  useEffect(() => {
    fetchShops();
  }, []);

  const fetchShops =
    async () => {
      try {
        const user =
  await storage.getUser();

if (!user) {
  setLoading(false);
  return;
}

        const data =
          await getShops(
            user.id,
          );

        setShops(data);
      } catch (error) {
        console.log(
          "SHOPS ERROR:",
          error,
        );
      } finally {
        setLoading(false);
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
        My Shops
      </Text>

      <Text
        style={
          styles.subtitle
        }
      >
        Manage delivery
        schedules
      </Text>

      <FlatList
        data={shops}
        keyExtractor={(
          item,
        ) => item.id}
        renderItem={({
          item,
        }) => (
          <View
            style={
              styles.card
            }
          >
            <View
              style={
                styles.iconContainer
              }
            >
              <Ionicons
                name="storefront"
                size={30}
                color="#2563EB"
              />
            </View>

            <View
              style={{
                flex: 1,
                marginLeft: 15,
              }}
            >
              <Text
                style={
                  styles.name
                }
              >
                {item.shopId}
              </Text>

              <Text
                style={
                  styles.delivery
                }
              >
                Delivery:
                {" "}
                {
                  item.deliveryDay
                }
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View
            style={
              styles.empty
            }
          >
            <Ionicons
              name="storefront-outline"
              size={80}
              color="#CBD5E1"
            />

            <Text
              style={
                styles.emptyTitle
              }
            >
              No Shops
            </Text>

            <Text
              style={
                styles.emptyText
              }
            >
              No grocery
              shops have
              been assigned
              yet.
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
      marginTop: 50,
      fontSize: 32,
      fontWeight:
        "700",
      color:
        "#0F172A",
    },

    subtitle: {
      marginTop: 5,
      marginBottom: 20,
      color:
        "#64748B",
    },

    card: {
      backgroundColor:
        "#FFFFFF",

      padding: 20,

      borderRadius: 20,

      marginBottom: 15,

      flexDirection:
        "row",

      alignItems:
        "center",

      elevation: 3,
    },

    iconContainer: {
      width: 60,
      height: 60,

      borderRadius: 15,

      backgroundColor:
        "#DBEAFE",

      justifyContent:
        "center",

      alignItems:
        "center",
    },

    name: {
      fontSize: 18,
      fontWeight:
        "700",

      color:
        "#0F172A",
    },

    delivery: {
      marginTop: 8,

      color:
        "#16A34A",

      fontWeight:
        "600",
    },

    empty: {
      marginTop: 120,
      alignItems:
        "center",
    },

    emptyTitle: {
      marginTop: 15,
      fontSize: 24,
      fontWeight:
        "700",
    },

    emptyText: {
      marginTop: 10,
      textAlign:
        "center",
      color:
        "#64748B",
    },
  });