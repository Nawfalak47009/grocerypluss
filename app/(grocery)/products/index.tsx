import { useEffect, useState } from "react";
import {
  addToCart,
} from "@/services/cart";

import {
  Alert,
} from "react-native";


import { useFocusEffect, router } from "expo-router";
import { getCart } from "@/services/cart";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { getProducts } from "@/services/products";

import React from "react";

export default function ProductsScreen() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] =
    useState(false);

  const [products, setProducts] =
    useState<any[]>([]);

    const [addingId, setAddingId] =
  useState<string | null>(null);


  const [cartCount, setCartCount] =
  useState(0);

  const [search, setSearch] =
    useState("");

    const [selectedCategory, setSelectedCategory] =
  useState("All");

  const [categoryOpen, setCategoryOpen] =
    useState(false);

  async function loadProducts() {
    try {
      const data =
        await getProducts();

      setProducts(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  const loadCartCount = async () => {
  try {
    const carts = await getCart();

    let total = 0;

    carts.forEach((cart: any) => {
      total += cart.items.length;
    });

    setCartCount(total);
  } catch (e) {
    console.log(e);
  }
};

 useFocusEffect(
  React.useCallback(() => {
    loadProducts();
    loadCartCount();
  }, []),
);

  

  const handleAddToCart = async (
  productId: string,
) => {
  try {
    setAddingId(productId);

    await addToCart(
      productId,
      1,
    );


    Alert.alert(
      "Added",
      "Product added to cart.",
      [
        {
          text: "Continue Shopping",
          style: "cancel",
        },
        {
          text: "Go to Cart",
          onPress: () =>
            router.push(
              "/(grocery)/cart",
            ),
        },
      ],
    );
  } catch (error) {
    console.log(error);

    Alert.alert(
      "Error",
      "Unable to add product.",
    );
  } finally {
    setAddingId(null);
  }
};

  const filteredProducts = products.filter(
  (product) => {
    const matchesSearch =
      product.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      product.agencyName
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return (
      matchesSearch &&
      matchesCategory
    );
  },
);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#0F7B4C"
        />
        <Text style={styles.loaderText}>Loading marketplace…</Text>
      </View>
    );
  }

  const CATEGORIES = [
  "All",
  "Beverages",
  "Oils",
  "Dairy",
  "Snacks",
];

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.heading}>
            Marketplace
          </Text>

          <Text style={styles.subtitle}>
            Browse products from all agencies
          </Text>
        </View>

        <View style={styles.headerIconWrap}>
          <Ionicons name="leaf" size={22} color="#0F7B4C" />
        </View>
      </View>

      <View style={styles.search}>
        <Ionicons
          name="search"
          size={19}
          color="#7C8B85"
        />

        <TextInput
          placeholder="Search products..."
          placeholderTextColor="#94A3A0"
          value={search}
          onChangeText={setSearch}
          style={styles.input}
        />
      </View>

      <View style={styles.filterRow}>
        <Text style={styles.filterLabel}>Category</Text>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.dropdownTrigger}
          onPress={() => setCategoryOpen(true)}
        >
          <View style={styles.dropdownTriggerLeft}>
            <Ionicons name="pricetags-outline" size={16} color="#0F7B4C" />
            <Text style={styles.dropdownTriggerText}>
              {selectedCategory}
            </Text>
          </View>

          <Ionicons name="chevron-down" size={18} color="#5B6B63" />
        </TouchableOpacity>
      </View>

      <Modal
        visible={categoryOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setCategoryOpen(false)}
      >
        <Pressable
          style={styles.dropdownOverlay}
          onPress={() => setCategoryOpen(false)}
        >
          <View style={styles.dropdownCard}>
            <Text style={styles.dropdownCardTitle}>
              Filter by category
            </Text>

            {CATEGORIES.map((item) => {
              const active = selectedCategory === item;

              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.75}
                  style={[
                    styles.dropdownItem,
                    active && styles.dropdownItemActive,
                  ]}
                  onPress={() => {
                    setSelectedCategory(item);
                    setCategoryOpen(false);
                  }}
                >
                  <Text
                    style={[
                      styles.dropdownItemText,
                      active && styles.dropdownItemTextActive,
                    ]}
                  >
                    {item}
                  </Text>

                  {active && (
                    <Ionicons
                      name="checkmark-circle"
                      size={18}
                      color="#0F7B4C"
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </Pressable>
      </Modal>

      <FlatList
      data={filteredProducts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadProducts();
            }}
            colors={["#0F7B4C"]}
            tintColor="#0F7B4C"
          />
        }
       renderItem={({ item }) => (
 <View style={styles.card}>
    <View style={styles.imageContainer}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />
    </View>

    <View style={styles.content}>
      <View style={styles.topRow}>
        <Text
          style={styles.productName}
          numberOfLines={1}
        >
          {item.name}
        </Text>

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryBadgeText}>
            {item.category}
          </Text>
        </View>
      </View>

      <View style={styles.agencyRow}>
        <Ionicons name="storefront-outline" size={13} color="#5B6B63" />
        <Text style={styles.agency}>
          {item.agencyName}
        </Text>
      </View>

      <Text style={styles.unit}>
        {item.quantityPerUnit} × {item.unit}
      </Text>

      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.price}>
            ₹{item.price}
          </Text>

         {Number(item.stock) <= 10 ? (
  <View style={styles.lowStockBadge}>
    <Text style={styles.lowStockText}>
      Only {item.stock} left
    </Text>
  </View>
) : (
  <Text style={styles.stock}>
    {item.stock} in stock
  </Text>
)}
        </View>

       <TouchableOpacity
  activeOpacity={0.85}
  style={styles.cartButton}
  disabled={addingId === item.id}
  onPress={() => handleAddToCart(item.id)}
>
  {addingId === item.id ? (
    <ActivityIndicator
      color="#FFF"
      size="small"
    />
  ) : (
    <Ionicons
      name="cart-outline"
      size={20}
      color="#FFF"
    />
  )}
</TouchableOpacity>
      </View>
    </View>
  </View>
)}
      />
      {cartCount > 0 && (
  <TouchableOpacity
    activeOpacity={0.9}
    style={styles.floatingCart}
    onPress={() =>
      router.push("/(grocery)/cart")
    }
  >
    <Ionicons
      name="cart"
      size={24}
      color="#FFF"
    />

    <View style={styles.cartBadge}>
      <Text style={styles.cartBadgeText}>
        {cartCount}
      </Text>
    </View>
  </TouchableOpacity>
)}
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F9F6",
    paddingHorizontal: 18,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F9F6",
    gap: 10,
  },

  loaderText: {
    color: "#5B6B63",
    fontSize: 13,
    fontWeight: "500",
  },

  headerRow: {
    marginTop: 55,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  headerIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#E3F3EA",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },

  heading: {
    fontSize: 27,
    fontWeight: "800",
    color: "#10241B",
    letterSpacing: -0.3,
  },

  subtitle: {
    color: "#5B6B63",
    marginTop: 3,
    marginBottom: 18,
    fontSize: 13.5,
  },

  search: {
    height: 52,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E1EEE6",
    shadowColor: "#0F7B4C",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },


  lowStockBadge: {
  backgroundColor: "#FEF3C7",
  paddingHorizontal: 8,
  paddingVertical: 3,
  borderRadius: 12,
  marginTop: 6,
  alignSelf: "flex-start",
},

lowStockText: {
  color: "#92400E",
  fontSize: 11,
  fontWeight: "700",
},

  addedButton: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#E3F3EA",
  paddingHorizontal: 13,
  paddingVertical: 9,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: "#BFE3CE",
},

addedText: {
  marginLeft: 5,
  color: "#0F7B4C",
  fontWeight: "700",
  fontSize: 12.5,
},

  card: {
  backgroundColor: "#FFFFFF",
  borderRadius: 20,
  padding: 14,
  marginBottom: 14,
  flexDirection: "row",
  borderWidth: 1,
  borderColor: "#E9F3EE",
  shadowColor: "#0B3D26",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.06,
  shadowRadius: 8,
  elevation: 2,
},

floatingCart: {
  position: "absolute",
  bottom: 30,
  right: 4,
  width: 60,
  height: 60,
  borderRadius: 30,
  backgroundColor: "#0F7B4C",
  justifyContent: "center",
  alignItems: "center",
  shadowColor: "#0F7B4C",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.35,
  shadowRadius: 10,
  elevation: 8,
},

cartBadge: {
  position: "absolute",
  top: -2,
  right: -2,
  backgroundColor: "#EF4444",
  minWidth: 21,
  height: 21,
  borderRadius: 11,
  justifyContent: "center",
  alignItems: "center",
  borderWidth: 2,
  borderColor: "#F4F9F6",
},

cartBadgeText: {
  color: "#FFF",
  fontWeight: "700",
  fontSize: 10.5,
},

imageContainer: {
  width: 88,
  height: 88,
  borderRadius: 16,
  overflow: "hidden",
  backgroundColor: "#F0F6F2",
},

image: {
  width: "100%",
  height: "100%",
},

content: {
  flex: 1,
  marginLeft: 14,
},

topRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 8,
},

productName: {
  flex: 1,
  fontSize: 16.5,
  fontWeight: "700",
  color: "#10241B",
},

categoryBadge: {
  backgroundColor: "#E3F3EA",
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 20,
},

categoryBadgeText: {
  color: "#0F7B4C",
  fontSize: 10.5,
  fontWeight: "700",
},

agencyRow: {
  flexDirection: "row",
  alignItems: "center",
  gap: 5,
  marginTop: 6,
},

agency: {
  color: "#5B6B63",
  fontSize: 12.5,
  fontWeight: "500",
},

unit: {
  marginTop: 4,
  color: "#8A968F",
  fontSize: 12.5,
},

bottomRow: {
  marginTop: 12,
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},

price: {
  fontSize: 18.5,
  fontWeight: "800",
  color: "#10241B",
},

stock: {
  marginTop: 4,
  color: "#0F7B4C",
  fontSize: 11.5,
  fontWeight: "600",
},

cartButton: {
  width: 44,
  height: 44,
  borderRadius: 22,
  backgroundColor: "#0F7B4C",
  justifyContent: "center",
  alignItems: "center",
  shadowColor: "#0F7B4C",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 5,
  elevation: 3,
},

  filterRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 16,
},

filterLabel: {
  fontSize: 13,
  fontWeight: "700",
  color: "#5B6B63",
  textTransform: "uppercase",
  letterSpacing: 0.4,
},

dropdownTrigger: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "#FFFFFF",
  paddingHorizontal: 14,
  paddingVertical: 10,
  borderRadius: 14,
  borderWidth: 1,
  borderColor: "#E1EEE6",
  minWidth: 150,
  shadowColor: "#0F7B4C",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 6,
  elevation: 1,
},

dropdownTriggerLeft: {
  flexDirection: "row",
  alignItems: "center",
  gap: 7,
},

dropdownTriggerText: {
  color: "#10241B",
  fontWeight: "700",
  fontSize: 13.5,
},

dropdownOverlay: {
  flex: 1,
  backgroundColor: "rgba(16, 36, 27, 0.35)",
  justifyContent: "flex-start",
  alignItems: "flex-end",
  paddingTop: 175,
  paddingRight: 18,
},

dropdownCard: {
  backgroundColor: "#FFFFFF",
  borderRadius: 18,
  paddingVertical: 12,
  width: 220,
  shadowColor: "#0B3D26",
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.15,
  shadowRadius: 16,
  elevation: 10,
},

dropdownCardTitle: {
  fontSize: 11.5,
  fontWeight: "700",
  color: "#8A968F",
  textTransform: "uppercase",
  letterSpacing: 0.4,
  paddingHorizontal: 16,
  paddingBottom: 8,
},

dropdownItem: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: 16,
  paddingVertical: 12,
},

dropdownItemActive: {
  backgroundColor: "#F0F9F4",
},

dropdownItemText: {
  fontSize: 14.5,
  fontWeight: "600",
  color: "#3A473F",
},

dropdownItemTextActive: {
  color: "#0F7B4C",
  fontWeight: "700",
},

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#10241B",
  },
});