import Link from "next/link";

const renkler = {
  gorsel: "from-pink-500 to-rose-500",
  yazi: "from-violet-500 to-purple-600",
  kod: "from-blue-500 to-cyan-500",
  egitim: "from-amber-500 to-orange-500",
  ses: "from-green-500 to-emerald-500",
  video: "from-red-500 to-pink-600",
};

export default function KategoriKarti({ kategori, aracSayisi }) {
  const renk = renkler[kategori.slug] || "from-gray-500 to-gray-600";

  return (
    <Link href={`/kategori/${kategori.slug}`}>
      <div className={`bg-gradient-to-br ${renk} rounded-2xl p-6 text-white cursor-pointer hover:scale-[1.03] transition-transform shadow-md hover:shadow-lg`}>
        <div className="text-4xl mb-3">{kategori.ikon}</div>
        <h2 className="text-xl font-bold mb-1">{kategori.isim}</h2>
        <p className="text-sm text-white/80 mb-4 leading-snug">{kategori.aciklama}</p>
        <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {aracSayisi} araç
        </span>
      </div>
    </Link>
  );
}
