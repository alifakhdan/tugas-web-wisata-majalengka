'use client' // Sekarang ini aman karena ada di baris paling atas!

import { useFavorite } from "@/context/FavoriteContext";

export default function CounterDisplay() {
  const { favorites } = useFavorite();
  return (
    <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-100 font-semibold">
      ♥ {favorites} Disukai
    </span>
  );
}