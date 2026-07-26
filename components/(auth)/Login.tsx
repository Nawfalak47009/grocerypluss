import { useState } from "react";
import { router } from "expo-router";
import {
  Alert,
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { login } from "@/services/auth";
import { storage } from "@/lib/storage";

interface Props {
  role: "AGENCY" | "SHOP";
}

export default function Login({
  role,
}: Props) {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const onSubmit = async () => {
    try {
      setLoading(true);

      const response =
        await login(
          email,
          password,
        );

      console.log(
        "LOGIN:",
        response,
      );

      // Save token
      await storage.setToken(
        response.accessToken,
      );

      // Pending
      if (
        response.user.status ===
        "PENDING"
      ) {
        router.replace({
          pathname:
            "/(auth)/pending-approval",
          params: {
            userId:
              response.user.id,
          },
        });

        return;
      }

      // Wrong portal
      if (
        response.user.role !== role
      ) {
        Alert.alert(
          "Access Denied",
          `Please use ${response.user.role} login.`,
        );

        return;
      }

      // Save user
      await storage.setUser(
        response.user,
      );

      console.log(
        "TOKEN:",
        await storage.getToken(),
      );

      console.log(
        "USER:",
        await storage.getUser(),
      );

      // Redirect
      if (
        response.user.role ===
        "AGENCY"
      ) {
        router.replace(
          "/(agency)",
        );
      } else {
        router.replace(
          "/(shop)",
        );
      }
    } catch (error: any) {
      console.log(error);

      Alert.alert(
        "Login Failed",
        error.response?.data
          ?.message ||
          "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {role} LOGIN
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={onSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator
            color="#fff"
          />
        ) : (
          <Text
            style={
              styles.buttonText
            }
          >
            LOGIN
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent:
        "center",
      padding: 20,
      backgroundColor:
        "#fff",
    },

    title: {
      fontSize: 30,
      fontWeight: "700",
      textAlign: "center",
      marginBottom: 30,
    },

    input: {
      borderWidth: 1,
      borderColor:
        "#ddd",
      borderRadius: 10,
      padding: 15,
      marginBottom: 15,
    },

    button: {
      backgroundColor:
        "#2563EB",
      padding: 15,
      borderRadius: 10,
      alignItems:
        "center",
    },

    buttonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "700",
    },
  });