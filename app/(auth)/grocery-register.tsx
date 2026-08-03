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

import { registerShop } from "@/services/auth";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

function AnimatedField({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(14)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(index * 60),
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 320,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          friction: 8,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View
      style={{ opacity, transform: [{ translateY }] }}
    >
      {children}
    </Animated.View>
  );
}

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

  // ----- Animation refs (visual only, no logic touched) -----
  const badgeScale = useRef(new Animated.Value(0)).current;
  const headingOpacity = useRef(new Animated.Value(0)).current;
  const headingTranslateY = useRef(new Animated.Value(14)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(24)).current;
  const blobPulse = useRef(new Animated.Value(0)).current;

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
        Animated.timing(blobPulse, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(blobPulse, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const blobScale = blobPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.15],
  });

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
    <LinearGradient
      colors={["#F0FDF4", "#F8FAFC", "#EFF6FF"]}
      style={styles.gradientRoot}
    >
      {/* Decorative blobs */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.blobTop,
          { transform: [{ scale: blobScale }] },
        ]}
      />
      <View pointerEvents="none" style={styles.blobBottom} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
      >
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Animated.View
              style={[
                styles.logoBadge,
                { transform: [{ scale: badgeScale }] },
              ]}
            >
              <Text style={styles.logo}>
                Grocery +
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
              Grocery Shop
              Registration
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
              Register your
              grocery shop and
              connect with
              agencies across
              India.
            </Animated.Text>
          </View>

          <Animated.View
            style={[
              styles.card,
              {
                opacity: cardOpacity,
                transform: [{ translateY: cardTranslateY }],
              },
            ]}
          >
            <AnimatedField index={0}>
              <Input
                label="Shop Name"
                value={shopName}
                placeholder="Raja Stores"
                onChangeText={
                  setShopName
                }
              />
            </AnimatedField>

            <AnimatedField index={1}>
              <Input
                label="Owner Name"
                value={ownerName}
                placeholder="Owner Name"
                onChangeText={
                  setOwnerName
                }
              />
            </AnimatedField>

            <AnimatedField index={2}>
              <Input
                label="Email"
                value={email}
                placeholder="Email"
                onChangeText={
                  setEmail
                }
              />
            </AnimatedField>

            <AnimatedField index={3}>
              <Input
                label="Phone"
                value={phone}
                placeholder="Phone Number"
                onChangeText={
                  setPhone
                }
              />
            </AnimatedField>

            <AnimatedField index={4}>
              <Input
                label="Address"
                value={address}
                placeholder="Shop Address"
                onChangeText={
                  setAddress
                }
              />
            </AnimatedField>

            <AnimatedField index={5}>
              <Input
                label="Pincode"
                value={pincode}
                placeholder="600001"
                onChangeText={
                  setPincode
                }
              />
            </AnimatedField>

            <AnimatedField index={6}>
              <Input
                label="Category"
                value={category}
                placeholder="General Store"
                onChangeText={
                  setCategory
                }
              />
            </AnimatedField>

            <AnimatedField index={7}>
              <Input
                label="Password"
                value={password}
                placeholder="Password"
                secureTextEntry
                onChangeText={
                  setPassword
                }
              />
            </AnimatedField>

            <AnimatedField index={8}>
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
            </AnimatedField>

            <AnimatedField index={9}>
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
            </AnimatedField>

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
          </Animated.View>

          {/* Extra spacer so the last field/button always clears the keyboard */}
          <View style={{ height: 60 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles =
  StyleSheet.create({
    gradientRoot: {
      flex: 1,
    },

    blobTop: {
      position: "absolute",
      width: 220,
      height: 220,
      borderRadius: 110,
      backgroundColor: "rgba(34,197,94,0.10)",
      top: -80,
      right: -60,
    },

    blobBottom: {
      position: "absolute",
      width: 180,
      height: 180,
      borderRadius: 90,
      backgroundColor: "rgba(37,99,235,0.08)",
      bottom: -60,
      left: -50,
    },

    container: {
      flex: 1,
    },

    scrollContent: {
      padding: 24,
      flexGrow: 1,
    },

    header: {
      marginTop: 40,
      marginBottom: 24,
    },

    logoBadge: {
      alignSelf: "flex-start",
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
        "#16A34A",

      shadowOpacity:
        0.08,

      shadowOffset: { width: 0, height: 8 },

      shadowRadius: 20,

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