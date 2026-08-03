import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useFocusEffect } from "expo-router";

import { router } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

import {
  getCart,
  updateCartItem,
  removeCartItem,
  checkout,
} from "@/services/cart";

export default function CartScreen() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [cart, setCart] = useState<any[]>([]);

  const loadCart = useCallback(async () => {
    try {
      const data = await getCart();
      setCart(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
  useCallback(() => {
    loadCart();

    const interval = setInterval(() => {
      loadCart();
    }, 5000); // refresh every 5 seconds

    return () => clearInterval(interval);
  }, [loadCart]),
);

  const increaseQty = async (
    itemId: string,
    qty: number,
  ) => {
    try {
      await updateCartItem(
        itemId,
        qty + 1,
      );

      loadCart();
    } catch (e) {
      console.log(e);
    }
  };

  const decreaseQty = async (
  itemId: string,
  qty: number,
) => {
  try {
    if (qty <= 1) {
      await removeCartItem(itemId);
    } else {
      await updateCartItem(
        itemId,
        qty - 1,
      );
    }

    const data = await getCart();
    setCart(data);
  } catch (e) {
    console.log(e);
  }
};

  const deleteItem = (
  itemId: string,
) => {
  Alert.alert(
    "Remove Product",
    "Remove this product from cart?",
    [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Remove",
        style: "destructive",
        onPress: async () => {
          await removeCartItem(itemId);

          const data = await getCart();

          setCart(data);
        },
      },
    ],
  );
};

  const total = useMemo(() => {
    return cart.reduce(
      (sum: number, agency: any) =>
        sum +
        agency.items.reduce(
          (
            s: number,
            item: any,
          ) =>
            s +
            Number(
              item.product.price,
            ) *
              Number(
                item.quantity,
              ),
          0,
        ),
      0,
    );
  }, [cart]);

  const totalItems = useMemo(() => {
  return cart.reduce(
    (count: number, agency: any) =>
      count + agency.items.length,
    0,
  );
}, [cart]);

  const goToCheckout = () => {
  router.push("/(grocery)/checkout");
};

  if (loading) {
    return (
      <View
        style={styles.loader}
      >
        <ActivityIndicator
          size="large"
          color="#0F7B4C"
        />
        <Text style={styles.loaderText}>Loading your cart…</Text>
      </View>
    );
  }

 if (totalItems === 0) {
    return (
      <View
        style={
          styles.emptyContainer
        }
      >
        <View style={styles.emptyIconWrap}>
          <Ionicons
            name="cart-outline"
            size={64}
            color="#0F7B4C"
          />
        </View>

        <Text
          style={
            styles.emptyTitle
          }
        >
          Cart is Empty
        </Text>

        <Text
          style={
            styles.emptyText
          }
        >
          Add some products
          to continue.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={cart}
      keyExtractor={(
        item,
      ) => item.cartId}
      refreshControl={
        <RefreshControl
          refreshing={
            refreshing
          }
          onRefresh={() => {
            setRefreshing(
              true,
            );
            loadCart();
          }}
          colors={["#0F7B4C"]}
          tintColor="#0F7B4C"
        />
      }
      style={styles.list}
      contentContainerStyle={{
        padding: 16,
        paddingTop: 60,
        paddingBottom: 130,
      }}
      ListHeaderComponent={
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.heading}>Your Cart</Text>
            <Text style={styles.subtitle}>
              Review items before checkout
            </Text>
          </View>

          <View style={styles.headerIconWrap}>
            <Ionicons name="bag-check-outline" size={22} color="#0F7B4C" />
          </View>
        </View>
      }
      renderItem={({
        item,
      }) => (
        <View
          style={
            styles.card
          }
        >
          <View style={styles.agencyRow}>
            <View style={styles.agencyIconWrap}>
              <Ionicons name="storefront-outline" size={16} color="#0F7B4C" />
            </View>

            <Text
              style={
                styles.agencyName
              }
            >
              {
                item.agencyName
              }
            </Text>

            <View style={styles.itemCountBadge}>
              <Text
                style={
                  styles.itemCount
                }
              >
                {
                  item.items
                    .length
                }{" "}
                items
              </Text>
            </View>
          </View>

          {item.items.map(
            (
              cartItem: any,
              index: number,
            ) => (
              <View
                key={
                  cartItem.id
                }
                style={[
                  styles.productRow,
                  index === item.items.length - 1 &&
                    styles.productRowLast,
                ]}
              >
                <View style={styles.imageWrap}>
                  <Image
                    source={{
                      uri: cartItem
                        .product
                        .image,
                    }}
                    style={
                      styles.image
                    }
                  />
                </View>

                <View
                  style={{
                    flex: 1,
                  }}
                >
                  <Text
                    style={
                      styles.productName
                    }
                    numberOfLines={1}
                  >
                    {
                      cartItem
                        .product
                        .name
                    }
                  </Text>

                  <View style={styles.categoryBadge}>
                    <Text
                      style={
                        styles.category
                      }
                    >
                      {
                        cartItem
                          .product
                          .category
                      }
                    </Text>
                  </View>

                  <Text
                    style={
                      styles.price
                    }
                  >
                    ₹{
                      cartItem
                        .product
                        .price
                    }
                  </Text>

                  <View
                    style={
                      styles.bottomRow
                    }
                  >
                    <View
                      style={
                        styles.qtyBox
                      }
                    >
                      <TouchableOpacity
                        activeOpacity={0.8}
                        style={
                          styles.qtyBtn
                        }
                        onPress={() =>
                          decreaseQty(
                            cartItem.id,
                            cartItem.quantity,
                          )
                        }
                      >
                        <Ionicons
                          name="remove"
                          color="#FFF"
                          size={
                            16
                          }
                        />
                      </TouchableOpacity>

                      <Text
                        style={
                          styles.qtyText
                        }
                      >
                        {
                          cartItem.quantity
                        }
                      </Text>

                      <TouchableOpacity
                        activeOpacity={0.8}
                        style={
                          styles.qtyBtn
                        }
                        onPress={() =>
                          increaseQty(
                            cartItem.id,
                            cartItem.quantity,
                          )
                        }
                      >
                        <Ionicons
                          name="add"
                          color="#FFF"
                          size={
                            16
                          }
                        />
                      </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={styles.deleteBtn}
                      onPress={() =>
                        deleteItem(
                          cartItem.id,
                        )
                      }
                    >
                      <Ionicons
                        name="trash-outline"
                        color="#DC2626"
                        size={
                          18
                        }
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ),
          )}
        </View>
      )}
      ListFooterComponent={
  totalItems > 0 ? (
    <View style={styles.footer}>
      <View>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.total}>₹{total}</Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.checkoutBtn}
        onPress={goToCheckout}
      >
        <Text style={styles.checkoutText}>
          Checkout
        </Text>
        <Ionicons
          name="arrow-forward"
          size={18}
          color="#FFF"
        />
      </TouchableOpacity>
    </View>
  ) : null
}
    />
  );
}

const styles =
  StyleSheet.create({
    list: {
      backgroundColor: "#F4F9F6",
    },

    loader: {
      flex: 1,
      justifyContent:
        "center",
      alignItems:
        "center",
      backgroundColor:
        "#F4F9F6",
      gap: 10,
    },

    loaderText: {
      color: "#5B6B63",
      fontSize: 13,
      fontWeight: "500",
    },

    emptyContainer: {
      flex: 1,
      justifyContent:
        "center",
      alignItems:
        "center",
      padding: 30,
      backgroundColor:
        "#F4F9F6",
    },

    emptyIconWrap: {
      width: 110,
      height: 110,
      borderRadius: 55,
      backgroundColor: "#E3F3EA",
      justifyContent: "center",
      alignItems: "center",
    },

    emptyTitle: {
      marginTop: 20,
      fontSize: 21,
      fontWeight: "800",
      color: "#10241B",
    },

    emptyText: {
      marginTop: 6,
      color: "#5B6B63",
      textAlign: "center",
      fontSize: 13.5,
    },

    headerRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
      marginBottom: 18,
    },

    heading: {
      fontSize: 26,
      fontWeight: "800",
      color: "#10241B",
      letterSpacing: -0.3,
    },

    subtitle: {
      color: "#5B6B63",
      marginTop: 3,
      fontSize: 13.5,
    },

    headerIconWrap: {
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor: "#E3F3EA",
      justifyContent: "center",
      alignItems: "center",
    },

    card: {
      backgroundColor:
        "#FFF",
      borderRadius: 20,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: "#E9F3EE",
      shadowColor: "#0B3D26",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },

    agencyRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 14,
    },

    agencyIconWrap: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: "#E3F3EA",
      justifyContent: "center",
      alignItems: "center",
      marginRight: 9,
    },

    agencyName: {
      fontSize: 16.5,
      fontWeight: "800",
      color: "#10241B",
      flex: 1,
    },

    itemCountBadge: {
      backgroundColor: "#F0F9F4",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 20,
    },

    itemCount: {
      color: "#0F7B4C",
      fontSize: 11.5,
      fontWeight: "700",
    },

    productRow: {
      flexDirection:
        "row",
      marginBottom: 15,
      borderBottomWidth: 1,
      borderBottomColor:
        "#F0F5F2",
      paddingBottom: 15,
    },

    productRowLast: {
      marginBottom: 0,
      borderBottomWidth: 0,
      paddingBottom: 0,
    },

    imageWrap: {
      width: 72,
      height: 72,
      borderRadius: 14,
      overflow: "hidden",
      backgroundColor: "#F0F6F2",
      marginRight: 12,
    },

    image: {
      width: "100%",
      height: "100%",
    },

    productName: {
      fontWeight: "700",
      fontSize: 15.5,
      color: "#10241B",
    },

    categoryBadge: {
      alignSelf: "flex-start",
      marginTop: 5,
    },

    category: {
      color: "#0F7B4C",
      fontSize: 12,
      fontWeight: "600",
    },

    price: {
      marginTop: 5,
      fontWeight: "800",
      fontSize: 16,
      color: "#10241B",
    },

    bottomRow: {
      marginTop: 10,
      flexDirection:
        "row",
      justifyContent:
        "space-between",
      alignItems:
        "center",
    },

    qtyBox: {
      flexDirection:
        "row",
      alignItems:
        "center",
      backgroundColor: "#F0F9F4",
      borderRadius: 20,
      paddingHorizontal: 6,
      paddingVertical: 4,
    },

    qtyBtn: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor:
        "#0F7B4C",
      justifyContent:
        "center",
      alignItems:
        "center",
    },

    qtyText: {
      marginHorizontal: 14,
      fontWeight: "700",
      fontSize: 15,
      color: "#10241B",
    },

    deleteBtn: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: "#FEF2F2",
      justifyContent: "center",
      alignItems: "center",
    },

    footer: {
      backgroundColor:
        "#FFF",
      padding: 18,
      borderRadius: 20,
      flexDirection:
        "row",
      justifyContent:
        "space-between",
      alignItems:
        "center",
      borderWidth: 1,
      borderColor: "#E9F3EE",
      shadowColor: "#0B3D26",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 10,
      elevation: 3,
    },

    totalLabel: {
      color: "#5B6B63",
      fontSize: 12.5,
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: 0.4,
    },

    total: {
      fontSize: 25,
      fontWeight: "800",
      color: "#10241B",
      marginTop: 2,
    },

    checkoutBtn: {
      backgroundColor:
        "#0F7B4C",
      paddingHorizontal: 26,
      paddingVertical: 14,
      borderRadius: 14,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      shadowColor: "#0F7B4C",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 4,
    },

    checkoutText: {
      color: "#FFF",
      fontWeight: "700",
      fontSize: 15.5,
    },
  });