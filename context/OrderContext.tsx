"use client";

import React, { createContext, useContext, useState } from "react";

type OrderItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type OrderContextType = {
  items: OrderItem[];
  addItem: (item: { id: number; name: string; price: number }) => void;
};

const OrderContext = createContext<OrderContextType | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<OrderItem[]>([]);

  const addItem = (item: { id: number; name: string; price: number }) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === item.id);
      if (found) {
        return prev.map((i) =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  return (
    <OrderContext.Provider value={{ items, addItem }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside OrderProvider");
  return ctx;
}