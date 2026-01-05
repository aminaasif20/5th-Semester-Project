/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from "react";
import productsData from "../data/product.json";

const SellerContext = createContext();

export function SellerProvider({ children }) {
  const [currentSeller, setCurrentSeller] = useState(null);
  const [allProducts, setAllProducts] = useState(productsData);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedSeller = localStorage.getItem("currentSeller");
    if (storedSeller) {
      try {
        setCurrentSeller(JSON.parse(storedSeller));
      } catch (error) {
        console.error("Error parsing current seller:", error);
      }
    }
  }, []);

  const registerSeller = async (sellerData) => {
    const newUser = { 
      id: Date.now(), 
      ...sellerData, 
      role: "seller",
      name: sellerData.shopName 
    };
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    
    setCurrentSeller(newUser);
    localStorage.setItem("currentSeller", JSON.stringify(newUser));
    localStorage.setItem("user", JSON.stringify(newUser));
    return { success: true };
  };

  const loginSeller = async (email, password) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = users.find(u => u.email === email && u.password === password && (u.role === 'seller' || u.role === 'admin'));
    
    if (foundUser) {
      setCurrentSeller(foundUser);
      localStorage.setItem("currentSeller", JSON.stringify(foundUser));
      localStorage.setItem("user", JSON.stringify(foundUser));
      return { success: true, user: foundUser };
    }
    return { success: false, message: "Invalid credentials or not a seller" };
  };

  const logoutSeller = () => {
    setCurrentSeller(null);
    localStorage.removeItem("currentSeller");
  };

  const addProduct = async (productData) => {
    const newProduct = { 
      ...productData, 
      id: Date.now(),
      seller: currentSeller?.id 
    };
    const updatedProducts = [...allProducts, newProduct];
    setAllProducts(updatedProducts);
    // In a real local-only app, you might want to save this to localStorage too
    return newProduct;
  };

  const updateProduct = async (productId, updatedData) => {
    const updatedProducts = allProducts.map(p => p.id === productId ? { ...p, ...updatedData } : p);
    setAllProducts(updatedProducts);
    return updatedData;
  };

  const deleteProduct = async (productId) => {
    const updatedProducts = allProducts.filter(p => p.id !== productId);
    setAllProducts(updatedProducts);
  };

  const getAllProducts = () => {
    return allProducts;
  };

  return (
    <SellerContext.Provider
      value={{
        currentSeller,
        allProducts,
        isLoading,
        registerSeller,
        loginSeller,
        logoutSeller,
        addProduct,
        updateProduct,
        deleteProduct,
        getAllProducts,
      }}
    >
      {children}
    </SellerContext.Provider>
  );
}

export function useSeller() {
  const context = useContext(SellerContext);
  if (!context) {
    throw new Error("useSeller must be used within SellerProvider");
  }
  return context;
}
