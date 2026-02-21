'use client' // Komponen ini menggunakan CSR

import { useState } from 'react';
import { useFavorite } from '@/context/FavoriteContext';

export default function LikeButton() {
  const { addFavorite } = useFavorite();
  const [liked, setLiked] = useState(false); // local state untuk tiap tombol

  const handleLike = () => {
    if (!liked) {
      setLiked(true);
      addFavorite();
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={liked}
      className={`mt-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
        liked 
          ? 'bg-teal-100 text-teal-800 cursor-not-allowed' 
          : 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm'
      }`}
    >
      {liked ? '✓ Disukai' : '♥ Suka Tempat Ini'}
    </button>
  );
}