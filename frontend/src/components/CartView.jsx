import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getCart, checkout } from "../services/api";

export default function CartView({ token }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCart() {
      try {
        const data = await getCart(token);

        // Ensure cart is always an array
        const cartItems = Array.isArray(data) ? data : data.cart || [];

        setCart(cartItems);

        if (cartItems.length === 0) {
          toast.warning("Cart is empty");
        } else {
          toast.info("Cart loaded successfully");
        }
      } catch (err) {
        toast.error("Failed to load cart");
        console.error("Cart error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCart();
  }, [token]);

  async function handleCheckout() {
    try {
      await checkout(token);
      toast.success("Order placed successfully!");
      setCart([]); // clear cart after checkout
    } catch (err) {
      toast.error("Checkout failed. Try again.");
      console.error("Checkout error:", err);
    }
  }

  if (loading) {
    return <p className="text-gray-400">Loading cart...</p>;
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
      {Array.isArray(cart) && cart.length > 0 ? (
        <ul className="space-y-2">
          {cart.map((item) => (
            <li key={item.ID} className="flex justify-between">
              <span>
                Item ID: {item.ItemID} (Qty: {item.Quantity})
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-400">No items in cart</p>
      )}
      <button
        onClick={handleCheckout}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Checkout
      </button>
    </div>
  );
}