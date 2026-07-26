import { api } from "@/lib/api";

export async function getStatus(
  userId: string,
) {
  const response =
    await api.get(
      `/users/status/${userId}`,
    );

  return response.data;
}