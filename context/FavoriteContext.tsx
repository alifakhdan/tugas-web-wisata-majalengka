'use client' // Wajib untuk fitur interaktif di sisi klien (CSR)

import { createContext, useContext, useState, ReactNode } from 'react';

// Menentukan struktur data
type FavoriteContextType = {
  favorites: number;
  addFavorite: () => void;
};

// Membuat Context
const FavoriteContext = createContext<FavoriteContextType | undefined>(undefined);

// Membuat Provider untuk membungkus aplikasi
export function FavoriteProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState(0); // local state

  const addFavorite = () => setFavorites((prev) => prev + 1);

  return (
    <FavoriteContext.Provider value={{ favorites, addFavorite }}>
      {children}
    </FavoriteContext.Provider>
  );
}

// Hook kustom agar mudah digunakan di komponen lain
export function useFavorite() {
  const context = useContext(FavoriteContext);
  if (!context) throw new Error('useFavorite harus digunakan di dalam FavoriteProvider');
  return context;
}