import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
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

function AnimatedSection({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(index * 90),
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 340,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          friction: 8,
          tension: 55,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }] }}>
      {children}
    </Animated.View>
  );
}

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

    const [description, setDescription] =
  useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  // ----- Animation refs (visual only, no logic touched) -----
  const badgeScale = useRef(new Animated.Value(0)).current;
  const headingOpacity = useRef(new Animated.Value(0)).current;
  const headingTranslateY = useRef(new Animated.Value(16)).current;
  const glowPulse = useRef(new Animated.Value(0)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(26)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(badgeScale, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(headingOpacity, {
          toValue: 1,
          duration: 380,
          useNativeDriver: true,
        }),
        Animated.timing(headingTranslateY, {
          toValue: 0,
          duration: 380,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(cardOpacity, {
          toValue: 1,
          duration: 380,
          useNativeDriver: true,
        }),
        Animated.spring(cardTranslateY, {
          toValue: 0,
          friction: 8,
          tension: 50,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 2800,
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0,
          duration: 2800,
          useNativeDriver: true,
        }),
      ])
    ).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const glowScale = glowPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.18],
  });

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
    description,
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
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Decorative gradient header — now colorful & animated */}
        <LinearGradient
          colors={["#0F172A", "#134E4A", "#15803D", "#22C55E"]}
          locations={[0, 0.35, 0.7, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <Animated.View
            style={[
              styles.decorCircleLarge,
              { transform: [{ scale: glowScale }] },
            ]}
          />
          <View style={styles.decorCircleSmall} />
          <View style={styles.decorRing} />

          <Animated.View
            style={[
              styles.logoRow,
              { transform: [{ scale: badgeScale }] },
            ]}
          >
            <View style={styles.logoBadge}>
              <MaterialCommunityIcons
                name="cart-variant"
                size={20}
                color="#4ADE80"
              />
            </View>
            <Text style={styles.logo}>
              Grocery<Text style={{ color: "#4ADE80" }}>+</Text>
            </Text>
          </Animated.View>

          <Animated.Text
            style={[
              styles.heading,
              {
                opacity: headingOpacity,
                transform: [{ translateY: headingTranslateY }],
              },
            ]}
          >
            Agency Registration
          </Animated.Text>

          <Animated.Text
            style={[
              styles.subtitle,
              {
                opacity: headingOpacity,
                transform: [{ translateY: headingTranslateY }],
              },
            ]}
          >
            Register your business and connect with grocery shops
            across India
          </Animated.Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.cardGlow} />

          <Animated.View
            style={[
              styles.card,
              {
                opacity: cardOpacity,
                transform: [{ translateY: cardTranslateY }],
              },
            ]}
          >
            {/* Section: Business Info */}
            <AnimatedSection index={0}>
              <View style={styles.sectionHeader}>
                <LinearGradient
                  colors={["#DBEAFE", "#BFDBFE"]}
                  style={styles.sectionIcon}
                >
                  <Ionicons name="business-outline" size={16} color="#2563EB" />
                </LinearGradient>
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

                <Input
  label="About Agency"
  value={description}
  placeholder="Tell customers about your agency"
  onChangeText={setDescription}
  multiline
/>
              </View>
            </AnimatedSection>

            <View style={styles.divider} />

            {/* Section: Contact */}
            <AnimatedSection index={1}>
              <View style={styles.sectionHeader}>
                <LinearGradient
                  colors={["#DCFCE7", "#BBF7D0"]}
                  style={styles.sectionIcon}
                >
                  <Ionicons name="call-outline" size={16} color="#16A34A" />
                </LinearGradient>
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
            </AnimatedSection>

            <View style={styles.divider} />

            {/* Section: Tax / Legal IDs */}
            <AnimatedSection index={2}>
              <View style={styles.sectionHeader}>
                <LinearGradient
                  colors={["#FEF3C7", "#FDE68A"]}
                  style={styles.sectionIcon}
                >
                  <Ionicons name="document-text-outline" size={16} color="#B45309" />
                </LinearGradient>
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
            </AnimatedSection>

            <View style={styles.divider} />

            {/* Section: Security */}
            <AnimatedSection index={3}>
              <View style={styles.sectionHeader}>
                <LinearGradient
                  colors={["#EDE9FE", "#DDD6FE"]}
                  style={styles.sectionIcon}
                >
                  <Ionicons name="lock-closed-outline" size={16} color="#7C3AED" />
                </LinearGradient>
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
            </AnimatedSection>

            <AnimatedSection index={4}>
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
            </AnimatedSection>
          </Animated.View>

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

          {/* Extra spacer so the last field/button always clears the keyboard */}
          <View style={{ height: 120 }} />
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

  scrollContent: {
    paddingBottom: 60,
    flexGrow: 1,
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
    backgroundColor: "rgba(74,222,128,0.16)",
    top: -70,
    right: -50,
  },

  decorCircleSmall: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "rgba(96,165,250,0.16)",
    bottom: -30,
    left: -30,
  },

  decorRing: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.10)",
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
    backgroundColor: "rgba(74,222,128,0.18)",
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
    color: "#E2E8F0",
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
    backgroundColor: "#22C55E",
    opacity: 0.06,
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