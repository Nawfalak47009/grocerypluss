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

import { registerAgency } from "@/services/auth";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function AgencyRegister() {
  const [loading, setLoading] =
    useState(false);

  const [agencyName, setAgencyName] =
    useState("");

  const [ownerName, setOwnerName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [gst, setGst] =
    useState("");

  const [pan, setPan] =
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
        !agencyName ||
        !ownerName ||
        !email ||
        !phone ||
        !address ||
        !gst ||
        !pan ||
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
  await registerAgency({
    agencyName,
    ownerName,
    email,
    phone,
    address,
    gst,
    pan,
    category,
    password,
  });

console.log(
  "REGISTER RESPONSE:",
  response
);

Alert.alert(
  "Success",
  "Agency registered successfully! Please upload your documents."
);

router.replace({
  pathname:
    "/(auth)/agency-documents",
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
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Decorative gradient header */}
        <LinearGradient
          colors={["#0F172A", "#1E293B"]}
          style={styles.hero}
        >
          <View style={styles.decorCircleLarge} />
          <View style={styles.decorCircleSmall} />
          <View style={styles.decorRing} />

          <View style={styles.logoRow}>
            <View style={styles.logoBadge}>
              <MaterialCommunityIcons
                name="cart-variant"
                size={20}
                color="#22C55E"
              />
            </View>
            <Text style={styles.logo}>
              Grocery<Text style={{ color: "#22C55E" }}>+</Text>
            </Text>
          </View>

          <Text style={styles.heading}>Agency Registration</Text>

          <Text style={styles.subtitle}>
            Register your business and connect with grocery shops
            across India
          </Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.cardGlow} />

          <View style={styles.card}>
            {/* Section: Business Info */}
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, { backgroundColor: "#DBEAFE" }]}>
                <Ionicons name="business-outline" size={16} color="#2563EB" />
              </View>
              <Text style={styles.sectionTitle}>Business Information</Text>
            </View>

            <View style={styles.fieldGroup}>
              <Input
                label="Agency Name"
                value={agencyName}
                placeholder="Balaji Agencies"
                onChangeText={setAgencyName}
              />

              <Input
                label="Owner Name"
                value={ownerName}
                placeholder="Owner Name"
                onChangeText={setOwnerName}
              />

              <Input
                label="Category"
                value={category}
                placeholder="Snacks, Dairy, Oils"
                onChangeText={setCategory}
              />
            </View>

            <View style={styles.divider} />

            {/* Section: Contact */}
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, { backgroundColor: "#DCFCE7" }]}>
                <Ionicons name="call-outline" size={16} color="#16A34A" />
              </View>
              <Text style={styles.sectionTitle}>Contact Details</Text>
            </View>

            <View style={styles.fieldGroup}>
              <Input
                label="Email"
                value={email}
                placeholder="Email"
                onChangeText={setEmail}
              />

              <Input
                label="Phone"
                value={phone}
                placeholder="Phone Number"
                onChangeText={setPhone}
              />

              <Input
                label="Address"
                value={address}
                placeholder="Business Address"
                onChangeText={setAddress}
              />
            </View>

            <View style={styles.divider} />

            {/* Section: Tax / Legal IDs */}
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, { backgroundColor: "#FEF3C7" }]}>
                <Ionicons name="document-text-outline" size={16} color="#B45309" />
              </View>
              <Text style={styles.sectionTitle}>Tax & Legal Details</Text>
            </View>

            <View style={styles.fieldGroup}>
              <Input
                label="GST"
                value={gst}
                placeholder="GST Number"
                onChangeText={setGst}
              />

              <Input
                label="PAN"
                value={pan}
                placeholder="PAN Number"
                onChangeText={setPan}
              />
            </View>

            <View style={styles.divider} />

            {/* Section: Security */}
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, { backgroundColor: "#EDE9FE" }]}>
                <Ionicons name="lock-closed-outline" size={16} color="#7C3AED" />
              </View>
              <Text style={styles.sectionTitle}>Account Security</Text>
            </View>

            <View style={styles.fieldGroup}>
              <Input
                label="Password"
                value={password}
                placeholder="Password"
                secureTextEntry
                onChangeText={setPassword}
              />

              <Input
                label="Confirm Password"
                value={confirmPassword}
                placeholder="Confirm Password"
                secureTextEntry
                onChangeText={setConfirmPassword}
              />
            </View>

            <View style={{ marginTop: 8 }}>
              <Button
                title="Register Agency"
                loading={loading}
                onPress={onSubmit}
              />
            </View>

            <View style={styles.footerRow}>
              <Text style={styles.footer}>Already have an account?</Text>
              <Text
                onPress={() => router.push("/(auth)/login")}
                style={styles.login}
              >
                Login Here
              </Text>
            </View>
          </View>

          <View style={styles.noteRow}>
            <Ionicons
              name="shield-checkmark-outline"
              size={14}
              color="#94A3B8"
            />
            <Text style={styles.note}>
              Your details are reviewed and approved by administrators
              before access is granted.
            </Text>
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
    paddingTop: 56,
    paddingBottom: 40,
    paddingHorizontal: 24,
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
    bottom: 10,
    right: 40,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  logoBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "rgba(34,197,94,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    fontSize: 17,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  heading: {
    fontSize: 28,
    fontWeight: "800",
    marginTop: 20,
    color: "#FFFFFF",
  },

  subtitle: {
    marginTop: 8,
    color: "#94A3B8",
    lineHeight: 20,
    fontSize: 13.5,
    maxWidth: 300,
  },

  content: {
    paddingHorizontal: 24,
    marginTop: -24,
  },

  cardGlow: {
    position: "absolute",
    top: 30,
    left: 40,
    right: 40,
    height: 160,
    backgroundColor: "#2563EB",
    opacity: 0.05,
    borderRadius: 40,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 24,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 6,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },

  sectionIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },

  fieldGroup: {
    gap: 4,
  },

  divider: {
    height: 1,
    backgroundColor: "#EEF2F6",
    marginVertical: 22,
  },

  footerRow: {
    marginTop: 22,
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },

  footer: {
    textAlign: "center",
    color: "#64748B",
    fontSize: 13.5,
  },

  login: {
    textAlign: "center",
    color: "#2563EB",
    fontWeight: "700",
    fontSize: 13.5,
  },

  noteRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    marginTop: 18,
    paddingHorizontal: 8,
  },

  note: {
    flex: 1,
    color: "#94A3B8",
    fontSize: 11.5,
    lineHeight: 17,
  },
});