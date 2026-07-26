import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { storage } from "@/lib/storage";

import {
  getOrders,
  getProducts,
  getShops,
} from "@/services/agency";

export default function AgencyDashboard() {
  console.log("AGENCY DASHBOARD RENDERED");
  const [loading, setLoading] =
    useState(true);

  const [products, setProducts] =
    useState<any[]>([]);

  const [orders, setOrders] =
    useState<any[]>([]);

  const [shops, setShops] =
    useState<any[]>([]);

  useEffect(() => {
  (async () => {
    const token = await storage.getToken();
    const user = await storage.getUser();

    console.log("===========");
    console.log("DASHBOARD");
    console.log("TOKEN:", token);
    console.log("USER:", user);
    console.log("===========");

    loadData();
  })();
}, []);

  const loadData =
    async () => {
      try {
        const user =
          await storage.getUser();

        if (!user) {
          console.log(
            "No logged in user found.",
          );

          return;
        }

        console.log(
          "CURRENT USER:",
          user,
        );

        const productsData =
          await getProducts(
            user.id,
          );

        const ordersData =
          await getOrders(
            user.id,
          );

        const shopsData =
          await getShops(
            user.id,
          );

        setProducts(
          productsData,
        );

        setOrders(
          ordersData,
        );

        setShops(
          shopsData,
        );
      } catch (error) {
        console.log(
          "Dashboard Error:",
          error,
        );
      } finally {
        setLoading(false);
      }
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
          Loading Dashboard...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={
        styles.container
      }
      contentContainerStyle={{
        padding: 20,
      }}
    >
      <Text
        style={
          styles.title
        }
      >
        Welcome Back 👋
      </Text>

      <Text
        style={
          styles.subtitle
        }
      >
        Manage your
        products, orders
        and shops.
      </Text>

      <View
        style={
          styles.card
        }
      >
        <Text
          style={
            styles.cardTitle
          }
        >
          Products
        </Text>

        <Text
          style={
            styles.count
          }
        >
          {products.length}
        </Text>
      </View>

      <View
        style={
          styles.card
        }
      >
        <Text
          style={
            styles.cardTitle
          }
        >
          Orders
        </Text>

        <Text
          style={
            styles.count
          }
        >
          {orders.length}
        </Text>
      </View>

      <View
        style={
          styles.card
        }
      >
        <Text
          style={
            styles.cardTitle
          }
        >
          Shops
        </Text>

        <Text
          style={
            styles.count
          }
        >
          {shops.length}
        </Text>
      </View>

      <View
        style={
          styles.section
        }
      >
        <Text
          style={
            styles.sectionTitle
          }
        >
          Quick Actions
        </Text>

        <Text
          style={
            styles.item
          }
        >
          • Add Product
        </Text>

        <Text
          style={
            styles.item
          }
        >
          • View Orders
        </Text>

        <Text
          style={
            styles.item
          }
        >
          • Manage Shops
        </Text>

        <Text
          style={
            styles.item
          }
        >
          • Edit Profile
        </Text>
      </View>
    </ScrollView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F8FAFC",
    },

    loader: {
      flex: 1,
      justifyContent:
        "center",
      alignItems:
        "center",
      gap: 10,
    },

    title: {
      fontSize: 30,
      fontWeight:
        "700",
      color:
        "#0F172A",
      marginTop: 40,
    },

    subtitle: {
      color:
        "#64748B",
      marginTop: 8,
      marginBottom: 30,
    },

    card: {
      backgroundColor:
        "#FFFFFF",
      padding: 20,
      borderRadius: 20,
      marginBottom: 15,
      elevation: 4,
      shadowColor:
        "#000",
      shadowOpacity:
        0.05,
      shadowRadius: 10,
    },

    cardTitle: {
      fontSize: 18,
      fontWeight:
        "600",
      color:
        "#0F172A",
    },

    count: {
      fontSize: 36,
      fontWeight:
        "700",
      color:
        "#2563EB",
      marginTop: 10,
    },

    section: {
      marginTop: 20,
      backgroundColor:
        "#FFFFFF",
      padding: 20,
      borderRadius: 20,
    },

    sectionTitle: {
      fontSize: 20,
      fontWeight:
        "700",
      marginBottom: 15,
    },

    item: {
      fontSize: 16,
      marginBottom: 10,
      color:
        "#475569",
    },
  });