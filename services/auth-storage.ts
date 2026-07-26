import * as SecureStore from "expo-secure-store";

export const saveToken = async (
  token: string,
) => {
  await SecureStore.setItemAsync(
    "token",
    token,
  );
};

export const getToken =
  async () => {
    return await SecureStore.getItemAsync(
      "token",
    );
  };

export const saveUser =
  async (user: any) => {
    await SecureStore.setItemAsync(
      "user",
      JSON.stringify(
        user,
      ),
    );
  };

export const getUser =
  async () => {
    const user =
      await SecureStore.getItemAsync(
        "user",
      );

    return user
      ? JSON.parse(
          user,
        )
      : null;
  };

export const logout =
  async () => {
    await SecureStore.deleteItemAsync(
      "token",
    );

    await SecureStore.deleteItemAsync(
      "user",
    );
  };