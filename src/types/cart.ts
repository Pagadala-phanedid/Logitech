export interface CartProduct {
    id: number;
    title: string;
    price: number;
    quantity: number;
    total: number;
}
  
export interface CartResponse {
    id: number;
    products: CartProduct[];
}

export interface CartItemProps {
    title: string;
    price: number;
    onRemove: () => void;
}