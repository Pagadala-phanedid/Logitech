import type { CartResponse } from "../types/cart";

export const fetchCart = async (): Promise<CartResponse> => {
  const response = await fetch(
    "https://dummyjson.com/carts/3"
  );

  if (!response.ok) {
    throw new Error("Unable to load cart");
  }

  return response.json();
};