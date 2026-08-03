import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import {
  getCart,
  checkout,
} from "@/services/cart";

import {
  getShopProfile,
} from "@/services/shop";

export default function CheckoutScreen() {
  const [loading, setLoading] = useState(true);

  const [cart, setCart] = useState<any[]>([]);

  const [shopName, setShopName] =
    useState("");

  const [ownerName, setOwnerName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [landmark, setLandmark] =
    useState("");

  const [pincode, setPincode] =
    useState("");

    const [remarks, setRemarks] =
  useState("");

const [placingOrder, setPlacingOrder] =
  useState(false);

  async function loadCheckout() {
  try {
    const [cartData, shop] =
      await Promise.all([
        getCart(),
        getShopProfile(),
      ]);

    setCart(cartData);

    setShopName(shop.shopName);

    setOwnerName(shop.ownerName);

    setPhone(shop.phone);

    setAddress(shop.address);

    setPincode(shop.pincode);
  } catch (e) {
    console.log(e);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    loadCheckout();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#0F7B4C"
        />
        <Text style={styles.loaderText}>Preparing checkout…</Text>
      </View>
    );
  }

  let total = 0;

  cart.forEach((agency) => {
    agency.items.forEach((item: any) => {
      total +=
        Number(item.product.price) *
        Number(item.quantity);
    });
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: 40,
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.heading}>
            Checkout
          </Text>
          <Text style={styles.headerSubtitle}>
            Confirm your order details
          </Text>
        </View>

        <View style={styles.headerIconWrap}>
          <Ionicons name="bag-check-outline" size={22} color="#0F7B4C" />
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Ionicons name="location-outline" size={16} color="#0F7B4C" />
        <Text style={styles.subtitle}>
          Delivery Address
        </Text>
      </View>

      <View style={styles.card}>
        <Input
          label="Shop Name"
          value={shopName}
          editable={false}
          required
        />

        <Input
          label="Owner"
          value={ownerName}
          editable={false}
          required
        />

        <Input
          label="Phone"
          value={phone}
          editable={false}
          required
        />

        <Input
          label="Address"
          value={address}
          onChangeText={setAddress}
          required
        />

        <Input
          label="Landmark"
          value={landmark}
          onChangeText={setLandmark}
          required
        />

        <Input
          label="Pincode"
          value={pincode}
          onChangeText={setPincode}
          required
          keyboardType="number-pad"
        />

        <Input
  label="Remarks (optional)"
  value={remarks}
  onChangeText={setRemarks}
  last
/>
      </View>

      <View style={styles.sectionHeader}>
        <Ionicons name="receipt-outline" size={16} color="#0F7B4C" />
        <Text style={styles.subtitle}>
          Order Summary
        </Text>
      </View>

      {cart.map((agency) => (
        <View
          key={agency.cartId}
          style={styles.card}
        >
          <View style={styles.agencyRow}>
            <View style={styles.agencyIconWrap}>
              <Ionicons
                name="business"
                size={16}
                color="#0F7B4C"
              />
            </View>

            <Text
              style={styles.agencyName}
            >
              {agency.agencyName}
            </Text>
          </View>

          {agency.items.map(
            (item: any) => (
              <View
                key={item.id}
                style={
                  styles.productRow
                }
              >
                <Text
                  style={
                    styles.productName
                  }
                  numberOfLines={1}
                >
                  {item.product.name}
                </Text>

                <Text style={styles.productMeta}>
                  ₹{
                    item.product
                      .price
                  }
                  {"  ×  "}
                  {item.quantity}
                </Text>
              </View>
            ),
          )}
        </View>
      ))}

      <View style={styles.billCard}>
        <Row
          title="Subtotal"
          value={`₹${total}`}
        />

        <Row
          title="Delivery"
          value="FREE"
          highlight
        />

        <View
          style={styles.divider}
        />

        <Row
          title="Total"
          value={`₹${total}`}
          bold
        />
      </View>

      <TouchableOpacity
  activeOpacity={0.9}
  style={styles.button}
  disabled={placingOrder}
  onPress={async () => {
  if (!shopName.trim()) {
    alert("Shop name is missing from your profile.");
    return;
  }

  if (!ownerName.trim()) {
    alert("Owner name is missing from your profile.");
    return;
  }

  if (!phone.trim()) {
    alert("Phone number is missing from your profile.");
    return;
  }

  if (!address.trim()) {
    alert("Please enter delivery address.");
    return;
  }

  if (!landmark.trim()) {
    alert("Please enter a landmark.");
    return;
  }

  if (!pincode.trim()) {
    alert("Please enter pincode.");
    return;
  }

  try {
    setPlacingOrder(true);

    const response = await checkout({
      deliveryAddress: address,
      deliveryPincode: pincode,
      remarks,
    });

    router.replace({
      pathname: "/(grocery)/order-success",
      params: {
        count: String(response.orders.length),
      },
    });
  } catch (e: any) {
    console.log(e);

    alert(
      e?.response?.data?.message ??
        "Unable to place order.",
    );
  } finally {
    setPlacingOrder(false);
  }
}}
>
        {placingOrder ? (
          <ActivityIndicator color="#FFF" size="small" />
        ) : (
          <Ionicons
            name="checkmark-circle"
            size={20}
            color="#FFF"
          />
        )}

        <Text style={styles.buttonText}>
  {placingOrder
    ? "Placing Order..."
    : "Place Order"}
</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Input({
  label,
  value,
  editable = true,
  onChangeText,
  last,
  required,
  keyboardType,
}: any) {
  return (
    <View
      style={[
        styles.inputWrap,
        last && { marginBottom: 0 },
      ]}
    >
      <Text
        style={styles.inputLabel}
      >
        {label}
        {required && (
          <Text style={styles.requiredMark}> *</Text>
        )}
      </Text>

      <TextInput
        value={value}
        editable={editable}
        onChangeText={
          onChangeText
        }
        keyboardType={keyboardType}
        placeholderTextColor="#94A3A0"
        style={[
          styles.input,
          !editable && styles.inputDisabled,
        ]}
      />
    </View>
  );
}

function Row({
  title,
  value,
  bold,
  highlight,
}: any) {
  return (
    <View style={styles.row}>
      <Text
        style={[
          styles.rowTitle,
          bold && styles.rowTitleBold,
        ]}
      >
        {title}
      </Text>

      <Text
        style={[
          styles.rowValue,
          highlight && styles.rowValueHighlight,
          bold && styles.rowValueBold,
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F9F6",
    padding: 18,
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
    fontSize: 28,
    fontWeight: "800",
    color: "#10241B",
    letterSpacing: -0.3,
  },

  headerSubtitle: {
    color: "#5B6B63",
    marginTop: 3,
    fontSize: 13.5,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 26,
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#10241B",
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E9F3EE",
    shadowColor: "#0B3D26",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },

  inputWrap: {
    marginBottom: 16,
  },

  inputLabel: {
    color: "#5B6B63",
    marginBottom: 7,
    fontSize: 12.5,
    fontWeight: "600",
  },

  requiredMark: {
    color: "#DC2626",
    fontWeight: "700",
  },

  input: {
    borderWidth: 1,
    borderColor: "#E1EEE6",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
    backgroundColor: "#FFF",
    color: "#10241B",
    fontSize: 14.5,
  },

  inputDisabled: {
    backgroundColor: "#F4F9F6",
    color: "#5B6B63",
  },

  agencyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  agencyIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#E3F3EA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 9,
  },

  agencyName: {
    fontWeight: "700",
    fontSize: 15.5,
    color: "#10241B",
  },

  productRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginBottom: 10,
    gap: 10,
  },

  productName: {
    color: "#10241B",
    fontSize: 14,
    flex: 1,
  },

  productMeta: {
    color: "#5B6B63",
    fontSize: 13.5,
    fontWeight: "600",
  },

  billCard: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E9F3EE",
    shadowColor: "#0B3D26",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },

  row: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    marginBottom: 12,
  },

  rowTitle: {
    color: "#5B6B63",
    fontSize: 14.5,
  },

  rowTitleBold: {
    fontWeight: "800",
    color: "#10241B",
  },

  rowValue: {
    fontSize: 14.5,
    color: "#10241B",
    fontWeight: "600",
  },

  rowValueHighlight: {
    color: "#0F7B4C",
    fontWeight: "700",
  },

  rowValueBold: {
    fontWeight: "800",
    fontSize: 18,
    color: "#10241B",
  },

  divider: {
    height: 1,
    backgroundColor: "#EEF3F0",
    marginVertical: 12,
  },

  button: {
    height: 58,
    backgroundColor: "#0F7B4C",
    borderRadius: 16,
    marginTop: 24,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    shadowColor: "#0F7B4C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 17,
    marginLeft: 8,
  },
});