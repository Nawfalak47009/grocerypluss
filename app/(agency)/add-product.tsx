import * as ImagePicker from "expo-image-picker";

import { useState } from "react";
import { storage } from "@/lib/storage";

import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

import { createProduct } from "@/services/products";
import { uploadDocument } from "@/services/documents";

export default function AddProduct() {
  const [loading, setLoading] =
    useState(false);

  const [image, setImage] =
    useState<any>(null);

  const [name, setName] =
    useState("");

  const [unit, setUnit] =
    useState("");

  const [
    quantityPerUnit,
    setQuantityPerUnit,
  ] = useState("");

  const [price, setPrice] =
    useState("");

  const [stock, setStock] =
    useState("");

  const pickImage =
    async () => {
      const result =
        await ImagePicker.launchImageLibraryAsync(
          {
            mediaTypes:
              ImagePicker.MediaTypeOptions.Images,
            quality: 1,
          },
        );

      if (
        !result.canceled
      ) {
        setImage(
          result.assets[0],
        );
      }
    };

  const onSubmit = async () => {
  try {
    setLoading(true);

    if (
      !image ||
      !name ||
      !unit ||
      !quantityPerUnit ||
      !price ||
      !stock
    ) {
      Alert.alert(
        "Validation Error",
        "Please fill all fields."
      );
      return;
    }

    // Get logged in user
    const user = await storage.getUser();

    console.log("========== USER ==========");
    console.log(user);

    // Upload image
    const uploaded = await uploadDocument(image);

    console.log("========== UPLOAD RESPONSE ==========");
    console.log(uploaded);

    const payload = {
      agencyId:
        user?.agencyId ??
        user?.id ??
        "REPLACE_WITH_AGENCY_ID",

      name,

      image: uploaded?.url,

      unit,

      quantityPerUnit,

      price,

      stock,
    };

    console.log("========== PRODUCT PAYLOAD ==========");
    console.log(JSON.stringify(payload, null, 2));

    const response = await createProduct(payload);

    console.log("========== PRODUCT RESPONSE ==========");
    console.log(response);

    Alert.alert(
      "Success",
      "Product added successfully!"
    );

    router.back();
  } catch (error: any) {
    console.log("========== ERROR ==========");
    console.log(error);
    console.log(error?.response?.data);

    Alert.alert(
      "Error",
      JSON.stringify(
        error?.response?.data ??
          error?.message
      )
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
        padding: 20,
      }}
    >
      <Text
        style={
          styles.heading
        }
      >
        Add Product
      </Text>

      <Text
        style={
          styles.subtitle
        }
      >
        Add products to
        your inventory.
      </Text>

      <TouchableOpacity
        style={
          styles.imageContainer
        }
        onPress={
          pickImage
        }
      >
        {image ? (
          <Image
            source={{
              uri: image.uri,
            }}
            style={
              styles.image
            }
          />
        ) : (
          <Text>
            Select Product
            Image
          </Text>
        )}
      </TouchableOpacity>

      <Input
        label="Product Name"
        value={name}
        placeholder="Pepsi"
        onChangeText={
          setName
        }
      />

      <Input
        label="Unit"
        value={unit}
        placeholder="Case"
        onChangeText={
          setUnit
        }
      />

      <Input
        label="Quantity Per Unit"
        value={
          quantityPerUnit
        }
        placeholder="100"
        onChangeText={
          setQuantityPerUnit
        }
      />

      <Input
        label="Price"
        value={price}
        placeholder="1800"
        onChangeText={
          setPrice
        }
      />

      <Input
        label="Stock"
        value={stock}
        placeholder="50"
        onChangeText={
          setStock
        }
      />

      <Button
        title="Save Product"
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
    },

    subtitle: {
      color:
        "#64748B",

      marginBottom: 30,
    },

    imageContainer: {
      height: 180,

      backgroundColor:
        "#FFFFFF",

      borderRadius: 20,

      justifyContent:
        "center",

      alignItems:
        "center",

      marginBottom: 20,
    },

    image: {
      width: "100%",
      height: "100%",
      borderRadius: 20,
    },
  });