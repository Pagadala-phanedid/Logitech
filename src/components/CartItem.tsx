import type { CartItemProps } from "../types/cart";

function CartItem({
    title,
    price,
    onRemove,
  }: CartItemProps) {
    return (
      <div className="w-full rounded-xl border border-gray-400 px-4 py-2 min-h-[140px] break-words">
        <h3 className="font-semibold text-lg">
          {title}
        </h3>
  
        <p className="mt-1">
          ${price.toFixed(2)}
        </p>
  
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onRemove}
            className="sm:w-auto bg-gray-100 px-4 py-2"
          >
            Remove
          </button>
        </div>
      </div>
    );
  }
  
  export default CartItem;