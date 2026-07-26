import { router } from "expo-router";
import { useState } from "react";

import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { registerShop } from "@/services/auth";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function GroceryRegister() {
  const [loading, setLoading] =
    useState(false);

  const [shopName, setShopName] =
    useState("");

  const [ownerName, setOwnerName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [pincode, setPincode] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const onSubmit = async () => {
    try {
      setLoading(true);

      if (
        !shopName ||
        !ownerName ||
        !email ||
        !phone ||
        !address ||
        !pincode ||
        !category ||
        !password
      ) {
        Alert.alert(
          "Validation Error",
          "Please fill all fields.",
        );

        return;
      }

      if (
        password !==
        confirmPassword
      ) {
        Alert.alert(
          "Validation Error",
          "Passwords do not match.",
        );

        return;
      }

      const response =
        await registerShop({
          shopName,
          ownerName,
          email,
          phone,
          address,
          pincode,
          category,
          password,
        });

      Alert.alert(
        "Success",
        "Shop registered successfully!",
      );

      router.replace({
        pathname:
          "/(auth)/shop-documents",
        params: {
          userId:
            response.id,
        },
      });
    } catch (error: any) {
      Alert.alert(
        "Registration Failed",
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
      <View
        style={
          styles.header
        }
      >
        <Text
          style={
            styles.logo
          }
        >
          RetailBridge
        </Text>

        <Text
          style={
            styles.heading
          }
        >
          Grocery Shop
          Registration
        </Text>

        <Text
          style={
            styles.subtitle
          }
        >
          Register your
          grocery shop and
          connect with
          agencies across
          India.
        </Text>
      </View>

      <View
        style={styles.card}
      >
        <Input
          label="Shop Name"
          value={shopName}
          placeholder="Raja Stores"
          onChangeText={
            setShopName
          }
        />

        <Input
          label="Owner Name"
          value={ownerName}
          placeholder="Owner Name"
          onChangeText={
            setOwnerName
          }
        />

        <Input
          label="Email"
          value={email}
          placeholder="Email"
          onChangeText={
            setEmail
          }
        />

        <Input
          label="Phone"
          value={phone}
          placeholder="Phone Number"
          onChangeText={
            setPhone
          }
        />

        <Input
          label="Address"
          value={address}
          placeholder="Shop Address"
          onChangeText={
            setAddress
          }
        />

        <Input
          label="Pincode"
          value={pincode}
          placeholder="600001"
          onChangeText={
            setPincode
          }
        />

        <Input
          label="Category"
          value={category}
          placeholder="General Store"
          onChangeText={
            setCategory
          }
        />

        <Input
          label="Password"
          value={password}
          placeholder="Password"
          secureTextEntry
          onChangeText={
            setPassword
          }
        />

        <Input
          label="Confirm Password"
          value={
            confirmPassword
          }
          placeholder="Confirm Password"
          secureTextEntry
          onChangeText={
            setConfirmPassword
          }
        />

        <Button
          title={
            loading
              ? "Registering..."
              : "Continue"
          }
          loading={
            loading
          }
          onPress={
            onSubmit
          }
        />

        <Text
          style={
            styles.footer
          }
        >
          Already have an
          account?
        </Text>

        <Text
          onPress={() =>
            router.push(
              "/(auth)/grocery-login",
            )
          }
          style={
            styles.login
          }
        >
          Login Here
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

    header: {
      marginTop: 40,
      marginBottom: 24,
    },

    logo: {
      fontSize: 18,
      fontWeight:
        "700",
      color: "#16A34A",
    },

    heading: {
      fontSize: 32,
      fontWeight:
        "700",
      marginTop: 10,
      color: "#0F172A",
    },

    subtitle: {
      marginTop: 10,
      color: "#64748B",
      lineHeight: 22,
    },

    card: {
      backgroundColor:
        "#FFFFFF",

      padding: 24,

      borderRadius: 24,

      shadowColor:
        "#000",

      shadowOpacity:
        0.05,

      shadowRadius: 10,

      elevation: 4,
    },

    footer: {
      marginTop: 24,
      textAlign:
        "center",
      color: "#64748B",
    },

    login: {
      marginTop: 8,
      textAlign:
        "center",
      color: "#2563EB",
      fontWeight:
        "700",
    },
  });