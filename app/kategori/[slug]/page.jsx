import { notFound } from "next/navigation";
import Link from "next/link";
import toolsData from "@/data/tools.json";
import AracKarti from "@/components/AracKarti";

export function generateStaticParams() {
  return toolsData.kategoriler.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const kat = toolsData.kategoriler.find((k) => k.slug === slug);
  if (!kat) return {};
  return {
    title: `${kat.isim} AI Araçları — AI Rehberi`,
    description: kat.aciklama,
  };
}

export default async function KategoriSayfasi({ params }) {
  const { slug } = await params;
  const kat = toolsData.kategoriler.find((k) => k.slug === slug);
  if (!kat) notFound();

  const araclar = toolsData.araclar.filter((a) => a.kategori === slug);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-indigo-600 hover:text-indigo-800 font-medium mb-8 transition-colors"
      >
        ← Ana Sayfaya Dön
      </Link>

      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-5xl">{kat.ikon}</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">{kat.isim} Araçları</h1>
        </div>
        <p className="text-gray-500 text-lg">{kat.aciklama}</p>
        <p className="text-sm text-gray-400 mt-1">{araclar.length} araç listelendi</p>
      </div>

      {araclar.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-4">🔭</p>
          <p className="text-lg">Bu kategoride henüz araç yok.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {araclar.map((arac) => (
            <AracKarti key={arac.id} arac={arac} />
          ))}
        </div>
      )}

      <section className="mt-14">
        <h2 className="text-xl font-bold text-gray-700 mb-4">Diğer Kategoriler</h2>
        <div className="flex flex-wrap gap-3">
          {toolsData.kategoriler
            .filter((k) => k.slug !== slug)
            .map((k) => (
              <Link
                key={k.slug}
                href={`/kategori/${k.slug}`}
                className="inline-flex items-center gap-1.5 bg-white border border-gray-200 hover:border-indigo-400 text-gray-700 hover:text-indigo-600 text-sm font-medium px-4 py-2 rounded-full transition-colors shadow-sm"
              >
                {k.ikon} {k.isim}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
