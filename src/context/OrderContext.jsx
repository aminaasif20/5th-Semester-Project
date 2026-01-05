import React, { createContext, useContext, useState, useEffect } from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedOrders = localStorage.getItem("orders");
    if (storedOrders) {
      try {
        setOrders(JSON.parse(storedOrders));
      } catch (error) {
        console.error("Error parsing stored orders:", error);
      }
    }
  }, []);

  const createOrder = async (orderData) => {
    const newOrder = {
      ...orderData,
      _id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    setCurrentOrder(newOrder);
    return newOrder;
  };

  const getOrderById = async (orderId) => {
    return orders.find(o => o._id === orderId) || null;
  };

  const getUserOrders = async () => {
    return orders;
  };

  const updateOrderStatus = async (orderId, status) => {
    const updatedOrders = orders.map(o => o._id === orderId ? { ...o, status } : o);
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  const clearCurrentOrder = () => {
    setCurrentOrder(null);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        currentOrder,
        isLoading,
        createOrder,
        getOrderById,
        getUserOrders,
        updateOrderStatus,
        clearCurrentOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrder must be used within OrderProvider");
  }
  return context;
}
