import { createContext, useContext, useEffect, useState } from "react";

const LikesContext = createContext();

export const LikesProvider = ({ children }) => {
  const [likes, setLikes] = useState(() => {
    try {
      const raw = localStorage.getItem("likes");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("likes", JSON.stringify(likes));
    } catch (e) {}
  }, [likes]);

  const addToLikes = (product) => {
    const exist = likes.find((item) => item.id === product.id);
    if (!exist) setLikes([...likes, product]);
  };

  const removeFromLikes = (id) => {
    setLikes(likes.filter((item) => item.id !== id));
  };

  const toggleLike = (product) => {
    const exist = likes.find((item) => item.id === product.id);
    if (exist) removeFromLikes(product.id);
    else addToLikes(product);
  };

  return (
    <LikesContext.Provider value={{ likes, addToLikes, removeFromLikes, toggleLike }}>
      {children}
    </LikesContext.Provider>
  );
};

export const useLikes = () => useContext(LikesContext);
