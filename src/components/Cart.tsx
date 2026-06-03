import { useEffect, useMemo, useState } from "react";
import CartItem from "./CartItem";
import { fetchCart } from "../services/cartService";
import type { CartProduct } from "../types/cart";
import { toast } from "react-toastify";

function Cart() {
  const [items, setItems] = useState<CartProduct[]>([]);
  const [initialItems, setInitialItems] = useState<CartProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCart = async () => {
      try {
        const data = await fetchCart();
        setItems(data.products);
        setInitialItems(data.products);
      } catch {
        setError("Unable to load cart.");
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, []);

  const handleRemove = (id: number) => {
    const removedItem = items.find(
      (item) => item.id === id
    );

    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );

    if (removedItem) {
      toast.success(`${removedItem.title} removed from cart`);
    }
  };

  const handleReset = () => {
    setItems(initialItems);
    toast.info("Cart has been reset");
  };

  const total = useMemo(() => {
    return items.reduce(
      (sum, item) => sum + item.total,
      0
    );
  }, [items]);

  const productLabel =
    items.length === 1 ? "product" : "products";

  if (loading) {
    return (
      <div className="bg-white p-6">
        Loading cart...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6">
        {error}
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-6xl bg-white p-4 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="w-[100%]">
          <h1 className="text-3xl font-bold">
            Shopping Cart
          </h1>

          <div className="flex justify-between items-center">
            <p className="mt-1 text-black">
              Cart contains {items.length} {productLabel}
            </p>
            <h4 className="font-bold">Total: ${total.toFixed(2)}</h4>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.length >= 1 ? items.map((item) => (
          <CartItem
            key={item.id}
            title={item.title}
            price={item.total}
            onRemove={() => handleRemove(item.id)}
          />
        )) : <p className="text-center text-gray-500 col-span-full">Your cart is empty.</p> }
      </div>

      <div className="mt-8 border-t pt-4">
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset cart"
          className="sm:w-auto bg-gray-100 px-4 py-2 text-sm hover:bg-gray-200"
        >
          Reset
        </button>
      </div>
    </section>
  );
}

export default Cart;