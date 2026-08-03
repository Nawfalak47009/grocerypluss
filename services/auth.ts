import { api } from "@/lib/api";

interface RegisterAgencyDto {
  agencyName: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  gst: string;
  pan: string;
  category: string;
  description?: string;
  password: string;
}

interface RegisterShopDto {
  shopName: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  pincode: string;
  category: string;
  password: string;
}

export async function login(
  email: string,
  password: string,
) {
  const response = await api.post(
    "/auth/login",
    {
      email,
      password,
    },
  );

  return response.data;
}

export async function registerAgency(
  data: RegisterAgencyDto,
) {
  const response = await api.post(
    "/auth/agency/register",
    data,
  );

  return response.data;
}

export async function registerShop(
  data: RegisterShopDto,
) {
  const response = await api.post(
    "/auth/shop/register",
    data,
  );

  return response.data;
}