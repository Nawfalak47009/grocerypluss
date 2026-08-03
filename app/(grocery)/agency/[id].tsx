import { useEffect, useRef, useState } from "react";

import {
  ActivityIndicator,
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";

import { getAgency } from "@/services/agency";

export default function AgencyDetails() {
  const { id } = useLocalSearchParams();

  const [loading, setLoading] = useState(true);

  const [agency, setAgency] = useState<any>(null);

 useEffect(() => {
  if (id) {
    loadAgency();
  }
}, [id]);

  async function loadAgency() {
  try {
    setLoading(true);

    const response = await getAgency(
      id as string,
    );

    if (!response?.agency) {
      setAgency(null);
      return;
    }

    setAgency(response.agency);
  } catch (error) {
    console.log(error);
    setAgency(null);
  } finally {
    setLoading(false);
  }
}

  // Entrance animation
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    if (!loading && agency) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [loading, agency]);

  // Button press animation
  const buttonScale = useRef(new Animated.Value(1)).current;

  const onButtonPressIn = () => {
    Animated.spring(buttonScale, {
      toValue: 0.96,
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

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2E5E45" />
      </View>
    );
  }

  if (!agency) {
    return (
      <View style={styles.loader}>
        <Ionicons name="alert-circle-outline" size={48} color="#B9AF9E" />
        <Text style={styles.notFoundText}>Agency not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={["#14231B", "#1F4A37", "#2E5E45"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View pointerEvents="none" style={styles.headerGlow} />

        <TouchableOpacity
          style={styles.back}
          onPress={() => router.back()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={22} color="#F7F4EE" />
        </TouchableOpacity>

        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            alignItems: "center",
          }}
        >
          <View style={styles.logo}>
            <Ionicons name="business" size={52} color="#2E5E45" />
          </View>

          <Text style={styles.agencyName}>{agency.agencyName}</Text>

          <Text style={styles.owner}>{agency.ownerName}</Text>
        </Animated.View>
      </LinearGradient>

      {/* Details */}
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <View style={styles.card}>
          <InfoRow icon="call-outline" title="Phone" value={agency.phone} />

          <InfoRow
            icon="location-outline"
            title="Address"
            value={agency.address}
          />

          <>
  <InfoRow
    icon="cube-outline"
    title="Products"
    value={`${agency.productCount}`}
  />

  <InfoRow
    icon="storefront-outline"
    title="Connected Shops"
    value={`${agency.shopCount ?? 0}`}
    isLast
  />
</>
        </View>

        <View style={styles.card}>
  <Text style={styles.sectionTitle}>
    Categories
  </Text>

  <View style={styles.categoryContainer}>
    {(agency.categories ?? []).map(
      (category: string) => (
        <View
          key={category}
          style={styles.categoryChip}
        >
          <Text style={styles.categoryText}>
            {category}
          </Text>
        </View>
      ),
    )}
  </View>
</View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>About Agency</Text>

          <Text style={styles.description}>
            {agency.description || "No description available."}
          </Text>
        </View>

        <Animated.View
          style={{
            transform: [{ scale: buttonScale }],
            marginHorizontal: 20,
            marginTop: 4,
          }}
        >
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.9}
            onPressIn={onButtonPressIn}
            onPressOut={onButtonPressOut}
            onPress={() =>
              router.push({
                pathname: "/(grocery)/products/[agencyId]",
                params: {
                  agencyId: agency.id,
                },
              })
            }
          >
            <Ionicons name="basket-outline" size={20} color="#F7F4EE" />

            <Text style={styles.buttonText}>Browse Products</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </ScrollView>
  );
}

function InfoRow({
  icon,
  title,
  value,
  isLast,
}: {
  icon: any;
  title: string;
  value: string;
  isLast?: boolean;
}) {
  return (
    <View style={[styles.infoRow, isLast && { marginBottom: 0 }]}>
      <View style={styles.infoIconWrap}>
        <Ionicons name={icon} size={18} color="#2E5E45" />
      </View>

      <View style={{ marginLeft: 14 }}>
        <Text style={styles.infoTitle}>{title}</Text>

        <Text style={styles.infoValue}>{value || "-"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F4EE",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F7F4EE",
    gap: 10,
  },

  notFoundText: {
    color: "#6B655D",
    fontSize: 15,
  },

  header: {
    paddingTop: 60,
    paddingBottom: 32,
    alignItems: "center",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: "hidden",
  },

  headerGlow: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.08)",
    top: -90,
    right: -60,
  },

  back: {
    position: "absolute",
    top: 60,
    left: 20,
    zIndex: 10,
  },

  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#F7F4EE",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "rgba(247,244,238,0.25)",
  },

  agencyName: {
    color: "#F7F4EE",
    fontSize: 25,
    fontWeight: "800",
    marginTop: 16,
    textAlign: "center",
    paddingHorizontal: 24,
    letterSpacing: -0.4,
  },

  owner: {
    color: "#C7DACC",
    fontSize: 15,
    marginTop: 5,
  },

  card: {
    marginHorizontal: 20,
    marginTop: 18,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "#EAE3D6",
    elevation: 2,
    shadowColor: "#171310",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  categoryContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  marginTop: 10,
},

categoryChip: {
  backgroundColor: "#F7F4EE",
  paddingHorizontal: 12,
  paddingVertical: 7,
  borderRadius: 18,
  marginRight: 8,
  marginBottom: 8,
  borderWidth: 1,
  borderColor: "#EAE3D6",
},

categoryText: {
  color: "#2E5E45",
  fontWeight: "700",
  fontSize: 12,
},

  infoIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: "#EAF2ED",
    alignItems: "center",
    justifyContent: "center",
  },

  infoTitle: {
    color: "#6B655D",
    fontSize: 12.5,
  },

  infoValue: {
    color: "#171310",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 2,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#171310",
    marginBottom: 10,
  },

  description: {
    color: "#6B655D",
    lineHeight: 22,
  },

  button: {
    backgroundColor: "#171310",
    borderRadius: 15,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 4,
    shadowColor: "#171310",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  buttonText: {
    color: "#F7F4EE",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 10,
  },
});