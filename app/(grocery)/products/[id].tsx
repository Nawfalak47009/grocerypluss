import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import {
  router,
  useLocalSearchParams,
} from "expo-router";

import {
  addToCart,
} from "@/services/cart";

import {
  getProduct,
} from "@/services/products";

export default function ProductDetails() {
  const { id } =
    useLocalSearchParams();

  const [loading, setLoading] =
    useState(true);

  const [product, setProduct] =
    useState<any>();

  const [quantity, setQuantity] =
    useState(1);

  const [adding, setAdding] =
    useState(false);

  useEffect(() => {
    loadProduct();
  }, []);

  async function loadProduct() {
    try {
      const data =
        await getProduct(
          id as string,
        );

      setProduct(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    try {
      setAdding(true);

      await addToCart(
        product.id,
        quantity,
      );

      router.push(
        "/(grocery)/cart",
      );
    } catch (e) {
      console.log(e);
    } finally {
      setAdding(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#2E5E45"
        />
      </View>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingBottom: 130,
        }}
      >
        <View style={styles.imageWrap}>
          <TouchableOpacity
            style={styles.back}
            onPress={() =>
              router.back()
            }
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color="#171310"
            />
          </TouchableOpacity>

          <Image
            source={{
              uri: product.image,
            }}
            style={styles.image}
          />

          <View style={styles.imageTag}>
            <Text style={styles.imageTagText}>SKU</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View
            style={styles.category}
          >
            <Text
              style={
                styles.categoryText
              }
            >
              {product.category}
            </Text>
          </View>

          <Text
            style={styles.name}
          >
            {product.name}
          </Text>

          <View style={styles.agencyRow}>
            <Ionicons name="storefront-outline" size={14} color="#6B655D" />
            <Text
              style={styles.agency}
            >
              {product.agencyName}
            </Text>
          </View>

          <Text
            style={styles.price}
          >
            ₹ {product.price}
          </Text>

          <View
            style={
              styles.infoCard
            }
          >
            <Info
              title="Unit"
              value={product.unit}
            />

            <View style={styles.infoDivider} />

            <Info
              title="Quantity"
              value={
                product.quantityPerUnit
              }
            />

            <View style={styles.infoDivider} />

            <Info
              title="Stock"
              value={product.stock}
            />
          </View>

          <Text
            style={
              styles.section
            }
          >
            Quantity
          </Text>

          <View
            style={
              styles.quantityRow
            }
          >
            <TouchableOpacity
              style={
                styles.qtyButton
              }
              onPress={() =>
                setQuantity(
                  Math.max(
                    1,
                    quantity - 1,
                  ),
                )
              }
            >
              <Ionicons
                name="remove"
                size={19}
                color="#171310"
              />
            </TouchableOpacity>

            <Text
              style={
                styles.qtyText
              }
            >
              {quantity}
            </Text>

            <TouchableOpacity
              style={
                styles.qtyButton
              }
              onPress={() =>
                setQuantity(
                  quantity + 1,
                )
              }
            >
              <Ionicons
                name="add"
                size={19}
                color="#171310"
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View
        style={styles.bottom}
      >
        <View style={styles.bottomTotal}>
          <Text style={styles.bottomTotalLabel}>Total</Text>
          <Text style={styles.bottomTotalValue}>
            ₹ {(Number(product.price) * quantity).toLocaleString("en-IN", {
              maximumFractionDigits: 0,
            })}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleAdd}
          disabled={adding}
          activeOpacity={0.9}
        >
          <Ionicons
            name="cart-outline"
            size={18}
            color="#F7F4EE"
            style={{ marginRight: 8 }}
          />
          <Text
            style={
              styles.buttonText
            }
          >
            {adding
              ? "Adding..."
              : "Add to Cart"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function Info({
  title,
  value,
}: any) {
  return (
    <View
      style={styles.infoBox}
    >
      <Text
        style={styles.infoTitle}
      >
        {title}
      </Text>

      <Text
        style={styles.infoValue}
      >
        {value}
      </Text>
    </View>
  );
}

const MONO = Platform.select({
  ios: "Menlo",
  android: "monospace",
  default: "monospace",
});

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F7F4EE",
    },

    loader: {
      flex: 1,
      justifyContent:
        "center",
      alignItems:
        "center",
      backgroundColor:
        "#F7F4EE",
    },

    imageWrap: {
      position: "relative",
    },

    back: {
      position:
        "absolute",
      top: 15,
      left: 15,
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor:
        "#FFFFFF",
      justifyContent:
        "center",
      alignItems:
        "center",
      zIndex: 10,
      elevation: 3,
      shadowColor: "#171310",
      shadowOpacity: 0.1,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 3 },
    },

    image: {
      width: "100%",
      height: 320,
      resizeMode:
        "cover",
      backgroundColor:
        "#EAE3D6",
    },

    imageTag: {
      position: "absolute",
      bottom: 16,
      right: 16,
      backgroundColor: "rgba(23,19,16,0.75)",
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 4,
      transform: [{ rotate: "-3deg" }],
    },

    imageTagText: {
      color: "#F7F4EE",
      fontSize: 10,
      fontWeight: "700",
      letterSpacing: 1,
    },

    content: {
      padding: 20,
    },

    category: {
      alignSelf:
        "flex-start",
      backgroundColor:
        "#EAF2ED",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: "#DDEBE1",
    },

    categoryText: {
      color: "#2E5E45",
      fontWeight: "700",
      fontSize: 12,
    },

    name: {
      fontSize: 26,
      fontWeight: "800",
      marginTop: 14,
      color: "#171310",
      letterSpacing: -0.5,
    },

    agencyRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 8,
      gap: 6,
    },

    agency: {
      color: "#6B655D",
      fontSize: 14,
    },

    price: {
      fontSize: 30,
      fontWeight: "800",
      marginTop: 18,
      color: "#2E5E45",
      fontFamily: MONO,
      letterSpacing: -0.6,
    },

    section: {
      marginTop: 26,
      fontSize: 17,
      fontWeight: "700",
      color: "#171310",
    },

    infoCard: {
      flexDirection: "row",
      justifyContent:
        "space-between",
      marginTop: 20,
      backgroundColor: "#FFFFFF",
      borderRadius: 16,
      borderWidth: 1,
      borderColor: "#EAE3D6",
      paddingVertical: 6,
      shadowColor: "#171310",
      shadowOpacity: 0.04,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
    },

    infoBox: {
      flex: 1,
      backgroundColor:
        "#FFFFFF",
      padding: 14,
      borderRadius: 16,
      alignItems:
        "center",
    },

    infoDivider: {
      width: 1,
      backgroundColor: "#F0EAE0",
      marginVertical: 10,
    },

    infoTitle: {
      color: "#6B655D",
      fontSize: 12,
      fontWeight: "600",
    },

    infoValue: {
      marginTop: 8,
      fontWeight: "700",
      fontSize: 17,
      color: "#171310",
      fontFamily: MONO,
    },

    quantityRow: {
      flexDirection: "row",
      alignItems:
        "center",
      marginTop: 16,
    },

    qtyButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor:
        "#FFFFFF",
      justifyContent:
        "center",
      alignItems:
        "center",
      borderWidth: 1,
      borderColor: "#EAE3D6",
      elevation: 1,
      shadowColor: "#171310",
      shadowOpacity: 0.05,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
    },

    qtyText: {
      fontSize: 20,
      fontWeight: "700",
      marginHorizontal: 26,
      color: "#171310",
      fontFamily: MONO,
    },

    bottom: {
      position: "absolute",
      bottom: 0,
      width: "100%",
      backgroundColor:
        "#FFFFFF",
      padding: 18,
      flexDirection: "row",
      alignItems: "center",
      borderTopWidth: 1,
      borderTopColor: "#EAE3D6",
    },

    bottomTotal: {
      marginRight: 14,
    },

    bottomTotalLabel: {
      fontSize: 11,
      color: "#6B655D",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },

    bottomTotalValue: {
      fontSize: 18,
      fontWeight: "800",
      color: "#171310",
      fontFamily: MONO,
      marginTop: 2,
    },

    button: {
      flex: 1,
      backgroundColor:
        "#171310",
      paddingVertical: 17,
      borderRadius: 15,
      alignItems:
        "center",
      flexDirection: "row",
      justifyContent: "center",
    },

    buttonText: {
      color: "#F7F4EE",
      fontWeight: "700",
      fontSize: 16,
    },
  });