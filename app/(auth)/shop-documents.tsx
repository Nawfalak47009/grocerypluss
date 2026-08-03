import * as DocumentPicker from "expo-document-picker";

import { router, useLocalSearchParams } from "expo-router";

import { useEffect, useRef, useState } from "react";

import {
  Alert,
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { api } from "@/lib/api";
import { uploadDocument } from "@/services/documents";

import Button from "@/components/ui/Button";

export default function ShopDocuments() {
  const { userId } = useLocalSearchParams();

  const [loading, setLoading] = useState(false);

  const [aadhaar, setAadhaar] = useState<any>(null);

  const [shopPhoto, setShopPhoto] = useState<any>(null);

  const pickFile = async (setter: any) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled) {
        return;
      }

      setter(result.assets[0]);
    } catch {
      Alert.alert("Error", "Unable to pick file.");
    }
  };

  const onSubmit = async () => {
    try {
      setLoading(true);

      if (!aadhaar || !shopPhoto) {
        Alert.alert("Validation Error", "Please upload all documents.");

        return;
      }

      const aadhaarResponse = await uploadDocument(aadhaar);

      const shopPhotoResponse = await uploadDocument(shopPhoto);

      await api.patch("/shops/submit", {
        userId,

        aadhaar: aadhaarResponse.url,

        shopPhoto: shopPhotoResponse.url,
      });

      Alert.alert("Success", "Documents submitted successfully.");

      router.replace({
        pathname: "/(auth)/pending-approval",
        params: {
          userId: userId as string,
        },
      });
    } catch (error: any) {
      Alert.alert(
        "Submission Failed",
        error.response?.data?.message ?? "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const completedCount = [aadhaar, shopPhoto].filter(Boolean).length;

  // Entrance animation for the whole screen content
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 450,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Progress bar animation
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(progressAnim, {
      toValue: completedCount / 2,
      friction: 7,
      tension: 60,
      useNativeDriver: false,
    }).start();
  }, [completedCount]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 24, paddingBottom: 48 }}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <View style={styles.iconBadge}>
          <Ionicons name="folder-open-outline" size={26} color="#16A34A" />
        </View>

        <Text style={styles.heading}>Upload Documents</Text>

        <Text style={styles.subtitle}>
          Upload your Aadhaar Card and Shop Photo to complete verification.
        </Text>

        {/* Progress bar */}
        <View style={styles.progressRow}>
          <View style={styles.progressTrack}>
            <Animated.View
              style={[styles.progressFill, { width: progressWidth }]}
            />
          </View>

          <Text style={styles.progressLabel}>{completedCount}/2</Text>
        </View>

        <DocumentCard
          icon="card-outline"
          title="Aadhaar Card"
          value={aadhaar?.name}
          onPress={() => pickFile(setAadhaar)}
        />

        <DocumentCard
          icon="storefront-outline"
          title="Shop Photo"
          value={shopPhoto?.name}
          onPress={() => pickFile(setShopPhoto)}
        />

        <View style={{ marginTop: 8 }}>
          <Button
            title={loading ? "Submitting..." : "Submit Documents"}
            loading={loading}
            onPress={onSubmit}
          />
        </View>
      </Animated.View>
    </ScrollView>
  );
}

function DocumentCard({ icon, title, value, onPress }: any) {
  const isUploaded = Boolean(value);

  const checkScale = useRef(new Animated.Value(isUploaded ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(checkScale, {
      toValue: isUploaded ? 1 : 0,
      friction: 5,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, [isUploaded]);

  return (
    <View style={[styles.card, isUploaded && styles.cardUploaded]}>
      <View style={styles.cardHeaderRow}>
        <View
          style={[
            styles.cardIconWrap,
            isUploaded && styles.cardIconWrapDone,
          ]}
        >
          <Ionicons
            name={icon}
            size={20}
            color={isUploaded ? "#16A34A" : "#64748B"}
          />
        </View>

        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text
            style={[
              styles.fileName,
              isUploaded && styles.fileNameUploaded,
            ]}
            numberOfLines={1}
          >
            {value ?? "No file selected"}
          </Text>
        </View>

        <Animated.View
          style={{
            transform: [{ scale: checkScale }],
            opacity: checkScale,
          }}
        >
          <View style={styles.checkCircle}>
            <Ionicons name="checkmark" size={14} color="#FFFFFF" />
          </View>
        </Animated.View>
      </View>

      <View style={{ marginTop: 14 }}>
        <Button
          title={isUploaded ? "Replace File" : "Choose File"}
          onPress={onPress}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0FDF4",
  },

  iconBadge: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },

  heading: {
    fontSize: 28,
    fontWeight: "800",
    marginTop: 18,
    color: "#052E16",
  },

  subtitle: {
    marginTop: 8,
    marginBottom: 22,
    color: "#4B5563",
    lineHeight: 20,
  },

  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    gap: 10,
  },

  progressTrack: {
    flex: 1,
    height: 8,
    borderRadius: 999,
    backgroundColor: "#DCFCE7",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#16A34A",
  },

  progressLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#16A34A",
    width: 30,
    textAlign: "right",
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 2,
    shadowColor: "#052E16",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  cardUploaded: {
    borderColor: "#BBF7D0",
    backgroundColor: "#F7FEF9",
  },

  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  cardIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },

  cardIconWrapDone: {
    backgroundColor: "#DCFCE7",
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
  },

  fileName: {
    marginTop: 4,
    color: "#94A3B8",
    fontSize: 13,
  },

  fileNameUploaded: {
    color: "#16A34A",
    fontWeight: "600",
  },

  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
});