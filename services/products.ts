import { api } from "@/lib/api";

export interface CreateProductDto {
  name: string;
  image: string;
  category: string;
  unit: string;
  quantityPerUnit: string;
  price: string;
  stock: string;
}

// Create Product
export async function createProduct(
  data: CreateProductDto,
) {
  const response = await api.post(
    "/products",
    data,
  );

  return response.data;
}

// Get All Products
export async function getProducts() {
  const response = await api.get(
    "/products",
  );

  return response.data;
}

// Get Products By Agency
export async function getProductsByAgency(
  agencyId: string,
) {
  const response = await api.get(
    `/products/agency/${agencyId}`,
  );

  return response.data;
}

export async function getProduct(
  id: string,
) {
  const response =
    await api.get(
      `/products/${id}`,
    );

  return response.data;
}