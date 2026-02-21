import LikeButton from "@/components/LikeButton";

const wisataMajalengka = [
  { id: 1, nama: "Terasering Panyaweuyan", deskripsi: "Gugusan bukit hijau yang sangat indah, tempat terbaik untuk menikmati pemandangan matahari terbit." },
  { id: 2, nama: "Situ Cipanten", deskripsi: "Danau dengan air yang sangat jernih kebiruan, dikelilingi suasana hutan yang asri dan sejuk." },
  { id: 3, nama: "Curug Cipeuteuy", deskripsi: "Air terjun menyegarkan yang tersembunyi di kawasan hutan pinus, cocok untuk melepas penat." },
  { id: 4, nama: "Ciboer Pass", deskripsi: "Menawarkan pemandangan sawah terasering yang luas dengan latar belakang Gunung Ciremai yang megah." }
];

export default function Home() {
  return (
    <div className="p-8 max-w-4xl mx-auto mt-4 mb-12">
      <header className="mb-10 text-center space-y-3">
        <h2 className="text-4xl font-extrabold text-gray-800">Pesona Majalengka</h2>
        <p className="text-lg text-gray-500">Temukan destinasi wisata alam terbaik yang wajib Anda kunjungi.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {wisataMajalengka.map((wisata) => (
          <div key={wisata.id} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{wisata.nama}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{wisata.deskripsi}</p>
            </div>
            {/* Memasukkan komponen Client ke dalam Server Component */}
            <div>
              <LikeButton />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}