import toolsData from "@/data/tools.json";
import KategoriKarti from "@/components/KategoriKarti";

export default function AnaSayfa() {
  const { kategoriler, araclar } = toolsData;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-14">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
          🤖 AI Araçları Rehberi
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Türkçe hazırlanmış, kategorize edilmiş yapay zeka araçlarını keşfedin.
          Ücretsiz ve ücretli alternatifleri karşılaştırın.
        </p>
      </div>

      {/* Kategori kartları */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {kategoriler.map((kat) => {
          const sayi = araclar.filter((a) => a.kategori === kat.slug).length;
          return (
            <KategoriKarti key={kat.slug} kategori={kat} aracSayisi={sayi} />
          );
        })}
      </div>

      {/* Öne çıkan araçlar */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Öne Çıkan Araçlar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {araclar.slice(0, 6).map((arac) => (
            <div key={arac.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
              <span className="text-3xl">{arac.logo}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">{arac.isim}</p>
                <p className="text-xs text-gray-400 truncate">{arac.aciklama.slice(0, 60)}…</p>
              </div>
              <a
                href={arac.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-800 text-xs font-semibold whitespace-nowrap"
              >
                Ziyaret →
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
