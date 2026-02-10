import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getOrders } from "../services/api";

export default function Orders({ token }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
  async function fetchOrders() {
    try {
      const data = await getOrders(token);
      setOrders(data);
      toast.success("Orders loaded successfully!", {
        className: "bg-green-600 text-white font-semibold rounded-md shadow-lg"
      });
    } catch (err) {
      toast.error("Failed to load orders", {
        className: "bg-red-600 text-white font-semibold rounded-md shadow-lg"
      });
      console.error("Orders error:", err);
    }
  }
  fetchOrders();
}, [token]);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Order History</h2>
      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <ul>
          {orders.map((order) => (
            <li key={order.id}>
              Order #{order.id} - {order.itemName} - ₹{order.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}