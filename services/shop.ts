import api from "@/lib/api";

/* ===========================
   Dashboard
=========================== */

export async function getDashboard() {
  const res = await api.get(
    "/shops/dashboard",
  );

  return res.data;
}

/* ===========================
   Profile
=========================== */

export async function getProfile() {
  const res = await api.get(
    "/shops/profile",
  );

  return res.data;
}

export async function updateProfile(
  data: any,
) {
  const res = await api.patch(
    "/profiles/shop",
    data,
  );

  return res.data;
}

/* ===========================
   Orders
=========================== */

export async function getOrders() {
  const res = await api.get(
    "/orders/shop",
  );

  return res.data;
}

export async function getOrder(
  orderId: string,
) {
  const res = await api.get(
    `/orders/${orderId}`,
  );

  return res.data;
}

export async function placeOrder(
  data: any,
) {
  const res = await api.post(
    "/orders",
    data,
  );

  return res.data;
}

export async function cancelOrder(
  orderId: string,
) {
  const res = await api.patch(
    `/orders/${orderId}`,
    {
      status: "CANCELLED",
    },
  );

  return res.data;
}

/* ===========================
   Connected Agencies
=========================== */

export async function getConnectedAgencies() {
  const res = await api.get(
    "/agency-shops/shop",
  );

  return res.data;
}

/* ===========================
   Products
=========================== */

export async function getAgencyProducts(
  agencyId: string,
) {
  const res = await api.get(
    `/products/agency/${agencyId}`,
  );

  return res.data;
}

export async function getProduct(
  id: string,
) {
  if (!id) {
    throw new Error(
      "Product ID is required.",
    );
  }

  const res = await api.get(
    `/products/${id}`,
  );

  return res.data;
}

export async function getShopProfile() {
  const res = await api.get(
    "/shops/profile",
  );

  return res.data.shop;
}

export async function getFrequentlyBought() {
  const res = await api.get(
    "/shops/frequently-bought",
  );

  return res.data;
}
