export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4 mt-10">
      {/* Animasi lingkaran berputar menggunakan Tailwind */}
      <div className="w-12 h-12 border-4 border-teal-100 border-t-teal-600 rounded-full animate-spin"></div>
      <p className="text-gray-500 font-medium animate-pulse">Memuat ulasan terbaru dari server...</p>
    </div>
  );
}