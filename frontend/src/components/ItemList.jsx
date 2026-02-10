import { useEffect, useState } from "react";
import { getItems, addToCart, getCart, checkout, getOrders } from "../services/api";
import { toast } from "react-toastify";

export default function ItemList({ token }) {
  const [items, setItems] = useState([]);

  // Load items from backend
  useEffect(() => {
    getItems().then(setItems).catch(err => {
      toast.error("Failed to load items");
      console.error(err);
    });
  }, []);

  // Add item to cart
  const handleAddToCart = async (itemId) => {
    try {
      await addToCart({ ItemID: itemId, Quantity: 1 }, token);
      toast.success("Item added to cart!");
    } catch (err) {
      toast.error("Failed to add item to cart");
      console.error(err);
    }
  };

  // Checkout (create order)
  const handleCheckout = async () => {
    try {
      await checkout(token);
      toast.success("Order placed successfully!");
    } catch (err) {
      toast.error("Checkout failed");
      console.error(err);
    }
  };

  // Show cart items
  const handleShowCart = async () => {
    try {
      const cart = await getCart(token);
      if (!cart || cart.length === 0) {
        toast.warning("Cart is empty");
      } else {
        const cartDetails = cart
          .map(c => `Cart ID: ${c.ID}, Item ID: ${c.ItemID}, Qty: ${c.Quantity}`)
          .join("\n");
        toast.info(cartDetails, { autoClose: 5000 });
      }
    } catch (err) {
      toast.error("Failed to fetch cart");
      console.error(err);
    }
  };

  // Show orders
  const handleShowOrders = async () => {
    try {
      const orders = await getOrders(token);
      if (!orders || orders.length === 0) {
        toast.warning("No orders yet");
      } else {
        const orderDetails = orders
          .map(o => `Order ID: ${o.ID}, Item ID: ${o.ItemID}`)
          .join("\n");
        toast.info(orderDetails, { autoClose: 5000 });
      }
    } catch (err) {
      toast.error("Failed to fetch orders");
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md">
      <div className="flex space-x-4 mb-4">
        <button
          onClick={handleCheckout}
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
        >
          Checkout
        </button>
        <button
          onClick={handleShowCart}
          className="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700 text-sm"
        >
          Cart
        </button>
        <button
          onClick={handleShowOrders}
          className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 text-sm"
        >
          Order History
        </button>
      </div>

      <h2 className="text-2xl font-semibold text-white mb-4">Shop Items</h2>
      {items.length === 0 ? (
        <p className="text-gray-400">No items available.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.ID}
              onClick={() => handleAddToCart(item.ID)}
              className="flex justify-between items-center bg-gray-700 p-4 rounded-md border border-gray-600 cursor-pointer hover:bg-gray-600"
            >
              <span className="text-white font-medium">
                {item.Name} - ₹{item.Price}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(item.ID);
                }}
                className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
              >
                Add to Cart
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}