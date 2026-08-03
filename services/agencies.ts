import api from "@/lib/api";

export async function getAgencies() {
  const response = await api.get("/agencies");
  return response.data;
}