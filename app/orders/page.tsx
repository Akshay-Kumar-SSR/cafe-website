"use client";

import { useOrder } from "@/context/OrderContext";
import { useState } from "react";

export default function OrdersPage() {
  const { items } = useOrder();
  const [type, setType] = useState("dine-in");

  const total = items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  return (
    <main className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Your Order</h1>

      {items.length === 0 ? (
        <p className="text-gray-600">No items added yet.</p>
      ) : (
        <>
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow p-4 flex justify-between"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-white rounded-lg shadow p-4">
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <div className="mt-4 flex gap-4">
              <button
                onClick={() => setType("dine-in")}
                className={`px-4 py-2 rounded-lg ${
                  type === "dine-in"
                    ? "bg-green-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                Dine-In
              </button>

              <button
                onClick={() => setType("take-away")}
                className={`px-4 py-2 rounded-lg ${
                  type === "take-away"
                    ? "bg-green-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                Take-Away
              </button>
            </div>
          </div>
        </>
      )}
    </main>
  );
}