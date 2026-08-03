import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";


import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { createProduct } from "@/services/products";
import { uploadDocument } from "@/services/documents";
import { Picker } from "@react-native-picker/picker";

const PRODUCT_CATEGORIES = [
  "Beverages",
  "Dairy",
  "Snacks",
  "Oils",
  "Rice & Grains",
  "Pulses",
  "Spices",
  "Bakery",
  "Frozen Foods",
  "Confectionery",
  "Biscuits",
  "Instant Foods",
  "Noodles & Pasta",
  "Tea & Coffee",
  "Personal Care",
  "Household",
  "Cleaning Supplies",
  "Baby Care",
];

export default function AddProduct() {
const [loading, setLoading] =
  useState(false);

const [image, setImage] =
  useState<any>(null);

const [name, setName] =
  useState("");

const [category, setCategory] =
  useState(PRODUCT_CATEGORIES[0]);

  

const [unit, setUnit] =
  useState("");

const [
  quantityPerUnit,
  setQuantityPerUnit,
] = useState("");

const [price, setPrice] =
  useState("");

const [stock, setStock] =
  useState("");


  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };


  const onSubmit = async () => {
  try {
    setLoading(true);

    if (
  !image ||
  !name.trim() ||
  !category ||
  !unit.trim() ||
  !quantityPerUnit.trim() ||
  !price.trim() ||
  !stock.trim()
) {
      Alert.alert(
        "Validation Error",
        "Please fill all fields.",
      );
      return;
    }

    const uploaded =
      await uploadDocument(image);

   const payload = {
  name: name.trim(),
  category,
  image: uploaded.key,
  unit: unit.trim(),
  quantityPerUnit: quantityPerUnit.trim(),
  price: price.trim(),
  stock: stock.trim(),
};

    await createProduct(payload);

    Alert.alert(
      "Success",
      "Product added successfully.",
      [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ],
    );
  } catch (error: any) {
    console.log(error);

    Alert.alert(
      "Error",
      error?.response?.data?.message ??
        "Unable to add product.",
    );
  } finally {
    setLoading(false);
  }
};

  // Presentational-only derived value for the ledger total strip.
  // Reads existing state, does not affect payload or API calls.
  const parsedPrice = parseFloat(price);
  const parsedStock = parseFloat(stock);
  const hasTotal =
    !Number.isNaN(parsedPrice) && !Number.isNaN(parsedStock);
  const totalValue = hasTotal
    ? (parsedPrice * parsedStock).toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
    : null;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>INVENTORY · NEW ENTRY</Text>
          <Text style={styles.heading}>Add Product</Text>
          <Text style={styles.subtitle}>
            Tag a photo, log the details, and it joins your catalog.
          </Text>
        </View>

        {/* ---- SKU photo tag ---- */}
        <View style={styles.tagWrapper}>
          <View style={styles.tagBadge}>
            <Text style={styles.tagBadgeText}>NEW SKU</Text>
          </View>

          <TouchableOpacity
            style={styles.imageContainer}
            onPress={pickImage}
            activeOpacity={0.85}
          >
            {image ? (
              <>
                <Image source={{ uri: image.uri }} style={styles.image} />
                <View style={styles.imageOverlay}>
                  <Ionicons name="camera-reverse-outline" size={16} color="#F7F4EE" />
                  <Text style={styles.imageOverlayText}>Change photo</Text>
                </View>
              </>
            ) : (
              <View style={styles.imagePlaceholder}>
                <View style={styles.imageIconCircle}>
                  <Ionicons name="camera-outline" size={24} color="#2E5E45" />
                </View>
                <Text style={styles.imagePlaceholderText}>
                  Select Product Image
                </Text>
                <Text style={styles.imagePlaceholderHint}>
                  Tap to choose from gallery
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* ---- Identity ---- */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardLabel}>Product Identity</Text>
            <Text style={styles.cardIndex}>01</Text>
          </View>

          <View style={styles.form}>
            <Input
              label="Product Name"
              value={name}
              placeholder="Pepsi"
              onChangeText={setName}
            />

            <Text style={styles.fieldLabel}>Product Category</Text>

            <View style={styles.pickerShell}>
              <Picker selectedValue={category} onValueChange={setCategory}>
                {PRODUCT_CATEGORIES.map((item) => (
                  <Picker.Item key={item} label={item} value={item} />
                ))}
              </Picker>
            </View>

            <Text style={styles.fieldLabel}>
  Unit
</Text>

<View style={styles.pickerShell}>
  <Picker
    selectedValue={unit}
    onValueChange={(value) =>
      setUnit(value)
    }
  >
    <Picker.Item
      label="Select Unit"
      value=""
    />

    <Picker.Item
      label="Case"
      value="Case"
    />

    <Picker.Item
      label="Box"
      value="Box"
    />

    <Picker.Item
      label="Packet"
      value="Packet"
    />

    <Picker.Item
      label="Bottle"
      value="Bottle"
    />

    <Picker.Item
      label="Bag"
      value="Bag"
    />

    <Picker.Item
      label="Carton"
      value="Carton"
    />

    <Picker.Item
      label="Tin"
      value="Tin"
    />

    <Picker.Item
      label="Jar"
      value="Jar"
    />

    <Picker.Item
      label="Piece"
      value="Piece"
    />
  </Picker>
</View>
          </View>
        </View>

        {/* ---- Stock & pricing ledger ---- */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardLabel}>Stock &amp; Pricing</Text>
            <Text style={styles.cardIndex}>02</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.row}>
              <View style={styles.rowItem}>
                <Input
                  label="Quantity Per Unit"
                  value={quantityPerUnit}
                  placeholder="100"
                  onChangeText={setQuantityPerUnit}
                />
              </View>
              <View style={styles.rowItem}>
                <Input
                  label="Stock"
                  value={stock}
                  placeholder="50"
                  onChangeText={setStock}
                />
              </View>
            </View>

            <Input
              label="Price"
              value={price}
              placeholder="1800"
              onChangeText={setPrice}
            />
          </View>

          <View style={styles.perforation}>
            {Array.from({ length: 24 }).map((_, i) => (
              <View key={i} style={styles.perforationDot} />
            ))}
          </View>

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Estimated stock value</Text>
            <Text style={styles.totalValue}>
              {totalValue ? `₹ ${totalValue}` : "—"}
            </Text>
          </View>
        </View>

        <View style={styles.submitWrapper}>
          <Button title="Save Product" loading={loading} onPress={onSubmit} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 60,
  },

  // Header
  header: {
    marginTop: 24,
    marginBottom: 22,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2E5E45",
    letterSpacing: 1.4,
    marginBottom: 8,
  },
  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: "#171310",
    letterSpacing: -0.6,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#6B655D",
    lineHeight: 20,
  },

  // Image tag
  tagWrapper: {
    marginBottom: 22,
  },
  tagBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#171310",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 4,
    marginBottom: -14,
    marginLeft: 16,
    zIndex: 2,
    transform: [{ rotate: "-4deg" }],
  },
  tagBadgeText: {
    color: "#F7F4EE",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  imageContainer: {
    height: 180,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#DFD8CB",
    borderStyle: "dashed",
    overflow: "hidden",
  },
  imagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  imageIconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#EAF2ED",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },
  imagePlaceholderText: {
    fontSize: 14,
    color: "#171310",
    fontWeight: "600",
  },
  imagePlaceholderHint: {
    fontSize: 12,
    color: "#9A9186",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    position: "absolute",
    bottom: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(23,19,16,0.72)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  imageOverlayText: {
    color: "#F7F4EE",
    fontSize: 11,
    fontWeight: "600",
  },

  // Cards
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#EAE3D6",
    shadowColor: "#171310",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 1,
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EAE0",
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#171310",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  cardIndex: {
    fontSize: 12,
    fontWeight: "700",
    color: "#C4BBAB",
    fontFamily: MONO,
  },
  form: {
    gap: 4,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3F3A34",
    marginTop: 12,
    marginBottom: 8,
  },
  pickerShell: {
    borderWidth: 1,
    borderColor: "#DFD8CB",
    borderRadius: 12,
    backgroundColor: "#FBF9F4",
    marginBottom: 18,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  rowItem: {
    flex: 1,
  },

  // Perforation + total strip
  perforation: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  perforationDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#EAE3D6",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 12,
    color: "#6B655D",
    fontWeight: "600",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2E5E45",
    fontFamily: MONO,
    letterSpacing: -0.4,
  },

  submitWrapper: {
    marginTop: 4,
  },
});