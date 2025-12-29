"use client";

import { useOrder } from "@/context/OrderContext";

const menuItems = [
  { id: 1, name: "Masala Dosa", price: 60 },
  { id: 2, name: "Idli", price: 40 },
  { id: 3, name: "Veg Fried Rice", price: 120 },
  { id: 4, name: "Coffee", price: 30 },
];

export default function MenuPage() {
  const { addItem } = useOrder();

  return (
    <main className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Menu</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow p-4 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-gray-600">₹{item.price}</p>
            </div>

            <button
              onClick={() => addItem(item)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 active:scale-95"
            >
              Add
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}