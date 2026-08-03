import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { Alert } from "react-native";
import { router } from "expo-router";

import { storage } from "@/lib/storage";
import { getProfile } from "@/services/shop";

export default function ProfileScreen() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);

  const logout = () => {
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
          await storage.logout();

          router.replace("/splash");
        },
      },
    ],
  );
};

  async function loadProfile() {
    try {
      const data = await getProfile();
      setProfile(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProfile();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0F7B4C" />
        <Text style={styles.loaderText}>Loading profile…</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.loader}>
        <Ionicons name="alert-circle-outline" size={48} color="#8A968F" />
        <Text style={styles.loaderText}>Unable to load profile</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.avatarRing}>
          <View style={styles.avatar}>
            <Ionicons name="storefront" size={38} color="#0F7B4C" />
          </View>
        </View>

        <Text style={styles.shopName}>{profile.shop.shopName}</Text>

        <Text style={styles.owner}>{profile.shop.ownerName}</Text>

        <View style={styles.verified}>
          <Ionicons name="checkmark-circle" size={16} color="#0F7B4C" />

          <Text style={styles.verifyText}>Verified Shop</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <StatBox
          icon="receipt-outline"
          title="Orders"
          value={profile.stats.totalOrders}
        />

        <StatBox
          icon="checkmark-done-outline"
          title="Delivered"
          value={profile.stats.deliveredOrders}
        />
      </View>

      <View style={styles.statsRow}>
        <StatBox
          icon="time-outline"
          title="Pending"
          value={profile.stats.pendingOrders}
        />

        <StatBox
          icon="business-outline"
          title="Agencies"
          value={profile.stats.connectedAgencies}
        />
      </View>

      <View style={styles.rewardCard}>
        <View style={styles.rewardIconWrap}>
          <Ionicons name="gift" size={26} color="#FFF" />
        </View>

        <View style={{ marginLeft: 16 }}>
          <Text style={styles.rewardTitle}>Reward Points</Text>

          <Text style={styles.rewardValue}>{profile.shop.rewardPoints}</Text>
        </View>
      </View>

      <View style={styles.walletCard}>
        <View style={styles.walletTitleRow}>
          <Ionicons name="wallet-outline" size={15} color="#0F7B4C" />
          <Text style={styles.cardTitle}>Wallet Balance</Text>
        </View>

        <Text style={styles.walletAmount}>₹{profile.shop.walletBalance}</Text>

        <TouchableOpacity activeOpacity={0.9} style={styles.withdrawBtn}>
          <Ionicons name="arrow-up-circle-outline" size={18} color="#FFF" />
          <Text style={styles.withdrawText}>Withdraw</Text>
        </TouchableOpacity>

        <TouchableOpacity
  activeOpacity={0.9}
  style={styles.logoutBtn}
  onPress={logout}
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
    </ScrollView>
  );
}

function StatBox({ icon, title, value }: any) {
  return (
    <View style={styles.statBox}>
      <View style={styles.statIconWrap}>
        <Ionicons name={icon} size={16} color="#0F7B4C" />
      </View>

      <Text style={styles.statValue}>{value}</Text>

      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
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

  container: {
    flex: 1,
    backgroundColor: "#F4F9F6",
  },

  header: {
    alignItems: "center",
    paddingTop: 70,
    paddingBottom: 28,
  },

  avatarRing: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: "#E3F3EA",
    justifyContent: "center",
    alignItems: "center",
  },

  logoutBtn: {
  marginHorizontal: 18,
  marginTop: 22,
  backgroundColor: "#DC2626",
  paddingVertical: 16,
  borderRadius: 16,
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  gap: 10,
  shadowColor: "#DC2626",
  shadowOpacity: 0.25,
  shadowRadius: 8,
  elevation: 5,
},

logoutText: {
  color: "#FFF",
  fontWeight: "700",
  fontSize: 16,
},

  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#0F7B4C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },

  shopName: {
    fontSize: 24,
    fontWeight: "800",
    color: "#10241B",
    marginTop: 16,
    letterSpacing: -0.3,
  },

  owner: {
    color: "#5B6B63",
    marginTop: 4,
    fontSize: 13.5,
  },

  verified: {
    flexDirection: "row",
    marginTop: 12,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E1EEE6",
  },

  verifyText: {
    marginLeft: 6,
    color: "#0F7B4C",
    fontWeight: "700",
    fontSize: 12.5,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    marginBottom: 14,
    gap: 14,
  },

  statBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E9F3EE",
    shadowColor: "#0B3D26",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },

  statIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#E3F3EA",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  statValue: {
    fontSize: 25,
    fontWeight: "800",
    color: "#10241B",
  },

  statTitle: {
    marginTop: 5,
    color: "#5B6B63",
    fontSize: 12.5,
    fontWeight: "600",
  },

  rewardCard: {
    backgroundColor: "#0F7B4C",
    marginHorizontal: 18,
    borderRadius: 18,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 18,
    shadowColor: "#0F7B4C",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 5,
  },

  rewardIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },

  rewardTitle: {
    color: "#DDF3E6",
    fontSize: 13,
    fontWeight: "600",
  },

  rewardValue: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 3,
  },

  walletCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 18,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E9F3EE",
    shadowColor: "#0B3D26",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },

  walletTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  cardTitle: {
    color: "#5B6B63",
    fontSize: 12.5,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },

  walletAmount: {
    fontSize: 30,
    fontWeight: "800",
    color: "#10241B",
    marginTop: 10,
  },

  withdrawBtn: {
    marginTop: 18,
    backgroundColor: "#0F7B4C",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#0F7B4C",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },

  withdrawText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },
});