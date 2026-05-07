"use client";
import { useState, useMemo } from "react";
import AracKarti from "./AracKarti";

const UCRET_SECENEKLER = [
  { value: "tumu",    label: "Tümü" },
  { value: "ucretsiz",label: "Ücretsiz" },
  { value: "freemium",label: "Freemium" },
  { value: "ucretli", label: "Ücretli" },
];

export default function Filtre({ araclar }) {
  const [arama, setArama] = useState("");
  const [ucret, setUcret] = useState("tumu");
  const [sadeceTurkce, setSadeceTurkce] = useState(false);

  const filtreli = useMemo(() => {
    return araclar.filter((a) => {
      const aramaEsles = arama === "" ||
        a.isim.toLowerCase().includes(arama.toLowerCase()) ||
        a.aciklama.toLowerCase().includes(arama.toLowerCase());
      const ucretEsles = ucret === "tumu" || a.ucret === ucret;
      const turkceEsles = !sadeceTurkce || a.turkceArayuz;
      return aramaEsles && ucretEsles && turkceEsles;
    });
  }, [araclar, arama, ucret, sadeceTurkce]);

  const aktifFiltreSayisi = (ucret !== "tumu" ? 1 : 0) + (sadeceTurkce ? 1 : 0);

  return (
    <div>
      {/* Filtre çubuğu */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        {/* Arama */}
        <div className="relative flex-1">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Araç ara..."
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-violet-500/50 focus:outline-none text-sm text-white placeholder-slate-500 transition-colors"
          />
          {arama && (
            <button onClick={() => setArama("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Ücret filtresi */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/8">
          {UCRET_SECENEKLER.map((s) => (
            <button
              key={s.value}
              onClick={() => setUcret(s.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                ucret === s.value
                  ? "bg-violet-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Türkçe toggle */}
        <button
          onClick={() => setSadeceTurkce((v) => !v)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
            sadeceTurkce
              ? "bg-blue-600/20 border-blue-500/40 text-blue-300"
              : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
          }`}
        >
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${sadeceTurkce ? "bg-blue-400/20 text-blue-200" : "bg-blue-500/15 text-blue-400"}`}>TR</span>
          Türkçe Arayüz
        </button>
      </div>

      {/* Sonuç sayısı / aktif filtreler */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-500">
          <span className="text-white font-semibold">{filtreli.length}</span> araç listeleniyor
          {aktifFiltreSayisi > 0 && (
            <button
              onClick={() => { setUcret("tumu"); setSadeceTurkce(false); setArama(""); }}
              className="ml-3 text-violet-400 hover:text-violet-300 text-xs font-semibold"
            >
              Filtreleri temizle ×
            </button>
          )}
        </p>
      </div>

      {/* Sonuçlar */}
      {filtreli.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
            <svg className="w-7 h-7 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803 7.5 7.5 0 0016.803 15.803z" />
            </svg>
          </div>
          <p className="text-slate-400">Aramanızla eşleşen araç bulunamadı.</p>
          <button onClick={() => { setArama(""); setUcret("tumu"); setSadeceTurkce(false); }}
            className="mt-4 text-violet-400 hover:text-violet-300 text-sm font-semibold">
            Filtreleri Sıfırla
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtreli.map((arac) => (
            <AracKarti key={arac.id} arac={arac} />
          ))}
        </div>
      )}
    </div>
  );
}
