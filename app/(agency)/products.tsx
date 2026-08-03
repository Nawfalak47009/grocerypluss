import { useCallback, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Platform,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  router,
  useFocusEffect,
} from "expo-router";

import { Ionicons } from "@expo/vector-icons";

import {
  getProducts,
  deleteProduct,
} from "@/services/agency";

export default function ProductsScreen() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [products, setProducts] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      fetchProducts();
    }, [])
  );

  const fetchProducts = async () => {
  try {
    setLoading(true);

    const data = await getProducts();

    setProducts(data);
  } catch (error) {
    console.log(error);

    Alert.alert(
      "Error",
      "Unable to load products.",
    );
  } finally {
    setLoading(false);
  }
};

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Product",
      "Are you sure you want to delete this product?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteProduct(id);
              Alert.alert("Success", "Product deleted successfully.");
              fetchProducts();
            } catch (error: any) {
              Alert.alert(
                "Error",
                error?.response?.data?.message ??
                  "Unable to delete product."
              );
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2E5E45" />
        <Text style={styles.loaderText}>Loading products…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>INVENTORY</Text>
          <Text style={styles.heading}>Products</Text>
          <Text style={styles.subtitle}>Manage your catalog</Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.85}
          onPress={() => router.push("/(agency)/add-product")}
        >
          <Ionicons name="add" size={22} color="#F7F4EE" />
        </TouchableOpacity>
      </View>

      {/* Summary */}
      <View style={styles.summaryCard}>
        <View style={styles.summaryIconWrap}>
          <Ionicons name="cube" size={24} color="#2E5E45" />
        </View>

        <View style={styles.summaryTextWrap}>
          <Text style={styles.summaryTitle}>Total Products</Text>
          <Text style={styles.summaryValue}>{products.length}</Text>
        </View>

        <View style={styles.summaryStamp}>
          <Text style={styles.summaryStampText}>LEDGER</Text>
        </View>
      </View>

      {/* Products */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#2E5E45"]}
            tintColor="#2E5E45"
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.cardBody}>
              <Text style={styles.name} numberOfLines={1}>
                {item.name}
              </Text>

              <Text style={styles.description}>
                1 {item.unit} = {item.quantityPerUnit}
              </Text>

              <View style={styles.metaRow}>
                <Text style={styles.price}>₹{item.price}</Text>

                <View style={styles.stockBadge}>
                  <View style={styles.stockDot} />
                  <Text style={styles.stockText}>Stock {item.stock}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.editButton}
                  activeOpacity={0.85}
                  onPress={() =>
                    router.push({
                      pathname: "/(agency)/edit-product",
                      params: { id: item.id },
                    })
                  }
                >
                  <Ionicons name="create-outline" size={15} color="#171310" />
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  activeOpacity={0.85}
                  onPress={() => handleDelete(item.id)}
                >
                  <Ionicons name="trash-outline" size={15} color="#9C3B2E" />
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="cube-outline" size={48} color="#B9AF9E" />
            </View>
            <Text style={styles.emptyTitle}>No Products Yet</Text>
            <Text style={styles.emptyText}>
              Add your first product to start building the catalog.
            </Text>

            <TouchableOpacity
              style={styles.emptyButton}
              activeOpacity={0.85}
              onPress={() => router.push("/(agency)/add-product")}
            >
              <Ionicons name="add" size={18} color="#F7F4EE" />
              <Text style={styles.emptyButtonText}>Add Product</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const MONO = Platform.select({
  ios: "Menlo",
  android: "monospace",
  default: "monospace",
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F4EE",
    paddingHorizontal: 20,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F7F4EE",
    gap: 10,
  },

  loaderText: {
    color: "#6B655D",
    fontSize: 14,
  },

  header: {
    marginTop: 56,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2E5E45",
    letterSpacing: 1.4,
    marginBottom: 6,
  },

  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#171310",
    letterSpacing: -0.6,
  },

  subtitle: {
    color: "#6B655D",
    marginTop: 4,
    fontSize: 14,
  },

  addButton: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#171310",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
    shadowColor: "#171310",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  summaryCard: {
    marginTop: 22,
    marginBottom: 18,
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EAE3D6",
    shadowColor: "#171310",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },

  summaryIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#EAF2ED",
    justifyContent: "center",
    alignItems: "center",
  },

  summaryTextWrap: {
    marginLeft: 14,
    flex: 1,
  },

  summaryTitle: {
    color: "#6B655D",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  summaryValue: {
    fontSize: 26,
    fontWeight: "800",
    color: "#171310",
    marginTop: 2,
    fontFamily: MONO,
  },

  summaryStamp: {
    borderWidth: 1,
    borderColor: "#D9CFBC",
    borderStyle: "dashed",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    transform: [{ rotate: "-4deg" }],
  },

  summaryStampText: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1,
    color: "#B9AF9E",
  },

  listContent: {
    paddingBottom: 24,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    flexDirection: "row",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#EAE3D6",
    shadowColor: "#171310",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },

  image: {
    width: 88,
    height: 88,
    borderRadius: 14,
    backgroundColor: "#F0EAE0",
  },

  cardBody: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#171310",
  },

  description: {
    marginTop: 3,
    color: "#6B655D",
    fontSize: 13,
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },

  price: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2E5E45",
    fontFamily: MONO,
    letterSpacing: -0.3,
  },

  stockBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F4EE",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#EAE3D6",
  },

  stockDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#2E5E45",
    marginRight: 6,
  },

  stockText: {
    color: "#3F3A34",
    fontWeight: "600",
    fontSize: 11,
  },

  divider: {
    height: 1,
    backgroundColor: "#F0EAE0",
    marginTop: 12,
    marginBottom: 10,
  },

  actionsRow: {
    flexDirection: "row",
    gap: 8,
  },

  editButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F7F4EE",
    borderWidth: 1,
    borderColor: "#DFD8CB",
    paddingVertical: 7,
    paddingHorizontal: 13,
    borderRadius: 10,
  },

  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FBEEEA",
    borderWidth: 1,
    borderColor: "#F0D9CF",
    paddingVertical: 7,
    paddingHorizontal: 13,
    borderRadius: 10,
  },

  editButtonText: {
    color: "#171310",
    marginLeft: 6,
    fontWeight: "600",
    fontSize: 13,
  },

  deleteButtonText: {
    color: "#9C3B2E",
    marginLeft: 6,
    fontWeight: "600",
    fontSize: 13,
  },

  emptyContainer: {
    marginTop: 80,
    alignItems: "center",
    paddingHorizontal: 20,
  },

  emptyIconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#DFD8CB",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#171310",
    marginTop: 18,
  },

  emptyText: {
    marginTop: 8,
    textAlign: "center",
    color: "#6B655D",
    fontSize: 14,
    lineHeight: 20,
  },

  emptyButton: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#171310",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: "#171310",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  emptyButtonText: {
    color: "#F7F4EE",
    fontWeight: "700",
    marginLeft: 6,
  },
});