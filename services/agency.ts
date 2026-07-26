import { api } from "@/lib/api";

// PRODUCTS

export const getProducts = async (
  agencyId: string,
) => {
  const response =
    await api.get(
      `/products/agency/${agencyId}`,
    );

  return response.data;
};

// ORDERS

export const getOrders = async (
  agencyId: string,
) => {
  const response =
    await api.get(
      `/orders/agency/${agencyId}`,
    );

  return response.data;
};

export const updateOrder =
  async (
    orderId: string,
    data: any,
  ) => {
    const response =
      await api.patch(
        `/orders/${orderId}`,
        data,
      );

    return response.data;
  };

export const getShops = async (
  agencyId: string,
) => {
  const response =
    await api.get(
      `/agency-shops/${agencyId}`,
    );

  return response.data;
};

export const addShop =
  async (data: any) => {
    return api.post(
      "/agency-shops",
      data,
    );
  };

// PROFILE

export const getProfile =
  async (
    agencyId: string,
  ) => {
    const response =
      await api.get(
        `/profiles/agency/${agencyId}`,
      );

    return response.data;
  };