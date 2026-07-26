import * as DocumentPicker from "expo-document-picker";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import { useState } from "react";

import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import { api } from "@/lib/api";
import { uploadDocument } from "@/services/documents";

import Button from "@/components/ui/Button";

export default function AgencyDocuments() {
  const { userId } =
    useLocalSearchParams();

  console.log(
    "USER ID:",
    userId
  );

  const [loading, setLoading] =
    useState(false);

  const [aadhaar, setAadhaar] =
    useState<any>(null);

  const [gst, setGst] =
    useState<any>(null);

  const [pan, setPan] =
    useState<any>(null);

  const [license, setLicense] =
    useState<any>(null);

  const pickFile = async (
    setter: any,
  ) => {
    try {
      const result =
        await DocumentPicker.getDocumentAsync({
          copyToCacheDirectory: true,
          multiple: false,
        });

      if (result.canceled) {
        return;
      }

      setter(
        result.assets[0],
      );
    } catch {
      Alert.alert(
        "Error",
        "Unable to pick document.",
      );
    }
  };

  const onSubmit = async () => {
  try {
    setLoading(true);

    if (
      !aadhaar ||
      !gst ||
      !pan ||
      !license
    ) {
      Alert.alert(
        "Validation Error",
        "Please upload all required documents."
      );

      return;
    }

    const aadhaarResponse =
      await uploadDocument(aadhaar);

    const gstResponse =
      await uploadDocument(gst);

    const panResponse =
      await uploadDocument(pan);

    const licenseResponse =
      await uploadDocument(
        license
      );

    await api.patch(
      "/users/submit",
      {
        userId,
        aadhaar:
          aadhaarResponse.url,
        gst:
          gstResponse.url,
        pan:
          panResponse.url,
        license:
          licenseResponse.url,
      }
    );

    Alert.alert(
      "Application Submitted",
      "Your documents have been submitted successfully."
    );

    router.replace({
  pathname:
    "/(auth)/pending-approval",
  params: {
    userId: userId as string,
  },
});
  } catch (error: any) {
    console.log(
      "API ERROR:",
      JSON.stringify(
        error?.response?.data,
        null,
        2
      )
    );

    const message =
      error?.response?.data?.message;

    Alert.alert(
      "Submission Failed",
      Array.isArray(message)
        ? message.join("\n")
        : message ||
            "Something went wrong."
    );
  } finally {
    setLoading(false);
  }
};

  const uploadedCount = [
    aadhaar,
    gst,
    pan,
    license,
  ].filter(Boolean).length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Decorative gradient header */}
      <LinearGradient
        colors={["#0F172A", "#1E293B"]}
        style={styles.hero}
      >
        <View style={styles.decorCircleLarge} />
        <View style={styles.decorCircleSmall} />
        <View style={styles.decorRing} />

        <View style={styles.iconBadge}>
          <Ionicons
            name="document-attach-outline"
            size={26}
            color="#22C55E"
          />
        </View>

        <Text style={styles.heading}>Upload Documents</Text>

        <Text style={styles.subtitle}>
          Please upload all required documents for verification
        </Text>

        {/* Progress indicator */}
        <View style={styles.progressRow}>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${(uploadedCount / 4) * 100}%` },
              ]}
            />
          </View>
          <Text style={styles.progressLabel}>
            {uploadedCount}/4 uploaded
          </Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <DocumentCard
          icon="card-outline"
          title="Aadhaar Card"
          value={aadhaar?.name}
          onPress={() => pickFile(setAadhaar)}
        />

        <DocumentCard
          icon="receipt-outline"
          title="GST Certificate"
          value={gst?.name}
          onPress={() => pickFile(setGst)}
        />

        <DocumentCard
          icon="document-text-outline"
          title="PAN Card"
          value={pan?.name}
          onPress={() => pickFile(setPan)}
        />

        <DocumentCard
          icon="ribbon-outline"
          title="Agency License"
          value={license?.name}
          onPress={() => pickFile(setLicense)}
        />

        <View style={{ marginTop: 8 }}>
          <Button
            title={
              loading
                ? "Submitting..."
                : "Submit Application"
            }
            loading={loading}
            onPress={onSubmit}
          />
        </View>

        <View style={styles.noteRow}>
          <Ionicons
            name="information-circle-outline"
            size={14}
            color="#94A3B8"
          />
          <Text style={styles.note}>
            Accepted formats: PDF, JPG, PNG. Max file size 5MB per
            document.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

function DocumentCard({
  icon,
  title,
  value,
  onPress,
}: any) {
  const isUploaded = !!value;

  return (
    <View
      style={[
        styles.card,
        isUploaded && styles.cardUploaded,
      ]}
    >
      <View style={styles.cardTopRow}>
        <View
          style={[
            styles.cardIcon,
            {
              backgroundColor: isUploaded
                ? "#DCFCE7"
                : "#F1F5F9",
            },
          ]}
        >
          <Ionicons
            name={icon}
            size={20}
            color={isUploaded ? "#16A34A" : "#64748B"}
          />
        </View>

        <View style={{ flex: 1 }}>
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

        {isUploaded && (
          <Ionicons
            name="checkmark-circle"
            size={20}
            color="#16A34A"
          />
        )}
      </View>

      <View style={{ marginTop: 14 }}>
        <Button
          title={isUploaded ? "Change File" : "Choose File"}
          onPress={onPress}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  hero: {
    paddingTop: 56,
    paddingBottom: 32,
    paddingHorizontal: 24,
    alignItems: "center",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: "hidden",
  },

  decorCircleLarge: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(34,197,94,0.10)",
    top: -70,
    right: -50,
  },

  decorCircleSmall: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "rgba(37,99,235,0.14)",
    bottom: -30,
    left: -30,
  },

  decorRing: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.08)",
    top: 20,
    left: 24,
  },

  iconBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "rgba(34,197,94,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFFFFF",
    textAlign: "center",
  },

  subtitle: {
    marginTop: 8,
    color: "#94A3B8",
    fontSize: 13.5,
    textAlign: "center",
    lineHeight: 19,
    maxWidth: 280,
  },

  progressRow: {
    width: "100%",
    marginTop: 22,
    alignItems: "center",
  },

  progressTrack: {
    width: "100%",
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.12)",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 3,
    backgroundColor: "#22C55E",
  },

  progressLabel: {
    marginTop: 8,
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "600",
  },

  content: {
    paddingHorizontal: 24,
    marginTop: 24,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#EEF2F6",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },

  cardUploaded: {
    borderColor: "#BBF7D0",
    backgroundColor: "#FAFFFB",
  },

  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  cardIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  cardTitle: {
    fontSize: 15.5,
    fontWeight: "700",
    color: "#0F172A",
  },

  fileName: {
    marginTop: 3,
    color: "#94A3B8",
    fontSize: 12.5,
  },

  fileNameUploaded: {
    color: "#16A34A",
    fontWeight: "600",
  },

  noteRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    marginTop: 16,
    paddingHorizontal: 4,
  },

  note: {
    flex: 1,
    color: "#94A3B8",
    fontSize: 11.5,
    lineHeight: 17,
  },
});