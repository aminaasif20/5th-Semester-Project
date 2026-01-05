import React from "react";
import { useLikes } from "../../context/LikesContext";
import { useNavigate } from "react-router-dom";

const Likes = () => {
  const { likes, removeFromLikes } = useLikes();
  const navigate = useNavigate();

  return (
    <section className="mt-24 container mx-auto min-h-screen px-4">
      <h2 className="text-2xl mb-4">Liked Items ({likes.length})</h2>

      {likes.length === 0 ? (
        <div className="text-center py-10">
          <p className="mb-4">No liked items yet.</p>
          <button onClick={() => navigate('/shop')} className="mt-4 px-4 py-2 bg-amber-800 text-white rounded">Go to Shop</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {likes.map((item) => (
            <div key={item.id} className="border p-4 flex flex-col">
              <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
              <h3 className="mt-2 font-semibold">{item.name}</h3>
              <p className="text-amber-800">${item.price}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => navigate(`/product/${item.id}`)} className="px-3 py-2 border rounded">View</button>
                <button onClick={() => removeFromLikes(item.id)} className="px-3 py-2 bg-red-500 text-white rounded">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Likes;
