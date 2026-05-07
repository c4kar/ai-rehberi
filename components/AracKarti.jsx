import Link from "next/link";

const kategoriGradient = {
  gorsel: "from-pink-500 to-rose-600",
  yazi:   "from-violet-500 to-purple-600",
  kod:    "from-blue-500 to-cyan-600",
  egitim: "from-amber-500 to-orange-600",
  ses:    "from-emerald-500 to-green-600",
  video:  "from-red-500 to-rose-600",
};

function initials(isim) {
  const parts = isim.trim().split(/[\s\-_.]+/);
  return parts.length >= 2
    ? (parts[0][0] + parts[1][0]).toUpperCase()
    : isim.slice(0, 2).toUpperCase();
}

export default function AracKarti({ arac }) {
  return (
    <div className="group relative flex flex-col rounded-2xl border border-white/8 hover:border-white/18 bg-white/3 card-gradient transition-all duration-300 hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1 overflow-hidden">
      {/* Üst hover çizgisi */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Etiket (varsa) */}
      {arac.etiket && (
        <div className="absolute top-3 right-3 z-10">
          <EtiketBadge etiket={arac.etiket} />
        </div>
      )}

      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Başlık */}
        <div className="flex items-start gap-3 pr-14">
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${kategoriGradient[arac.kategori] ?? "from-slate-500 to-slate-700"} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
            <span className="text-white text-xs font-extrabold tracking-wide">{initials(arac.isim)}</span>
          </div>
          <div className="min-w-0 pt-0.5">
            <h3 className="font-bold text-white text-base leading-tight">{arac.isim}</h3>
            <UcretBadge ucret={arac.ucret} />
          </div>
        </div>

        {/* Açıklama */}
        <p className="text-sm text-slate-400 leading-relaxed flex-1">{arac.aciklama}</p>

        {/* Alt satır */}
        <div className="flex items-center justify-between pt-3 border-t border-white/6 mt-auto gap-2">
          <TurkceBadge varMi={arac.turkceArayuz} />
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/arac/${arac.id}`}
              className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg border border-violet-500/40 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20 hover:border-violet-400 hover:text-violet-200 transition-all duration-150"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Detay
            </Link>
            <a
              href={arac.affiliateUrl ?? arac.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/25 active:scale-95"
            >
              Siteye Git
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function EtiketBadge({ etiket }) {
  const config = {
    "popüler":   { cls: "bg-violet-500/20 text-violet-300 border-violet-500/30", dot: "bg-violet-400" },
    "yeni":      { cls: "bg-blue-500/20 text-blue-300 border-blue-500/30",       dot: "bg-blue-400"   },
    "önerilen":  { cls: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30", dot: "bg-emerald-400" },
  };
  const c = config[etiket];
  if (!c) return null;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full border ${c.cls} uppercase tracking-wide`}>
      <span className={`w-1 h-1 rounded-full ${c.dot}`} />
      {etiket}
    </span>
  );
}

function UcretBadge({ ucret }) {
  const config = {
    ucretsiz: { cls: "text-emerald-400", dot: "bg-emerald-400", label: "Ücretsiz" },
    freemium: { cls: "text-amber-400",   dot: "bg-amber-400",   label: "Freemium" },
    ucretli:  { cls: "text-rose-400",    dot: "bg-rose-400",    label: "Ücretli"  },
  };
  const c = config[ucret] || config.ucretli;
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium mt-0.5 ${c.cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

function TurkceBadge({ varMi }) {
  return varMi ? (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full tracking-wide">
      TR · Türkçe
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-medium">
      Türkçe yok
    </span>
  );
}
