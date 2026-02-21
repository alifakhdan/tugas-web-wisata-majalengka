// Perintah ini memaksa Next.js untuk selalu me-render halaman ini di Server setiap kali diakses (SSR)
export const dynamic = 'force-dynamic';

export default async function UlasanPage() {
  // Mengambil data dari API publik (dummyjson)
  const res = await fetch('https://dummyjson.com/posts?limit=5', { 
    cache: 'no-store' // Memastikan data selalu fresh dari server
  });
  
  if (!res.ok) {
    throw new Error('Gagal mengambil data dari server');
  }
  
  const data = await res.json();

  return (
    <div className="p-8 max-w-4xl mx-auto mt-4 mb-12">
      <header className="mb-10 text-center space-y-3">
        <h2 className="text-3xl font-extrabold text-gray-800">Ulasan Pengunjung</h2>
        <p className="text-gray-500">Apa kata turis tentang pengalaman liburan mereka?</p>
      </header>

      <div className="space-y-6">
        {data.posts.map((post: any) => (
          <div key={post.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-bold text-gray-800 mb-2 capitalize">{post.title}</h3>
            <p className="text-gray-600 mb-4">{post.body}</p>
            <div className="inline-block bg-teal-50 px-3 py-1 rounded-md text-teal-700 text-sm font-semibold">
              👍 {post.reactions?.likes || 0} Orang menyukai ulasan ini
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}