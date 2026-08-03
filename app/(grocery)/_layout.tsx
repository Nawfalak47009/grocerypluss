import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#16A34A",
        tabBarInactiveTintColor: "#94A3B8",
        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },
      }}
    >
      {/* Home */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="home"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* Browse Agencies */}
      <Tabs.Screen
        name="browse-agencies"
        options={{
          title: "Agencies",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="business"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* Marketplace */}
      <Tabs.Screen
        name="products/index"
        options={{
          title: "Products",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="cube"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* Cart */}
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="cart"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* Orders */}
      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="receipt"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* Profile */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person"
              size={size}
              color={color}
            />
          ),
        }}
      />

     {/* Hidden Screens */}

<Tabs.Screen
  name="agency/[id]"
  options={{
    href: null,
  }}
/>

<Tabs.Screen
  name="products/[agencyId]"
  options={{
    href: null,
  }}
/>

<Tabs.Screen
  name="products/[id]"
  options={{
    href: null,
  }}
/>

<Tabs.Screen
  name="checkout"
  options={{
    href: null,
  }}
/>

<Tabs.Screen
  name="order-success"
  options={{
    href: null,
  }}
/>

<Tabs.Screen
  name="orders/[id]"
  options={{
    href: null,
  }}
/>
    </Tabs>
  );
}