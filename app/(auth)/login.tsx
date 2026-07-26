import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { z } from "zod";

import { storage } from "@/lib/storage";
import { login } from "@/services/auth";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const schema = z.object({
  email: z
    .string()
    .email("Please enter a valid email."),
  password: z
    .string()
    .min(
      8,
      "Password must be at least 8 characters.",
    ),
});

interface Props {
  role: "SHOP" | "AGENCY";
}

export default function Login({
  role,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const onSubmit = async () => {
    try {
      setLoading(true);

      schema.parse({
        email,
        password,
      });

      

      const response = await login(
  email,
  password,
);

console.log(
  "LOGIN RESPONSE:",
  response,
);

// Pending approval
if (
  response.user.status ===
  "PENDING"
) {
  Alert.alert(
    "Pending Approval",
    "Your account is awaiting admin approval.",
  );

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
    response.user.role === "SHOP"
      ? "Please use the Grocery Login page."
      : "Please use the Agency Login page.",
  );

  return;
}

// SAVE TOKEN + USER
await storage.setToken(
  response.accessToken,
);

await storage.setUser(
  response.user,
);

console.log(
  "USER SAVED:",
  response.user,
);

const user =
  await storage.getUser();

console.log(
  "USER FROM STORAGE:",
  user,
);
const saved =
  await storage.getUser();

console.log(
  "USER FROM STORAGE:",
  saved,
);

console.log(
  "USER SAVED:",
  response.user,
);

// Redirect
// Redirect
if (response.user.role === "AGENCY") {
  console.log("Navigating to Agency Dashboard");

  router.replace("/(agency)");
} else {
  console.log("Navigating to Shop Dashboard");

  router.replace("/(shop)");
}
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        Alert.alert(
          "Validation Error",
          error.issues[0].message,
        );

        return;
      }

      Alert.alert(
        "Login Failed",
        error.response?.data
          ?.message ??
          "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === "ios"
          ? "padding"
          : "height"
      }
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Colorful gradient header */}
        <LinearGradient
          colors={["#4F46E5", "#7C3AED", "#DB2777"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.decorCircleLarge} />
          <View style={styles.decorCircleSmall} />
          <View style={styles.decorRing} />
          <View style={styles.decorDotGrid}>
            {Array.from({ length: 12 }).map((_, i) => (
              <View key={i} style={styles.decorDot} />
            ))}
          </View>

          <View style={styles.logoBadge}>
            <MaterialCommunityIcons
              name="cart-variant"
              size={30}
              color="#FDE047"
            />
          </View>

          <Text style={styles.logo}>
            Grocery<Text style={{ color: "#FDE047" }}>+</Text>
          </Text>

          <Text style={styles.subtitle}>
            Connecting Agencies & Grocery Shops
          </Text>
        </LinearGradient>

        {/* Form Card */}
        <View style={styles.content}>
          <View style={styles.cardGlow} />

          <View style={styles.card}>
            <View style={styles.headingRow}>
              <View>
                <Text style={styles.heading}>
  {role === "SHOP"
    ? "Grocery Login"
    : "Agency Login"}
</Text>
                <Text style={styles.description}>
  {role === "SHOP"
    ? "Login to access your grocery dashboard."
    : "Login to access your agency dashboard."}
</Text>
              </View>
              <View style={styles.headingIcon}>
                <Ionicons
                  name="log-in-outline"
                  size={22}
                  color="#7C3AED"
                />
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.fieldGroup}>
              <Input
                label="Email"
                value={email}
                placeholder="Enter your email"
                onChangeText={setEmail}
              />

              <Input
                label="Password"
                value={password}
                placeholder="Enter your password"
                secureTextEntry
                onChangeText={setPassword}
              />
            </View>

            <Text style={styles.forgot}>Forgot Password?</Text>

            <Button
              title="Login"
              loading={loading}
              onPress={onSubmit}
            />

            <View style={styles.footerRow}>
              <Ionicons
                name="shield-checkmark-outline"
                size={15}
                color="#94A3B8"
              />
              <Text style={styles.footer}>
                Accounts are approved by administrators before
                access is granted.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  hero: {
    paddingTop: 64,
    paddingBottom: 44,
    alignItems: "center",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: "hidden",
  },

  decorCircleLarge: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(253,224,71,0.14)",
    top: -80,
    right: -60,
  },

  decorCircleSmall: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.10)",
    bottom: -40,
    left: -30,
  },

  decorRing: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.14)",
    top: 30,
    left: 24,
  },

  decorDotGrid: {
    position: "absolute",
    top: 24,
    right: 28,
    width: 52,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },

  decorDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.35)",
  },

  logoBadge: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  logo: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.4,
  },

  subtitle: {
    marginTop: 6,
    color: "rgba(255,255,255,0.85)",
    fontSize: 13.5,
    textAlign: "center",
  },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: -28,
    paddingBottom: 32,
  },

  cardGlow: {
    position: "absolute",
    top: 40,
    left: 40,
    right: 40,
    height: 200,
    backgroundColor: "#7C3AED",
    opacity: 0.07,
    borderRadius: 40,
    transform: [{ scaleX: 1.1 }],
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 6,
  },

  headingRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  heading: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
  },

  description: {
    marginTop: 6,
    color: "#64748B",
    fontSize: 13.5,
    maxWidth: 220,
  },

  headingIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#EDE9FE",
    alignItems: "center",
    justifyContent: "center",
  },

  divider: {
    height: 1,
    backgroundColor: "#EEF2F6",
    marginTop: 20,
    marginBottom: 20,
  },

  fieldGroup: {
    gap: 4,
  },

  forgot: {
    textAlign: "right",
    color: "#7C3AED",
    fontWeight: "600",
    fontSize: 13,
    marginTop: 4,
    marginBottom: 24,
  },

  footerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    marginTop: 22,
    paddingHorizontal: 4,
  },

  footer: {
    flex: 1,
    color: "#94A3B8",
    lineHeight: 19,
    fontSize: 12,
  },
});