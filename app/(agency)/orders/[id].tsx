import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";

import {
  getOrder,
  updateOrder,
} from "@/services/agency";

export default function OrderDetails() {
  const { id } =
    useLocalSearchParams();

  const [loading, setLoading] =
    useState(true);

  const [order, setOrder] =
    useState<any>(null);

  async function loadOrder() {
    try {
      const data =
        await getOrder(id as string);

      setOrder(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrder();
  }, []);

  async function changeStatus(
    status: string,
  ) {
    await updateOrder(id as string, {
  status,
});

// Update UI immediately
setOrder((prev: any) => ({
  ...prev,
  status,
}));

// Refresh in background
loadOrder();
  }

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#1F4D3A"
        />
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.loader}>
        <Text style={styles.notFoundText}>Order not found</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: 40,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.eyebrow}>
        AGENCY · ORDER
      </Text>

      <Text style={styles.heading}>
        Order Details
      </Text>

      {/* SHOP */}

      <View style={styles.card}>
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionIconWrap}>
            <Ionicons name="storefront-outline" size={15} color="#1F4D3A" />
          </View>
          <Text style={styles.section}>
            Shop Details
          </Text>
        </View>

        <Row
          label="Shop"
          value={order.shop?.shopName}
        />

        <Row
          label="Owner"
          value={order.shop?.ownerName}
        />

        <Row
          label="Phone"
          value={order.shop?.phone}
        />

        <Row
          label="Address"
          value={order.shop?.address}
        />

        <Row
          label="Pincode"
          value={order.shop?.pincode}
          last
        />

        <View
          style={styles.actionRow}
        >
          <TouchableOpacity
            style={styles.callBtn}
            activeOpacity={0.85}
            onPress={() =>
              Linking.openURL(
                `tel:${order.shop?.phone}`,
              )
            }
          >
            <Ionicons
              name="call"
              size={17}
              color="#1F4D3A"
            />

            <Text
              style={
                styles.callBtnText
              }
            >
              Call
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={
              styles.whatsappBtn
            }
            activeOpacity={0.85}
            onPress={() =>
              Linking.openURL(
                `https://wa.me/91${order.shop?.phone}`,
              )
            }
          >
            <Ionicons
              name="logo-whatsapp"
              size={17}
              color="#FFF"
            />

            <Text
              style={
                styles.btnText
              }
            >
              WhatsApp
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* PRODUCTS */}

      <View style={styles.sectionHeaderRow}>
        <View style={styles.sectionIconWrap}>
          <Ionicons name="cube-outline" size={15} color="#1F4D3A" />
        </View>
        <Text style={styles.section}>
          Products
        </Text>
      </View>

      {order.items?.map(
        (item: any) => (
          <View
            key={item.id}
            style={styles.product}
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
              }}
            >
              <Text
                style={
                  styles.name
                }
              >
                {item.name}
              </Text>

              <Text style={styles.productMeta}>
  Qty : {item.quantity}
</Text>

<Text style={styles.productMeta}>
  1 {item.unit} = {item.quantityPerUnit}
</Text>

<Text style={styles.productMeta}>
  Price : ₹{item.price}
</Text>

<Text style={styles.productSubtotal}>
  Subtotal : ₹{item.subtotal}
</Text>
            </View>
          </View>
        ),
      )}

      {/* SUMMARY */}

      <View style={styles.card}>
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionIconWrap}>
            <Ionicons name="receipt-outline" size={15} color="#1F4D3A" />
          </View>
          <Text style={styles.section}>
            Summary
          </Text>
        </View>

       <Row
  label="Products"
  value={order.totalItems}
/>

<Row
  label="Quantity"
  value={order.totalQuantity}
/>

<Row
  label="Scheduled Delivery"
  value={
    order.scheduledDate
      ? new Date(
          order.scheduledDate,
        ).toLocaleString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "Not Scheduled"
  }
/>

<Row
  label="Total"
  value={`₹${order.totalAmount}`}
  strong
/>

<Row
  label="Status"
  value={order.status}
  last
/>
      </View>

      {/* DELIVERY */}

      <View style={styles.card}>
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionIconWrap}>
            <Ionicons name="bicycle-outline" size={15} color="#1F4D3A" />
          </View>
          <Text style={styles.section}>
            Delivery
          </Text>
        </View>


        <Row
  label="Scheduled Date"
  value={
    order.scheduledDate
      ? new Date(
          order.scheduledDate,
        ).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "Not Scheduled"
  }
/>

<Row
  label="Scheduled Time"
  value={
    order.scheduledDate
      ? new Date(
          order.scheduledDate,
        ).toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        })
      : "-"
  }
  last
/>

      </View>

      {/* TIMELINE */}

      <View style={styles.card}>
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionIconWrap}>
            <Ionicons name="time-outline" size={15} color="#1F4D3A" />
          </View>
          <Text style={styles.section}>
            Timeline
          </Text>
        </View>

        <Timeline
          title="Pending"
          active
        />

        <Timeline
          title="Accepted"
          active={[
            "ACCEPTED",
            "OUT_FOR_DELIVERY",
            "DELIVERED",
          ].includes(
            order.status,
          )}
        />

        <Timeline
          title="Out For Delivery"
          active={[
            "OUT_FOR_DELIVERY",
            "DELIVERED",
          ].includes(
            order.status,
          )}
        />

        <Timeline
          title="Delivered"
          active={
            order.status ===
            "DELIVERED"
          }
          isLast
        />
      </View>

      {/* ACTION */}

      {order.status ===
        "PENDING" && (
        <Button
          text="Accept Order"
          onPress={() =>
            changeStatus(
              "ACCEPTED",
            )
          }
        />
      )}

      {order.status ===
        "ACCEPTED" && (
        <Button
          text="Out For Delivery"
          onPress={() =>
            changeStatus(
              "OUT_FOR_DELIVERY",
            )
          }
        />
      )}

      {order.status ===
        "OUT_FOR_DELIVERY" && (
        <Button
          text="Mark Delivered"
          onPress={() =>
            changeStatus(
              "DELIVERED",
            )
          }
        />
      )}
    </ScrollView>
  );
}

function Button({
  text,
  onPress,
}: any) {
  return (
    <TouchableOpacity
      style={styles.mainBtn}
      activeOpacity={0.88}
      onPress={onPress}
    >
      <Text
        style={
          styles.mainBtnText
        }
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
}

function Row({
  label,
  value,
  strong,
  last,
}: any) {
  return (
    <View style={[styles.row, last && { marginBottom: 0 }]}>
      <Text style={styles.label}>
        {label}
      </Text>

      <Text style={[styles.value, strong && styles.valueStrong]}>
        {value}
      </Text>
    </View>
  );
}

function Timeline({
  title,
  active,
  isLast,
}: any) {
  return (
    <View
      style={[
        styles.timeline,
        isLast && { marginBottom: 0 },
      ]}
    >
      <Ionicons
        name={
          active
            ? "checkmark-circle"
            : "ellipse-outline"
        }
        size={22}
        color={
          active
            ? "#1F4D3A"
            : "#D8D2C3"
        }
      />

      <Text
        style={[
          styles.timelineText,
          active && styles.timelineTextActive,
        ]}
      >
        {title}
      </Text>
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F5F1EA",
      padding: 20,
    },

    loader: {
      flex: 1,
      justifyContent:
        "center",
      alignItems:
        "center",
      backgroundColor: "#F5F1EA",
    },

    notFoundText: {
      color: "#5C5847",
      fontWeight: "600",
      fontSize: 15,
    },

    eyebrow: {
      marginTop: 58,
      fontSize: 12,
      fontWeight: "800",
      color: "#1F4D3A",
      letterSpacing: 1.4,
    },

    heading: {
      fontSize: 30,
      fontWeight: "800",
      color: "#17140F",
      marginTop: 6,
      marginBottom: 22,
      letterSpacing: -0.4,
    },

    card: {
      backgroundColor:
        "#FFF",
      padding: 20,
      borderRadius: 22,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: "#EFEAE0",
      shadowColor: "#17140F",
      shadowOpacity: 0.04,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
      elevation: 1,
    },

    sectionHeaderRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 9,
      marginBottom: 16,
    },

    sectionIconWrap: {
      width: 28,
      height: 28,
      borderRadius: 10,
      backgroundColor: "#E4EFE7",
      alignItems: "center",
      justifyContent: "center",
    },

    section: {
      fontSize: 16.5,
      fontWeight: "800",
      color: "#17140F",
    },

    row: {
      flexDirection: "row",
      justifyContent:
        "space-between",
      marginBottom: 12,
      gap: 12,
    },

    label: {
      color: "#8A8578",
      fontSize: 14,
    },

    value: {
      fontWeight: "700",
      color: "#17140F",
      flex: 1,
      textAlign: "right",
      fontSize: 14,
    },

    valueStrong: {
      color: "#1F4D3A",
      fontSize: 16,
      fontWeight: "800",
    },

    product: {
      backgroundColor:
        "#FFF",
      borderRadius: 20,
      padding: 14,
      flexDirection: "row",
      marginBottom: 14,
      borderWidth: 1,
      borderColor: "#EFEAE0",
    },

    image: {
      width: 74,
      height: 74,
      borderRadius: 14,
      marginRight: 14,
      backgroundColor: "#F5F1EA",
    },

    name: {
      fontWeight: "800",
      fontSize: 15.5,
      color: "#17140F",
      marginBottom: 6,
    },

    productMeta: {
      color: "#5C5847",
      fontSize: 13.5,
      marginBottom: 2,
    },

    productSubtotal: {
      color: "#1F4D3A",
      fontWeight: "700",
      fontSize: 13.5,
      marginTop: 4,
    },

    actionRow: {
      flexDirection: "row",
      marginTop: 16,
      gap: 10,
    },

    callBtn: {
      flex: 1,
      backgroundColor:
        "#FFF",
      borderWidth: 1.5,
      borderColor: "#1F4D3A",
      paddingVertical: 13,
      borderRadius: 14,
      alignItems: "center",
      flexDirection: "row",
      justifyContent:
        "center",
    },

    whatsappBtn: {
      flex: 1,
      backgroundColor:
        "#25D366",
      paddingVertical: 13,
      borderRadius: 14,
      alignItems: "center",
      flexDirection: "row",
      justifyContent:
        "center",
    },

    btnText: {
      color: "#FFF",
      fontWeight: "800",
      marginLeft: 7,
      fontSize: 13.5,
    },

    callBtnText: {
      color: "#1F4D3A",
      fontWeight: "800",
      marginLeft: 7,
      fontSize: 13.5,
    },

    timeline: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 15,
    },

    timelineText: {
      marginLeft: 12,
      color: "#8A8578",
      fontSize: 14.5,
      fontWeight: "500",
    },

    timelineTextActive: {
      color: "#17140F",
      fontWeight: "700",
    },

    mainBtn: {
      backgroundColor:
        "#17140F",
      padding: 18,
      borderRadius: 16,
      alignItems: "center",
      marginTop: 6,
    },

    mainBtnText: {
      color: "#FFF",
      fontWeight: "800",
      fontSize: 16,
    },
  });