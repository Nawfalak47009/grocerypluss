import { useCallback, useEffect, useRef, useState } from "react";

import {
  ActivityIndicator,
  Animated,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Alert } from "react-native";

import { router } from "expo-router";

import { storage } from "@/lib/storage";

import { Ionicons } from "@expo/vector-icons";

import { getDashboard } from "@/services/agency";

export default function AgencyProfileScreen() {
  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [dashboard, setDashboard] =
    useState<any>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const loadDashboard =
    async () => {
      try {
        const data =
          await getDashboard();

        setDashboard(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };

  useEffect(() => {
    loadDashboard();
  }, []);

  useEffect(() => {
    if (!loading) {
      fadeAnim.setValue(0);

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }).start();
    }
  }, [loading]);

  const onRefresh =
    useCallback(() => {
      setRefreshing(true);
      loadDashboard();
    }, []);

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

  const agency =
    dashboard.agency;

  const stats =
    dashboard.stats;

  const statCards = [
    {
      key: "revenue",
      icon: "cash" as const,
      value: `₹${stats.totalRevenue}`,
      label: "Revenue",
      tint: "#1F4D3A",
      tintSoft: "#E4EFE7",
    },
    {
      key: "products",
      icon: "cube" as const,
      value: stats.totalProducts,
      label: "Products",
      tint: "#1D4ED8",
      tintSoft: "#E1EBFD",
    },
    {
      key: "orders",
      icon: "cart" as const,
      value: stats.totalOrders,
      label: "Orders",
      tint: "#B45309",
      tintSoft: "#FBEBD1",
    },
    {
      key: "delivered",
      icon: "checkmark-circle" as const,
      value: stats.deliveredOrders,
      label: "Delivered",
      tint: "#1F4D3A",
      tintSoft: "#DFF1E4",
    },
    {
      key: "shops",
      icon: "people" as const,
      value: stats.connectedShops,
      label: "Shops",
      tint: "#6D28D9",
      tintSoft: "#EDE4FB",
    },
    {
      key: "cases",
      icon: "trending-up" as const,
      value: stats.totalCasesSold,
      label: "Cases Sold",
      tint: "#B91C1C",
      tintSoft: "#FBE1DE",
    },
  ];

  const handleLogout = () => {
  Alert.alert(
    "Logout",
    "Are you sure you want to logout?",
    [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            await storage.logout();

            // Go through Splash so it decides where to navigate
            router.replace("/splash");
          } catch (err) {
            console.log(err);
          }
        },
      },
    ],
  );
};

  return (
    <SafeAreaView
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={
              refreshing
            }
            onRefresh={
              onRefresh
            }
            tintColor="#1F4D3A"
          />
        }
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [14, 0],
                }),
              },
            ],
          }}
        >
          <Text style={styles.eyebrow}>
            AGENCY · PROFILE
          </Text>

          <Text style={styles.title}>
            Agency Dashboard
          </Text>

          <Text style={styles.subtitle}>
            Business Overview
          </Text>

          {/* PROFILE */}
          <View style={styles.profileCard}>
            <View
              style={styles.profileHeader}
            >
              <View
                style={styles.logo}
              >
                <Ionicons
                  name="business"
                  size={36}
                  color="#1F4D3A"
                />
              </View>

              <View
                style={{
                  flex: 1,
                }}
              >
                <Text
                  style={
                    styles.agencyName
                  }
                  numberOfLines={1}
                >
                  {agency.agencyName}
                </Text>

                <Text
                  style={
                    styles.owner
                  }
                >
                  {agency.ownerName}
                </Text>
              </View>
            </View>

            <View style={styles.profileDivider} />

            <View
              style={
                styles.infoRow
              }
            >
              <View style={styles.infoIconWrap}>
                <Ionicons
                  name="call"
                  size={15}
                  color="#1F4D3A"
                />
              </View>

              <Text
                style={
                  styles.infoText
                }
              >
                {agency.phone}
              </Text>
            </View>

            <View
              style={[
                styles.infoRow,
                { marginBottom: 0 },
              ]}
            >
              <View style={styles.infoIconWrap}>
                <Ionicons
                  name="location"
                  size={15}
                  color="#1F4D3A"
                />
              </View>

              <Text
                style={
                  styles.infoText
                }
              >
                {agency.address ||
                  "No Address"}
              </Text>
            </View>
          </View>

          {/* STATS */}
          <View style={styles.statsGrid}>
            {statCards.map((stat) => (
              <View key={stat.key} style={styles.statCard}>
                <View
                  style={[
                    styles.statIconBadge,
                    { backgroundColor: stat.tintSoft },
                  ]}
                >
                  <Ionicons
                    name={stat.icon}
                    size={22}
                    color={stat.tint}
                  />
                </View>

                <Text style={styles.statValue} numberOfLines={1}>
                  {stat.value}
                </Text>

                <Text style={styles.statLabel}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>

          {/* SALES ANALYTICS */}
          <View style={styles.section}>
            <SectionHeader
              icon="stats-chart-outline"
              title="Sales Analytics"
            />

            <View style={styles.analyticsCard}>
              <AnalyticsRow
                label="Active Products"
                value={stats.activeProducts}
              />

              <AnalyticsRow
                label="Out of Stock"
                value={stats.outOfStock}
                color="#B91C1C"
              />

              <AnalyticsRow
                label="Pending Orders"
                value={stats.pendingOrders}
                color="#B45309"
              />

              <AnalyticsRow
                label="Delivered Orders"
                value={stats.deliveredOrders}
                color="#1F4D3A"
                last
              />
            </View>
          </View>

          {/* TOP PRODUCTS */}
          <View style={styles.section}>
            <SectionHeader
              icon="trophy-outline"
              title="Top Selling Products"
            />

            <View style={styles.listCard}>
              {dashboard.topProducts.length ===
              0 ? (
                <Text
                  style={
                    styles.emptyText
                  }
                >
                  No sales yet
                </Text>
              ) : (
                dashboard.topProducts.map(
                  (
                    product: any,
                    index: number,
                  ) => (
                    <View
                      key={index}
                      style={[
                        styles.listRow,
                        index === dashboard.topProducts.length - 1 && {
                          borderBottomWidth: 0,
                          paddingBottom: 0,
                        },
                      ]}
                    >
                      <View
                        style={{
                          flexDirection:
                            "row",
                          alignItems:
                            "center",
                          flex: 1,
                        }}
                      >
                        <Text
                          style={
                            styles.rank
                          }
                        >
                          {index === 0
                            ? "🥇"
                            : index ===
                                1
                              ? "🥈"
                              : index ===
                                  2
                                ? "🥉"
                                : `${index + 1}.`}
                        </Text>

                        <View style={{ flex: 1 }}>
                          <Text
                            style={
                              styles.productName
                            }
                            numberOfLines={1}
                          >
                            {
                              product.name
                            }
                          </Text>

                          <Text
                            style={
                              styles.productSold
                            }
                          >
                            {
                              product.sold
                            }{" "}
                            Cases Sold
                          </Text>
                        </View>
                      </View>
                    </View>
                  ),
                )
              )}
            </View>
          </View>

          {/* TOP SHOPS */}
          <View style={styles.section}>
            <SectionHeader
              icon="star-outline"
              title="Top Customer Shops"
            />

            <View style={styles.listCard}>
              {dashboard.topShops.length ===
              0 ? (
                <Text
                  style={
                    styles.emptyText
                  }
                >
                  No customer data
                </Text>
              ) : (
                dashboard.topShops.map(
                  (
                    shop: any,
                    index: number,
                  ) => (
                    <View
                      key={index}
                      style={[
                        styles.listRow,
                        index === dashboard.topShops.length - 1 && {
                          borderBottomWidth: 0,
                          paddingBottom: 0,
                        },
                      ]}
                    >
                      <View
                        style={{
                          flexDirection:
                            "row",
                          alignItems:
                            "center",
                          flex: 1,
                        }}
                      >
                        <View
                          style={
                            styles.shopAvatar
                          }
                        >
                          <Text
                            style={
                              styles.shopAvatarText
                            }
                          >
                            {shop.shopName
                              ?.charAt(0)
                              .toUpperCase()}
                          </Text>
                        </View>

                        <View style={{ flex: 1 }}>
                          <Text
                            style={
                              styles.shopName
                            }
                            numberOfLines={1}
                          >
                            {shop.shopName}
                          </Text>

                          <Text
                            style={
                              styles.shopOrders
                            }
                          >
                            {shop.orders} Orders
                          </Text>
                        </View>
                      </View>

                      <Ionicons
                        name="chevron-forward"
                        size={19}
                        color="#B9B3A2"
                      />
                    </View>
                  ),
                )
              )}
            </View>
          </View>

          {/* BUSINESS SUMMARY */}
          <View style={styles.section}>
            <SectionHeader
              icon="document-text-outline"
              title="Business Summary"
            />

            <View style={styles.analyticsCard}>
              <AnalyticsRow
                label="Agency Name"
                value={agency.agencyName}
              />

              <AnalyticsRow
                label="Owner"
                value={agency.ownerName}
              />

              <AnalyticsRow
                label="Phone"
                value={agency.phone}
              />

              <AnalyticsRow
                label="Revenue"
                value={`₹${stats.totalRevenue}`}
                color="#1F4D3A"
              />

              <AnalyticsRow
                label="Products"
                value={stats.totalProducts}
              />

              <AnalyticsRow
                label="Connected Shops"
                value={stats.connectedShops}
              />

              <AnalyticsRow
                label="Orders"
                value={stats.totalOrders}
              />

              <AnalyticsRow
                label="Cases Sold"
                value={stats.totalCasesSold}
              />

              <AnalyticsRow
                label="RetailBridge"
                value="v1.0.0"
                last
              />
            </View>
            <TouchableOpacity
  style={styles.logoutButton}
  onPress={handleLogout}
>
  <Ionicons
    name="log-out-outline"
    size={22}
    color="#FFF"
  />

  <Text style={styles.logoutText}>
    Logout
  </Text>
</TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionHeader({
  icon,
  title,
}: any) {
  return (
    <View style={styles.sectionHeaderRow}>
      <View style={styles.sectionIconWrap}>
        <Ionicons name={icon} size={15} color="#1F4D3A" />
      </View>
      <Text style={styles.sectionTitle}>
        {title}
      </Text>
    </View>
  );
}

function AnalyticsRow({
  label,
  value,
  color,
  last,
}: any) {
  return (
    <View
      style={[
        styles.analyticsRow,
        last && {
          borderBottomWidth: 0,
          paddingBottom: 0,
          marginBottom: 0,
        },
      ]}
    >
      <Text style={styles.analyticsLabel}>
        {label}
      </Text>

      <Text
        style={[
          styles.analyticsValue,
          color && { color },
        ]}
        numberOfLines={1}
      >
        {value}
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
    },

    scrollContent: {
      paddingBottom: 48,
    },

    loader: {
      flex: 1,
      justifyContent:
        "center",
      alignItems:
        "center",
      backgroundColor: "#F5F1EA",
    },

    eyebrow: {
      marginTop: 22,
      marginHorizontal: 20,
      fontSize: 12,
      fontWeight: "800",
      color: "#1F4D3A",
      letterSpacing: 1.4,
    },

    logoutButton: {
  height: 58,
  marginHorizontal: 20,
  marginTop: 20,
  backgroundColor: "#DC2626",
  borderRadius: 16,
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "row",
  elevation: 3,
},

logoutText: {
  color: "#FFF",
  fontSize: 17,
  fontWeight: "700",
  marginLeft: 8,
},

    title: {
      fontSize: 30,
      fontWeight: "800",
      color: "#17140F",
      marginTop: 6,
      marginHorizontal: 20,
      letterSpacing: -0.4,
    },

    subtitle: {
      color: "#8A8578",
      marginHorizontal: 20,
      marginTop: 4,
      marginBottom: 20,
      fontSize: 14.5,
    },

    shopAvatar: {
  width: 46,
  height: 46,
  borderRadius: 23,
  backgroundColor: "#E4EFE7",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 13,
},

shopAvatarText: {
  fontWeight: "800",
  fontSize: 17,
  color: "#1F4D3A",
},

shopName: {
  fontSize: 15.5,
  fontWeight: "700",
  color: "#17140F",
},

shopOrders: {
  color: "#8A8578",
  marginTop: 3,
  fontSize: 13,
},

    section: {
  marginHorizontal: 20,
  marginTop: 8,
},

sectionHeaderRow: {
  flexDirection: "row",
  alignItems: "center",
  gap: 9,
  marginBottom: 14,
},

sectionIconWrap: {
  width: 28,
  height: 28,
  borderRadius: 10,
  backgroundColor: "#E4EFE7",
  alignItems: "center",
  justifyContent: "center",
},

sectionTitle: {
  fontSize: 18.5,
  fontWeight: "800",
  color: "#17140F",
},

analyticsCard: {
  backgroundColor: "#FFF",
  borderRadius: 22,
  padding: 20,
  marginBottom: 24,
  borderWidth: 1,
  borderColor: "#EFEAE0",
  shadowColor: "#17140F",
  shadowOpacity: 0.04,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 1,
},

analyticsRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingVertical: 12,
  marginBottom: 0,
  borderBottomWidth: 1,
  borderBottomColor: "#F2EEE4",
  gap: 12,
},

analyticsLabel: {
  color: "#8A8578",
  fontSize: 14.5,
},

analyticsValue: {
  fontWeight: "700",
  fontSize: 15,
  color: "#17140F",
  flexShrink: 1,
  textAlign: "right",
},

    profileCard: {
  backgroundColor: "#FFF",
  marginHorizontal: 20,
  borderRadius: 24,
  padding: 20,
  marginBottom: 20,
  borderWidth: 1,
  borderColor: "#EFEAE0",
  shadowColor: "#17140F",
  shadowOpacity: 0.05,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 6 },
  elevation: 2,
},

profileHeader: {
  flexDirection: "row",
  alignItems: "center",
},

logo: {
  width: 64,
  height: 64,
  borderRadius: 20,
  backgroundColor: "#E4EFE7",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 15,
},

agencyName: {
  fontSize: 20,
  fontWeight: "800",
  color: "#17140F",
},

owner: {
  color: "#8A8578",
  marginTop: 4,
  fontSize: 13.5,
  fontWeight: "500",
},

profileDivider: {
  height: 1,
  backgroundColor: "#EFEAE0",
  marginVertical: 16,
},

infoRow: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 12,
},

infoIconWrap: {
  width: 30,
  height: 30,
  borderRadius: 10,
  backgroundColor: "#E4EFE7",
  alignItems: "center",
  justifyContent: "center",
  marginRight: 11,
},

infoText: {
  color: "#3D3A31",
  flex: 1,
  fontSize: 14,
  fontWeight: "500",
},

statsGrid: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  paddingHorizontal: 20,
  gap: 14,
  marginBottom: 8,
},

statCard: {
  width: "47%",
  backgroundColor: "#FFF",
  borderRadius: 20,
  paddingVertical: 18,
  paddingHorizontal: 16,
  alignItems: "flex-start",
  borderWidth: 1,
  borderColor: "#EFEAE0",
  shadowColor: "#17140F",
  shadowOpacity: 0.04,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 1,
},

statIconBadge: {
  width: 42,
  height: 42,
  borderRadius: 14,
  alignItems: "center",
  justifyContent: "center",
  marginBottom: 12,
},

statValue: {
  fontSize: 22,
  fontWeight: "800",
  color: "#17140F",
},

statLabel: {
  color: "#8A8578",
  marginTop: 3,
  fontSize: 13,
  fontWeight: "500",
},

listCard: {
  backgroundColor: "#FFF",
  borderRadius: 22,
  padding: 20,
  marginBottom: 24,
  borderWidth: 1,
  borderColor: "#EFEAE0",
  shadowColor: "#17140F",
  shadowOpacity: 0.04,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 1,
},

listRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingVertical: 12,
  borderBottomWidth: 1,
  borderBottomColor: "#F2EEE4",
},

rank: {
  fontSize: 22,
  marginRight: 14,
},

productName: {
  fontSize: 15.5,
  fontWeight: "700",
  color: "#17140F",
},

productSold: {
  color: "#8A8578",
  marginTop: 3,
  fontSize: 13,
},

emptyText: {
  textAlign: "center",
  color: "#B9B3A2",
  paddingVertical: 16,
  fontSize: 14,
},
  });