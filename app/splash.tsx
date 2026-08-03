import { router } from "expo-router";
import { useEffect } from "react";
import {
  ActivityIndicator,
  View,
} from "react-native";

import { storage } from "@/lib/storage";

export default function Splash() {
  useEffect(() => {
    const check = async () => {
      try {
        const token = await storage.getToken();
        const user = await storage.getUser();

        // Not logged in
        if (!token || !user) {
          router.replace("/");
          return;
        }

        // Logged in
        if (user.role === "AGENCY") {
          router.replace("/(agency)");
          return;
        }

        if (user.role === "SHOP") {
          router.replace("/(shop)");
          return;
        }

        // Unknown role
        await storage.logout();
        router.replace("/");
      } catch (error) {
        console.log(error);

        await storage.logout();
        router.replace("/");
      }
    };

    check();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
      }}
    >
      <ActivityIndicator
        size="large"
        color="#16A34A"
      />
    </View>
  );
}