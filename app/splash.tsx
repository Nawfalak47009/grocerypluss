import { router } from "expo-router";
import { useEffect } from "react";
import {
  ActivityIndicator,
  View,
} from "react-native";

import { storage } from "@/lib/storage";

export default function Splash() {
  useEffect(() => {
    async function check() {
      const token =
        await storage.getToken();

      /**
       * Later:
       *
       * Decode JWT
       * Check role
       */

      if (token) {
        router.replace("/(shop)");
      } else {
        router.replace("/");
      }
    }

    check();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ActivityIndicator size="large" />
    </View>
  );
}