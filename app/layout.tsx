import type { Metadata } from "next";
import { FavoriteProvider } from "@/context/FavoriteContext";
import CounterDisplay from "@/components/CounterDisplay"; // Kita import dari file terpisah
import "./globals.css";

export const metadata: Metadata = {
  title: "Wisata Majalengka",
  description: "Eksplorasi keindahan alam Majalengka",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="text-gray-900 antialiased font-sans bg-gray-50">
        <FavoriteProvider>
          <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
            <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
              <h1 className="text-xl font-bold text-teal-700 tracking-tight">Jelajah Majalengka</h1>
              <div className="flex items-center gap-6 font-medium text-sm text-gray-600">
                <a href="/" className="hover:text-teal-600 transition">Beranda</a>
                <a href="/ulasan" className="hover:text-teal-600 transition">Ulasan Pengunjung</a>
                {/* Memanggil komponen dari luar */}
                <CounterDisplay />
              </div>
            </div>
          </nav>
          <main>{children}</main>
        </FavoriteProvider>
      </body>
    </html>
  );
}