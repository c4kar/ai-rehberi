"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

/* Türkçe karakterleri normalize ederek case-insensitive arama */
function normalize(str) {
  return str
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ş/g, "s")
    .replace(/ç/g, "c")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u");
}

const ucretRenk  = { ucretsiz: "text-emerald-400", freemium: "text-amber-400", ucretli: "text-rose-400" };
const ucretLabel = { ucretsiz: "Ücretsiz", freemium: "Freemium", ucretli: "Ücretli" };
const etiketDot  = { "popüler": "bg-violet-400", "yeni": "bg-blue-400", "önerilen": "bg-emerald-400" };

export default function AramaFiltre({ araclar }) {
  const [arama, setArama]           = useState("");
  // ucretFiltre: null | "ucretsiz_freemium" | "ucretli"
  const [ucretFiltre, setUcretFiltre] = useState(null);
  const [sadeceTurkce, setSadeceTurkce] = useState(false);

  const filtreli = useMemo(() => {
    const q = normalize(arama.trim());
    return araclar.filter((a) => {
      if (q) {
        const ad   = normalize(a.isim);
        const acik = normalize(a.aciklama);
        if (!ad.includes(q) && !acik.includes(q)) return false;
      }
      if (ucretFiltre === "ucretsiz_freemium" && a.ucret === "ucretli") return false;
      if (ucretFiltre === "ucretli" && a.ucret !== "ucretli")            return false;
      if (sadeceTurkce && !a.turkceArayuz)                               return false;
      return true;
    });
  }, [araclar, arama, ucretFiltre, sadeceTurkce]);

  const aktif = ucretFiltre !== null || sadeceTurkce || arama !== "";

  function toggleUcret(deger) {
    setUcretFiltre((prev) => (prev === deger ? null : deger));
  }
  function sifirla() {
    setArama("");
    setUcretFiltre(null);
    setSadeceTurkce(false);
  }

  return (
    <div className="mt-6">
      {/* ── Arama + Filtreler ── */}
      <div className="flex flex-col gap-3 mb-6">
        {/* Arama kutusu */}
        <div className="relative">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none"
               fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            placeholder="Araç ara... (ChatGPT, müzik, kod...)"
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-violet-500/50 focus:outline-none text-sm text-white placeholder-slate-500 transition-colors"
          />
          {arama && (
            <button onClick={() => setArama("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Filtre butonları — wrap on mobile */}
        <div className="flex flex-wrap gap-2">
          <FilterBtn
            aktif={ucretFiltre === "ucretsiz_freemium"}
            onClick={() => toggleUcret("ucretsiz_freemium")}
            label="🆓 Sadece Ücretsiz"
          />
          <FilterBtn
            aktif={ucretFiltre === "ucretli"}
            onClick={() => toggleUcret("ucretli")}
            label="💳 Sadece Ücretli"
          />
          <FilterBtn
            aktif={sadeceTurkce}
            onClick={() => setSadeceTurkce((v) => !v)}
            label="🇹🇷 Türkçe Arayüz"
          />
          {aktif && (
            <button
              onClick={sifirla}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-white border border-white/8 hover:border-white/20 transition-all"
            >
              Tümünü Göster ×
            </button>
          )}
        </div>
      </div>

      {/* Sonuç bilgisi */}
      <p className="text-xs text-slate-600 mb-4">
        <span className="text-slate-300 font-semibold">{filtreli.length}</span> / {araclar.length} araç gösteriliyor
      </p>

      {/* Sonuçlar ya da boş durum */}
      {filtreli.length === 0 ? (
        <div className="text-center py-14 border border-white/6 rounded-2xl bg-white/2">
          <p className="text-3xl mb-3">😔</p>
          <p className="text-slate-400 text-sm font-medium">Aradığın araç bulunamadı.</p>
          <p className="text-slate-600 text-xs mt-1">Filtreleri değiştirmeyi dene.</p>
          <button onClick={sifirla}
            className="mt-4 text-violet-400 hover:text-violet-300 text-xs font-semibold transition-colors">
            Filtreleri Sıfırla →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {filtreli.map((arac) => (
            <MiniKart key={arac.id} arac={arac} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Alt bileşenler ── */

function FilterBtn({ aktif, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 ${
        aktif
          ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/20"
          : "bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20"
      }`}
    >
      {label}
    </button>
  );
}

function MiniKart({ arac }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-white/6 hover:border-white/14 hover:bg-white/3 transition-all duration-150 group">
      <span className="text-xl w-7 text-center shrink-0">{arac.logo}</span>
      <span className="font-semibold text-white text-sm flex-1 truncate min-w-0">{arac.isim}</span>

      {/* Etiket dot */}
      {arac.etiket && (
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${etiketDot[arac.etiket] || "bg-slate-600"}`}
              title={arac.etiket} />
      )}

      {/* Türkçe bayrağı */}
      {arac.turkceArayuz && <span className="text-xs shrink-0">🇹🇷</span>}

      {/* Ücret */}
      <span className={`text-xs font-semibold shrink-0 ${ucretRenk[arac.ucret]}`}>
        {ucretLabel[arac.ucret]}
      </span>

      {/* Detay butonu — öne çıkan tasarım */}
      <Link
        href={`/arac/${arac.id}`}
        className="shrink-0 px-2.5 py-1 rounded-lg bg-white/8 hover:bg-violet-600 border border-white/10 hover:border-violet-500 text-slate-400 hover:text-white text-xs font-bold transition-all duration-150"
      >
        Detay
      </Link>

      {/* Dış link */}
      <a
        href={arac.affiliateUrl ?? arac.url}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 text-slate-600 hover:text-violet-400 transition-colors"
        title="Siteye git"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  );
}
