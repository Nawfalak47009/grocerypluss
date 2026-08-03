import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";

import { getOrder } from "@/services/shop";

export default function OrderDetails() {
  const { id } = useLocalSearchParams();

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<any>(null);

  async function loadOrder() {
    try {
      const data = await getOrder(id as string);
      setOrder(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrder();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0F7B4C" />
        <Text style={styles.loaderText}>Loading order details…</Text>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.loader}>
        <Ionicons name="alert-circle-outline" size={48} color="#8A968F" />
        <Text style={styles.notFoundText}>Order not found</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>Order Details</Text>

      <SectionTitle icon="document-text-outline" title="Order Info" first />

      <View style={styles.card}>
        <Row
          label="Order Number"
          value={order.orderNumber ?? order.id.slice(0, 8)}
        />

        <StatusRow status={order.status} />

        <Row label="Agency" value={order.agency?.agencyName ?? "-"} />

        <Row label="Owner" value={order.agency?.ownerName ?? "-"} />

        <Row label="Agency Phone" value={order.agency?.phone ?? "-"} />

        <Row
          label="Order Date"
          value={new Date(order.createdAt).toLocaleString()}
        />

        <Row label="Total" value={`₹${order.totalAmount ?? 0}`} last />
      </View>

      <SectionTitle icon="location-outline" title="Delivery" />

      <View style={styles.card}>
        <Row label="Address" value={order.shop?.address ?? "-"} />

        <Row label="Pincode" value={order.shop?.pincode ?? "-"} />


        <Row
          label="Scheduled"
          value={
            order.scheduledDate
              ? new Date(order.scheduledDate).toLocaleDateString()
              : "-"
          }
          last
        />
      </View>

      <SectionTitle icon="navigate-outline" title="Tracking" />

      <View style={styles.card}>
        <Timeline title="Pending" active />

        <Timeline
          title="Accepted"
          active={[
            "ACCEPTED",
            "SCHEDULED",
            "OUT_FOR_DELIVERY",
            "DELIVERED",
          ].includes(order.status)}
        />

        <Timeline
          title="Scheduled"
          active={[
            "SCHEDULED",
            "OUT_FOR_DELIVERY",
            "DELIVERED",
          ].includes(order.status)}
        />

        <Timeline
          title="Out For Delivery"
          active={["OUT_FOR_DELIVERY", "DELIVERED"].includes(order.status)}
        />

        <Timeline title="Delivered" active={order.status === "DELIVERED"} last />
      </View>

      <SectionTitle icon="cube-outline" title="Products" />

      <View style={styles.card}>
        {order.items.map((item: any, index: number) => (
          <View
            key={item.id}
            style={[
              styles.productRow,
              index === order.items.length - 1 && styles.productRowLast,
            ]}
          >
            <View style={styles.imageWrap}>
              <Image source={{ uri: item.image }} style={styles.image} />
            </View>

            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.productName} numberOfLines={1}>
                {item.name}
              </Text>

              <Text style={styles.productInfo}>{item.quantityPerUnit}</Text>

              <Text style={styles.productInfo}>Qty : {item.quantity}</Text>
            </View>

            <Text style={styles.price}>₹{item.subtotal}</Text>
          </View>
        ))}
      </View>

      <SectionTitle icon="calculator-outline" title="Bill Summary" />

      <View style={styles.card}>
        <Row label="Items" value={String(order.totalItems)} />

        <Row label="Quantity" value={String(order.totalQuantity)} />

        <Row label="Delivery" value="FREE" highlight />

        <View style={styles.divider} />

        <Row label="Total" value={`₹${order.totalAmount}`} bold last />
      </View>

      {order.status === "DELIVERED" && (
        <>
          <SectionTitle icon="gift-outline" title="Rewards" />

          <View style={styles.reward}>
            <View style={styles.rewardIconWrap}>
              <Ionicons name="gift" size={26} color="#0F7B4C" />
            </View>

            <Text style={styles.rewardText}>
              You earned <Text style={styles.rewardPoints}>+5 Points</Text>
            </Text>
          </View>
        </>
      )}
    </ScrollView>
  );
}

function SectionTitle({
  icon,
  title,
  first,
}: {
  icon: any;
  title: string;
  first?: boolean;
}) {
  return (
    <View style={[styles.sectionHeader, first && styles.sectionHeaderFirst]}>
      <Ionicons name={icon} size={16} color="#0F7B4C" />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

function Row({
  label,
  value,
  highlight,
  bold,
  last,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  bold?: boolean;
  last?: boolean;
}) {
  return (
    <View style={[styles.row, last && styles.rowLast]}>
      <Text style={[styles.label, bold && styles.labelBold]}>{label}</Text>

      <Text
        style={[
          styles.value,
          highlight && styles.valueHighlight,
          bold && styles.valueBold,
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

function StatusRow({ status }: { status: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>Status</Text>

      <View style={styles.statusBadge}>
        <Text style={styles.statusBadgeText}>{status}</Text>
      </View>
    </View>
  );
}

function Timeline({
  title,
  active,
  last,
}: {
  title: string;
  active: boolean;
  last?: boolean;
}) {
  return (
    <View style={[styles.timelineRow, last && styles.timelineRowLast]}>
      <Ionicons
        name={active ? "checkmark-circle" : "ellipse-outline"}
        size={22}
        color={active ? "#0F7B4C" : "#C7D6CD"}
      />

      <Text style={[styles.timelineText, active && styles.timelineTextActive]}>
        {title}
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

  notFoundText: {
    color: "#5B6B63",
    fontSize: 15,
    fontWeight: "600",
    marginTop: 8,
  },

  heading: {
    marginTop: 55,
    fontSize: 28,
    fontWeight: "800",
    color: "#10241B",
    letterSpacing: -0.3,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 24,
    marginBottom: 12,
  },

  sectionHeaderFirst: {
    marginTop: 20,
  },

  title: {
    fontSize: 16,
    fontWeight: "800",
    color: "#10241B",
  },

  card: {
    backgroundColor: "#FFFFFF",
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
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  rowLast: {
    marginBottom: 0,
  },

  label: {
    color: "#5B6B63",
    flex: 1,
    fontSize: 14,
  },

  labelBold: {
    fontWeight: "700",
    color: "#10241B",
  },

  value: {
    flex: 1,
    textAlign: "right",
    fontWeight: "700",
    color: "#10241B",
    fontSize: 14,
  },

  valueHighlight: {
    color: "#0F7B4C",
    fontWeight: "700",
  },

  valueBold: {
    fontWeight: "800",
    fontSize: 18,
  },

  divider: {
    height: 1,
    backgroundColor: "#EEF3F0",
    marginBottom: 16,
  },

  statusBadge: {
    backgroundColor: "#E3F3EA",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  statusBadgeText: {
    color: "#0F7B4C",
    fontWeight: "700",
    fontSize: 11.5,
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },

  productRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F5F2",
    paddingBottom: 18,
  },

  productRowLast: {
    marginBottom: 0,
    borderBottomWidth: 0,
    paddingBottom: 0,
  },

  imageWrap: {
    width: 68,
    height: 68,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#F0F6F2",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  productName: {
    fontSize: 15.5,
    fontWeight: "700",
    color: "#10241B",
  },

  productInfo: {
    color: "#5B6B63",
    marginTop: 3,
    fontSize: 12.5,
  },

  price: {
    fontSize: 16.5,
    fontWeight: "800",
    color: "#0F7B4C",
  },

  timelineRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  timelineRowLast: {
    marginBottom: 0,
  },

  timelineText: {
    marginLeft: 12,
    color: "#8A968F",
    fontSize: 14.5,
  },

  timelineTextActive: {
    color: "#10241B",
    fontWeight: "700",
  },

  reward: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E9F3EE",
    shadowColor: "#0B3D26",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },

  rewardIconWrap: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#E3F3EA",
    justifyContent: "center",
    alignItems: "center",
  },

  rewardText: {
    marginTop: 12,
    fontSize: 16,
    color: "#3A473F",
  },

  rewardPoints: {
    fontWeight: "800",
    color: "#0F7B4C",
  },
});