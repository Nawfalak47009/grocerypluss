import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "retailbridge_token";
const USER_KEY = "retailbridge_user";

export const storage = {
  async setToken(token: string) {
    await AsyncStorage.setItem(
      TOKEN_KEY,
      token,
    );
  },

  async getToken() {
    return AsyncStorage.getItem(
      TOKEN_KEY,
    );
  },

  async setUser(user: any) {
    await AsyncStorage.setItem(
      USER_KEY,
      JSON.stringify(user),
    );
  },

  async getUser() {
    const user =
      await AsyncStorage.getItem(
        USER_KEY,
      );

    return user
      ? JSON.parse(user)
      : null;
  },

  async removeToken() {
    await AsyncStorage.removeItem(
      TOKEN_KEY,
    );
  },

  async logout() {
    await AsyncStorage.multiRemove([
      TOKEN_KEY,
      USER_KEY,
    ]);
  },

  async clear() {
    await AsyncStorage.clear();
  },
};