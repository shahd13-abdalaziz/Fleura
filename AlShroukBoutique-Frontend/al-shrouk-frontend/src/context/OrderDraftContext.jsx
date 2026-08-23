import { createContext, useContext, useState } from "react";

const OrderDraftContext = createContext(null);

const LAST_ORDER_KEY = "flowershop_last_order";

// Single-item order flow (matches the backend: one product per order).
// draft   = what the customer picked on ProductDetail, before checkout.
// lastOrder = what the backend returned after the order was created —
//             used by OrderSuccess and the bottom nav's "track" shortcut.
export function OrderDraftProvider({ children }) {
  const [draft, setDraft] = useState(null);
  const [lastOrder, setLastOrderState] = useState(() => {
    const saved = localStorage.getItem(LAST_ORDER_KEY);
    return saved ? JSON.parse(saved) : null;
  });

  const setLastOrder = (order) => {
    setLastOrderState(order);
    if (order) {
      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
    } else {
      localStorage.removeItem(LAST_ORDER_KEY);
    }
  };

  return (
    <OrderDraftContext.Provider value={{ draft, setDraft, lastOrder, setLastOrder }}>
      {children}
    </OrderDraftContext.Provider>
  );
}

export function useOrderDraft() {
  const ctx = useContext(OrderDraftContext);
  if (!ctx) throw new Error("useOrderDraft must be used inside <OrderDraftProvider>");
  return ctx;
}
