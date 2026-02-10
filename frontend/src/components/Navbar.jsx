import { Link } from "react-router-dom";

export default function Navbar({ token, setToken }) {
  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-800 text-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">E-Commerce App</h1>
      <div className="space-x-6">
        <Link to="/items" className="hover:text-gray-300">Shop</Link>
        <Link to="/cart" className="hover:text-gray-300">Cart</Link>
        <Link to="/orders" className="hover:text-gray-300">Orders</Link>
        {token && (
          <button
            onClick={() => {
              localStorage.removeItem("token");
              setToken("");
            }}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}