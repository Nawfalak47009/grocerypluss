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

import { api } from "@/lib/api";
import { uploadDocument } from "@/services/documents";

import Button from "@/components/ui/Button";

export default function ShopDocuments() {
  const { userId } =
    useLocalSearchParams();

  const [loading, setLoading] =
    useState(false);

  const [aadhaar, setAadhaar] =
    useState<any>(null);

  const [shopPhoto, setShopPhoto] =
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
        "Unable to pick file.",
      );
    }
  };

  const onSubmit = async () => {
    try {
      setLoading(true);

      if (
        !aadhaar ||
        !shopPhoto
      ) {
        Alert.alert(
          "Validation Error",
          "Please upload all documents.",
        );

        return;
      }

      const aadhaarResponse =
        await uploadDocument(
          aadhaar,
        );

      const shopPhotoResponse =
        await uploadDocument(
          shopPhoto,
        );

      await api.patch(
        "/shops/submit",
        {
          userId,

          aadhaar:
            aadhaarResponse.url,

          shopPhoto:
            shopPhotoResponse.url,
        },
      );

      Alert.alert(
        "Success",
        "Documents submitted successfully.",
      );

      router.replace({
  pathname:
    "/(auth)/pending-approval",
  params: {
    userId:
      userId as string,
  },
});
    } catch (error: any) {
      Alert.alert(
        "Submission Failed",
        error.response?.data
          ?.message ??
          "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={
        styles.container
      }
      contentContainerStyle={{
        padding: 24,
      }}
    >
      <Text
        style={
          styles.heading
        }
      >
        Upload Documents
      </Text>

      <Text
        style={
          styles.subtitle
        }
      >
        Upload your Aadhaar
        Card and Shop Photo.
      </Text>

      <DocumentCard
        title="Aadhaar Card"
        value={
          aadhaar?.name
        }
        onPress={() =>
          pickFile(
            setAadhaar,
          )
        }
      />

      <DocumentCard
        title="Shop Photo"
        value={
          shopPhoto?.name
        }
        onPress={() =>
          pickFile(
            setShopPhoto,
          )
        }
      />

      <Button
        title={
          loading
            ? "Submitting..."
            : "Submit Documents"
        }
        loading={
          loading
        }
        onPress={
          onSubmit
        }
      />
    </ScrollView>
  );
}

function DocumentCard({
  title,
  value,
  onPress,
}: any) {
  return (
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
        {title}
      </Text>

      <Text
        style={
          styles.fileName
        }
      >
        {value ??
          "No file selected"}
      </Text>

      <Button
        title="Choose File"
        onPress={
          onPress
        }
      />
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F8FAFC",
    },

    heading: {
      fontSize: 32,
      fontWeight:
        "700",
      marginTop: 40,
      color: "#0F172A",
    },

    subtitle: {
      marginTop: 10,
      marginBottom: 30,
      color: "#64748B",
    },

    card: {
      backgroundColor:
        "#FFFFFF",

      padding: 20,

      borderRadius: 20,

      marginBottom: 16,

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

    fileName: {
      marginVertical:
        12,

      color:
        "#64748B",
    },
  });