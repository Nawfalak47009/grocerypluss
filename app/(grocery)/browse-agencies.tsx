import { useCallback, useEffect, useRef, useState } from "react";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Animated,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";

import { getAgencies } from "@/services/agencies";

export default function BrowseAgencies() {
  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);

  const [search, setSearch] = useState("");

  const [agencies, setAgencies] = useState<any[]>([]);

  const loadAgencies = useCallback(
  async (loader = true) => {
    try {
      if (loader) {
        setLoading(true);
      }

      const data = await getAgencies();

      setAgencies(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  },
  [],
);

useFocusEffect(
  useCallback(() => {
    loadAgencies();
  }, [loadAgencies]),
);

  const filtered = agencies.filter((agency) =>
  (agency.agencyName ?? "")
    .toLowerCase()
    .includes(search.toLowerCase())
);

  // Search box focus animation
  const [searchFocused, setSearchFocused] = useState(false);
  const searchScale = useRef(new Animated.Value(1)).current;

  const onSearchFocus = () => {
    setSearchFocused(true);
    Animated.spring(searchScale, {
      toValue: 1.02,
      friction: 6,
      useNativeDriver: true,
    }).start();
  };

  const onSearchBlur = () => {
    setSearchFocused(false);
    Animated.spring(searchScale, {
      toValue: 1,
      friction: 6,
      useNativeDriver: true,
    }).start();
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2E5E45" />
        <Text style={styles.loaderText}>Finding agencies…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>SUPPLIER DIRECTORY</Text>

      <View style={styles.iconBadge}>
        <Ionicons name="storefront-outline" size={22} color="#2E5E45" />
      </View>

      <Text style={styles.heading}>Browse Agencies</Text>

      <Text style={styles.subtitle}>Find wholesale suppliers near you</Text>

      <Animated.View
        style={[
          styles.searchBox,
          searchFocused && styles.searchBoxFocused,
          { transform: [{ scale: searchScale }] },
        ]}
      >
        <Ionicons
          name="search"
          size={19}
          color={searchFocused ? "#2E5E45" : "#B9AF9E"}
        />

        <TextInput
          placeholder="Search agencies..."
          value={search}
          onChangeText={setSearch}
          onFocus={onSearchFocus}
          onBlur={onSearchBlur}
          style={styles.input}
          placeholderTextColor="#B9AF9E"
        />
      </Animated.View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadAgencies(false);
            }}
            tintColor="#2E5E45"
          />
        }
        renderItem={({ item, index }) => (
          <AgencyCard item={item} index={index} />
        )}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="business-outline" size={44} color="#B9AF9E" />
            </View>

            <Text style={styles.emptyTitle}>No Agencies Found</Text>

            <Text style={styles.emptyText}>
              No approved agencies are available.
            </Text>
          </View>
        )}
      />
    </View>
  );
}


function AgencyCard({
  item,
  index,
}: {
  item: any;
  index: number;
}) {
  const fadeAnim = useRef(
    new Animated.Value(0),
  ).current;

  const slideAnim = useRef(
    new Animated.Value(14),
  ).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 350,
        delay: Math.min(index, 8) * 60,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 350,
        delay: Math.min(index, 8) * 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        {
          opacity: fadeAnim,
          transform: [
            {
              translateY: slideAnim,
            },
          ],
        },
      ]}
    >
      <Pressable
        style={styles.card}
        android_ripple={{
          color: "#EAF2ED",
        }}
        onPress={() =>
          router.push({
            pathname:
              "/(grocery)/agency/[id]",
            params: {
              id: item.id,
            },
          })
        }
      >
        <View style={styles.logo}>
          <Ionicons
            name="business"
            size={26}
            color="#2E5E45"
          />
        </View>

        <View
          style={{
            flex: 1,
            marginLeft: 14,
          }}
        >
          <Text
            style={styles.name}
            numberOfLines={1}
          >
            {item.agencyName}
          </Text>

          <Text
            style={styles.owner}
            numberOfLines={1}
          >
            {item.ownerName}
          </Text>

          <View style={styles.addressRow}>
            <Ionicons
              name="location-outline"
              size={13}
              color="#B9AF9E"
            />

            <Text
              style={styles.address}
              numberOfLines={1}
            >
              {item.address}
            </Text>
          </View>

          <View style={styles.categoriesContainer}>
            {(item.categories ?? []).map(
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

        <View
          style={{
            alignItems: "flex-end",
          }}
        >
          <View
            style={
              styles.verifiedDot
            }
          >
            <Ionicons
              name="checkmark"
              size={12}
              color="#F7F4EE"
            />
          </View>

          <Ionicons
            name="chevron-forward"
            size={19}
            color="#B9AF9E"
            style={{
              marginTop: 18,
            }}
          />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F4EE",
    padding: 20,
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

  eyebrow: {
    marginTop: 52,
    fontSize: 11,
    fontWeight: "700",
    color: "#2E5E45",
    letterSpacing: 1.4,
  },

  iconBadge: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#EAF2ED",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 14,
  },

  heading: {
    marginTop: 14,
    fontSize: 28,
    fontWeight: "800",
    color: "#171310",
    letterSpacing: -0.6,
  },

  subtitle: {
    marginTop: 4,
    color: "#6B655D",
    marginBottom: 18,
    fontSize: 14,
  },

  searchBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    borderWidth: 1.5,
    borderColor: "#DFD8CB",
  },

  searchBoxFocused: {
    borderColor: "#2E5E45",
  },

  input: {
    flex: 1,
    padding: 14,
    color: "#171310",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#EAE3D6",
    elevation: 2,
    shadowColor: "#171310",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  logo: {
    width: 58,
    height: 58,
    borderRadius: 15,
    backgroundColor: "#EAF2ED",
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
    color: "#171310",
  },

  owner: {
    marginTop: 3,
    color: "#6B655D",
    fontSize: 13,
  },

  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 4,
  },

  categoriesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },

  categoryChip: {
    backgroundColor: "#F7F4EE",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 6,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: "#EAE3D6",
  },

  categoryText: {
    color: "#2E5E45",
    fontSize: 11,
    fontWeight: "700",
  },

  address: {
    color: "#9A9186",
    fontSize: 12,
    flexShrink: 1,
  },

  verifiedDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#2E5E45",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

  empty: {
    marginTop: 90,
    alignItems: "center",
  },

  emptyIconCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#DFD8CB",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
  },

  emptyTitle: {
    marginTop: 18,
    fontSize: 20,
    fontWeight: "800",
    color: "#171310",
  },

  emptyText: {
    marginTop: 8,
    color: "#6B655D",
    textAlign: "center",
    fontSize: 14,
  },
});