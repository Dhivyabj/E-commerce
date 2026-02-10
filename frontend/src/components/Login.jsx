import React, { useState } from "react";
import { login } from "../services/api";
import { toast } from "react-toastify";


export default function Login({ setToken }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await login(username, password);
      if (data.Token) {
        setToken(data.Token);
        localStorage.setItem("token", data.Token);
        toast.success("Login successful!");

      } else {
        toast.error("Invalid username/password");

      }
    } catch (err) {
      toast.error("Login failed. Please try again.");
      console.error("Login error:", err);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-gray-800 p-6 rounded-lg shadow-md space-y-4"
      >
        <h2 className="text-xl font-semibold text-white text-center mb-2">
          E-Commerce Login
        </h2>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          className="w-full px-3 py-1.5 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full px-3 py-1.5 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-1.5 rounded hover:bg-blue-700 text-sm"
        >
          Login
        </button>
      </form>
    </div>
  );
}