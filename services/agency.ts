import { api } from "@/lib/api";

// =============================
// PRODUCTS
// =============================
export async function getProducts() {
  const response = await api.get(
    "/products/my",
  );

  return response.data;
}

export async function getProduct(
  id: string,
) {
  if (!id) {
    throw new Error(
      "Product id missing",
    );
  }

  const response = await api.get(
    `/products/${id}`,
  );

  return response.data;
}

export async function updateProduct(
  id: string,
  data: any,
) {
  const response = await api.patch(
    `/products/${id}`,
    data,
  );

  return response.data;
}

export async function deleteProduct(
  id: string,
) {
  const response = await api.delete(
    `/products/${id}`,
  );

  return response.data;
}

// =============================
// ORDERS
// =============================

export async function getOrders() {
  const response = await api.get(
    "/orders/agency",
  );

  return response.data;
}

export async function getOrder(
  orderId: string,
) {
  const response = await api.get(
    `/orders/${orderId}`,
  );

  return response.data;
}

export async function updateOrder(
  orderId: string,
  data: any,
) {
  const response = await api.patch(
    `/orders/${orderId}`,
    data,
  );

  return response.data;
}


// =============================
// SHOPS
// =============================

export async function getShops() {
  const response = await api.get(
    "/agency-shops/my",
  );

  return response.data;
}

export async function addShop(
  data: any,
) {
  return api.post(
    "/agency-shops",
    data,
  );
}

// =============================
// PROFILE
// =============================

export async function getProfile(
  agencyId: string,
) {
  const response = await api.get(
    `/profiles/agency/${agencyId}`,
  );

  return response.data;
}

// =============================
// DASHBOARD
// =============================

export async function getDashboard() {
  const response = await api.get(
    "/agencies/dashboard",
  );

  return response.data;
}

// =============================
// GROCERY SHOP
// =============================

export async function getAgencies() {
  const response = await api.get(
    "/agencies",
  );

  return response.data;
}



export async function getAgency(
  id: string,
) {
  const response = await api.get(
    `/agencies/${id}`,
  );

  return response.data;
}

