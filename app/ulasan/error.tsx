'use client' // Error components harus berjenis Client Component

export default function Error({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] mt-10">
      <div className="p-8 bg-red-50 text-red-600 rounded-2xl border border-red-100 text-center max-w-md">
        <h2 className="text-2xl font-bold mb-2">Waduh, Gagal Memuat!</h2>
        <p className="text-sm mb-6 text-red-500">Terjadi kesalahan saat mengambil data dari server. Silakan coba lagi.</p>
        <button 
          onClick={() => reset()} 
          className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
        >
          Coba Muat Ulang
        </button>
      </div>
    </div>
  );
}