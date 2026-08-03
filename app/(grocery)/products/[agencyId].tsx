import { useCallback, useEffect, useRef, useState } from "react";
import { Alert } from "react-native";
import { addToCart, getCart } from "@/services/cart";

import {
  ActivityIndicator,
  Animated,
  FlatList,
  Image,
  Platform,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";

import { getAgencyProducts } from "@/services/shop";

// ─────────────────────────────────────────────────────────
// Palette — warm ledger, matched to the rest of the app
// ─────────────────────────────────────────────────────────
const COLORS = {
  bg: "#F7F4EE",
  surface: "#FFFFFF",
  surfaceSoft: "#EAF2ED",
  border: "#EAE3D6",
  primary: "#2E5E45",
  primaryDark: "#1F4A37",
  primarySoft: "#EAF2ED",
  accent: "#2E5E45",
  textPrimary: "#171310",
  textSecondary: "#6B655D",
  textMuted: "#B9AF9E",
  danger: "#9C3B2E",
  dangerSoft: "#FBEEEA",
  white: "#F7F4EE",
};

const MONO = Platform.select({
  ios: "Menlo",
  android: "monospace",
  default: "monospace",
});

export default function AgencyProducts() {
  const { agencyId } = useLocalSearchParams();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  // Ids of products already in the cart, sourced from the backend
  // so the "Added" state survives refresh, app restart, or reopening
  // this screen — not just kept in local component state.
  const [cartIds, setCartIds] = useState<string[]>([]);

  const loadProducts = useCallback(
    async (loader = true) => {
      try {
        if (loader) {
          setLoading(true);
        }

        if (!agencyId) {
          return;
        }

        const data = await getAgencyProducts(agencyId as string);

        setProducts(data);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [agencyId],
  );

  const loadCart = useCallback(async () => {
    try {
      const cartItems = await getCart();

      const ids = (cartItems ?? [])
        .map((cartItem: any) => cartItem?.product?.id)
        .filter(Boolean);

      setCartIds(ids);
    } catch (e) {
      console.log(e);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProducts();
      loadCart();

      return () => {};
    }, [loadProducts, loadCart])
  );

  const filtered = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleProductAdded = useCallback((productId: string) => {
    setCartIds((prev) => (prev.includes(productId) ? prev : [...prev, productId]));
  }, []);

  // Search focus animation
  const [searchFocused, setSearchFocused] = useState(false);
  const searchScale = useRef(new Animated.Value(1)).current;

  const onSearchFocus = () => {
    setSearchFocused(true);
    Animated.spring(searchScale, {
      toValue: 1.015,
      friction: 7,
      useNativeDriver: true,
    }).start();
  };

  const onSearchBlur = () => {
    setSearchFocused(false);
    Animated.spring(searchScale, {
      toValue: 1,
      friction: 7,
      useNativeDriver: true,
    }).start();
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loaderText}>Loading products…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.eyebrow}>Catalogue</Text>
          <Text style={styles.title}>Products</Text>
        </View>

        <View style={styles.countPill}>
          <Ionicons name="leaf" size={14} color={COLORS.primaryDark} />
          <Text style={styles.countPillText}>{products.length}</Text>
        </View>
      </View>

      <Animated.View
        style={[
          styles.searchBox,
          searchFocused && styles.searchBoxFocused,
          { transform: [{ scale: searchScale }] },
        ]}
      >
        <Ionicons
          name="search"
          size={18}
          color={searchFocused ? COLORS.primary : COLORS.textMuted}
        />

        <TextInput
          placeholder="Search products..."
          style={styles.search}
          value={search}
          onChangeText={setSearch}
          onFocus={onSearchFocus}
          onBlur={onSearchBlur}
          placeholderTextColor={COLORS.textMuted}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        )}
      </Animated.View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 28 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadProducts(false);
              loadCart();
            }}
            tintColor={COLORS.primary}
          />
        }
        renderItem={({ item, index }) => (
          <ProductCard
            item={item}
            index={index}
            isAdded={cartIds.includes(item.id)}
            onAdded={handleProductAdded}
          />
        )}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <View style={styles.emptyIconWrap}>
              <Ionicons name="cube-outline" size={54} color={COLORS.primary} />
            </View>
            <Text style={styles.emptyTitle}>No Products Found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search or check back later.
            </Text>
          </View>
        )}
      />
    </View>
  );
}

function ProductCard({
  item,
  index,
  isAdded,
  onAdded,
}: {
  item: any;
  index: number;
  isAdded: boolean;
  onAdded: (productId: string) => void;
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 380,
        delay: Math.min(index, 8) * 55,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 380,
        delay: Math.min(index, 8) * 55,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const cardScale = useRef(new Animated.Value(1)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  // Only the in-flight "adding" spinner is local — whether the item
  // is already added lives in the parent, backed by the cart itself.
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    try {
      if (adding) return;

      setAdding(true);

      await addToCart(item.id, 1);

      onAdded(item.id);

      Alert.alert(
        "Added to Cart",
        `${item.name} added successfully.`,
        [
          {
            text: "Continue Shopping",
            style: "cancel",
          },
          {
            text: "Go to Cart",
            onPress: () => router.push("/(grocery)/cart"),
          },
        ],
      );
    } catch (error: any) {
      console.log(error);

      Alert.alert(
        "Error",
        Array.isArray(error?.response?.data?.message)
          ? error.response.data.message.join("\n")
          : error?.response?.data?.message ?? "Unable to add product.",
      );
    } finally {
      setAdding(false);
    }
  };

  const onButtonPressIn = () => {
    Animated.spring(buttonScale, {
      toValue: 0.9,
      friction: 6,
      useNativeDriver: true,
    }).start();
  };

  const onButtonPressOut = () => {
    Animated.spring(buttonScale, {
      toValue: 1,
      friction: 6,
      useNativeDriver: true,
    }).start();
  };

  const lowStock = Number(item.stock) <= 5;

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }, { scale: cardScale }],
      }}
    >
      <View style={styles.card}>
        <View style={styles.imageWrap}>
          <Image source={{ uri: item.image }} style={styles.image} />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>

          <Text style={styles.unit}>
            {item.quantityPerUnit} {item.unit}
          </Text>

          <View style={styles.metaRow}>
            <Text style={styles.price}>₹{item.price}</Text>

            <View
              style={[styles.stockBadge, lowStock && styles.stockBadgeLow]}
            >
              <View
                style={[styles.stockDot, lowStock && styles.stockDotLow]}
              />
              <Text style={[styles.stockText, lowStock && styles.stockTextLow]}>
                {lowStock ? "Low stock" : `${item.stock} in stock`}
              </Text>
            </View>
          </View>
        </View>

        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          {isAdded ? (
            <View style={styles.addedButton}>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={COLORS.primary}
              />

              <Text style={styles.addedButtonText}>Added</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.button}
              disabled={adding}
              onPressIn={onButtonPressIn}
              onPressOut={onButtonPressOut}
              onPress={(e) => {
                e.stopPropagation?.();
                handleAddToCart();
              }}
            >
              {adding ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Ionicons name="cart-outline" size={17} color="#fff" />
              )}
            </TouchableOpacity>
          )}
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 20,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.bg,
    gap: 10,
  },

  loaderText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: "500",
  },

  headerRow: {
    marginTop: 56,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },

  eyebrow: {
    fontSize: 12.5,
    fontWeight: "700",
    color: COLORS.primary,
    letterSpacing: 1.1,
    textTransform: "uppercase",
    marginBottom: 4,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
  },

  countPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.primarySoft,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  countPillText: {
    color: COLORS.primaryDark,
    fontWeight: "700",
    fontSize: 13,
    fontFamily: MONO,
  },

  searchBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
    height: 54,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    shadowColor: "#171310",
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },

  searchBoxFocused: {
    borderColor: COLORS.primary,
    shadowOpacity: 0.08,
  },

  search: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: 15,
  },

  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#171310",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },

  imageWrap: {
    borderRadius: 14,
    marginRight: 14,
    padding: 4,
    backgroundColor: COLORS.surfaceSoft,
  },

  image: {
    width: 68,
    height: 68,
    borderRadius: 11,
    backgroundColor: COLORS.border,
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  unit: {
    color: COLORS.textSecondary,
    marginTop: 3,
    fontSize: 12.5,
    fontWeight: "500",
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 9,
    gap: 10,
  },

  price: {
    color: COLORS.primaryDark,
    fontSize: 18,
    fontWeight: "800",
    fontFamily: MONO,
    letterSpacing: -0.3,
  },

  stockBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: COLORS.primarySoft,
    borderRadius: 100,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  stockBadgeLow: {
    backgroundColor: COLORS.dangerSoft,
    borderColor: "#F0D9CF",
  },

  stockDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },

  stockDotLow: {
    backgroundColor: COLORS.danger,
  },

  stockText: {
    color: COLORS.primaryDark,
    fontSize: 11.5,
    fontWeight: "700",
  },

  stockTextLow: {
    color: COLORS.danger,
  },

  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
    shadowColor: COLORS.primaryDark,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  addedButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    paddingHorizontal: 12,
    height: 44,
    marginLeft: 10,
  },

  addedButtonText: {
    color: COLORS.primary,
    fontWeight: "700",
    marginLeft: 4,
    fontSize: 12,
  },

  empty: {
    marginTop: 90,
    alignItems: "center",
    paddingHorizontal: 30,
  },

  emptyIconWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderStyle: "dashed",
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: 6,
  },

  emptySubtitle: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 19,
  },
});