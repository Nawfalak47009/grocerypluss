import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { storage } from "@/lib/storage";

import { getProducts } from "@/services/agency";

export default function ProductsScreen() {
  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [products, setProducts] =
    useState<any[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  

const fetchProducts = async () => {
  try {
    // Get logged-in agency
    const user =
  await storage.getUser();

if (!user) {
  console.log(
    "No logged in user found.",
  );

  setLoading(false);
  return;
}

    

    // Fetch products for this agency
    const data =
      await getProducts(
        user.id,
      );

    setProducts(data);
  } catch (error) {
    console.log(
      "PRODUCTS ERROR:",
      error,
    );
  } finally {
    setLoading(false);
  }
};

  const onRefresh =
    async () => {
      setRefreshing(true);

      await fetchProducts();

      setRefreshing(false);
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

        <Text>
          Loading Products...
        </Text>
      </View>
    );
  }

  return (
    <View
      style={
        styles.container
      }
    >
      {/* Header */}

      <View
        style={
          styles.header
        }
      >
        <View>
          <Text
            style={
              styles.heading
            }
          >
            Products
          </Text>

          <Text
            style={
              styles.subtitle
            }
          >
            Manage your
            inventory
          </Text>
        </View>

        <TouchableOpacity
          style={
            styles.addButton
          }
          onPress={() =>
            router.push(
              "/(agency)/add-product",
            )
          }
        >
          <Ionicons
            name="add"
            size={22}
            color="#FFF"
          />
        </TouchableOpacity>
      </View>

      {/* Products Count */}

      <View
        style={
          styles.summaryCard
        }
      >
        <Ionicons
          name="cube"
          size={32}
          color="#2563EB"
        />

        <View
          style={{
            marginLeft: 15,
          }}
        >
          <Text
            style={
              styles.summaryTitle
            }
          >
            Total Products
          </Text>

          <Text
            style={
              styles.summaryValue
            }
          >
            {
              products.length
            }
          </Text>
        </View>
      </View>

      {/* Products */}

      <FlatList
        data={products}
        keyExtractor={(
          item,
        ) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={
              refreshing
            }
            onRefresh={
              onRefresh
            }
          />
        }
        showsVerticalScrollIndicator={
          false
        }
        renderItem={({
          item,
        }) => (
          <View
            style={
              styles.card
            }
          >
            <Image
              source={{
                uri: item.image,
              }}
              style={
                styles.image
              }
            />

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
                {
                  item.name
                }
              </Text>

              <Text
                style={
                  styles.description
                }
              >
                1{" "}
                {
                  item.unit
                }{" "}
                =
                {" "}
                {
                  item.quantityPerUnit
                }
              </Text>

              <Text
                style={
                  styles.price
                }
              >
                ₹
                {
                  item.price
                }
              </Text>

              <View
                style={
                  styles.stockBadge
                }
              >
                <Text
                  style={
                    styles.stockText
                  }
                >
                  Stock:
                  {" "}
                  {
                    item.stock
                  }
                </Text>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View
            style={
              styles.emptyContainer
            }
          >
            <Ionicons
              name="cube-outline"
              size={80}
              color="#CBD5E1"
            />

            <Text
              style={
                styles.emptyTitle
              }
            >
              No Products
            </Text>

            <Text
              style={
                styles.emptyText
              }
            >
              Add your
              first product
              to start
              selling.
            </Text>

            <TouchableOpacity
              style={
                styles.emptyButton
              }
              onPress={() =>
                router.push(
                  "/(agency)/add-product",
                )
              }
            >
              <Text
                style={{
                  color:
                    "#FFF",
                  fontWeight:
                    "700",
                }}
              >
                Add Product
              </Text>
            </TouchableOpacity>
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

    header: {
      marginTop: 50,

      flexDirection:
        "row",

      justifyContent:
        "space-between",

      alignItems:
        "center",
    },

    heading: {
      fontSize: 32,
      fontWeight:
        "700",
      color:
        "#0F172A",
    },

    subtitle: {
      color:
        "#64748B",
      marginTop: 4,
    },

    addButton: {
      width: 50,
      height: 50,

      borderRadius: 15,

      backgroundColor:
        "#2563EB",

      justifyContent:
        "center",

      alignItems:
        "center",
    },

    summaryCard: {
      marginTop: 25,

      backgroundColor:
        "#FFFFFF",

      padding: 20,

      borderRadius: 20,

      flexDirection:
        "row",

      alignItems:
        "center",

      marginBottom: 20,

      elevation: 4,
    },

    summaryTitle: {
      color:
        "#64748B",
    },

    summaryValue: {
      fontSize: 28,
      fontWeight:
        "700",

      color:
        "#0F172A",
    },

    card: {
      backgroundColor:
        "#FFFFFF",

      borderRadius: 20,

      padding: 15,

      flexDirection:
        "row",

      marginBottom: 15,

      elevation: 3,
    },

    image: {
      width: 100,
      height: 100,

      borderRadius: 20,

      backgroundColor:
        "#E2E8F0",
    },

    name: {
      fontSize: 18,
      fontWeight:
        "700",

      color:
        "#0F172A",
    },

    description: {
      marginTop: 5,
      color:
        "#64748B",
    },

    price: {
      marginTop: 10,

      fontSize: 20,

      fontWeight:
        "700",

      color:
        "#2563EB",
    },

    stockBadge: {
      marginTop: 10,

      alignSelf:
        "flex-start",

      backgroundColor:
        "#DCFCE7",

      paddingHorizontal:
        12,

      paddingVertical:
        5,

      borderRadius: 20,
    },

    stockText: {
      color:
        "#16A34A",

      fontWeight:
        "600",
    },

    emptyContainer: {
      marginTop: 100,

      alignItems:
        "center",
    },

    emptyTitle: {
      fontSize: 24,

      fontWeight:
        "700",

      marginTop: 15,
    },

    emptyText: {
      marginTop: 10,

      textAlign:
        "center",

      color:
        "#64748B",
    },

    emptyButton: {
      marginTop: 20,

      backgroundColor:
        "#2563EB",

      paddingHorizontal:
        20,

      paddingVertical:
        12,

      borderRadius: 12,
    },
  });