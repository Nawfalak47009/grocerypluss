import { api } from "@/lib/api";

// Get Cart
export const getCart = async () => {
  const response = await api.get("/cart");
  return response.data;
};

// Add To Cart
export const addToCart = async (
  productId: string,
  quantity: number,
) => {
  const response = await api.post("/cart", {
    productId,
    quantity,
  });

  return response.data;
};

// Update Quantity
export const updateCartItem = async (
  itemId: string,
  quantity: number,
) => {
  const response = await api.patch(
    `/cart/${itemId}`,
    {
      quantity,
    },
  );

  return response.data;
};

// Remove Item
export const removeCartItem = async (
  itemId: string,
) => {
  const response = await api.delete(
    `/cart/${itemId}`,
  );

  return response.data;
};

// Clear Cart
export const clearCart = async () => {
  const response =
    await api.delete("/cart");

  return response.data;
};

// Checkout
export const checkout = async (data: {
  deliveryAddress: string;
  deliveryPincode: string;
  remarks?: string;
}) => {
  const response = await api.post(
    "/cart/checkout",
    data,
  );

  return response.data;
};

