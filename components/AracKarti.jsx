export default function AracKarti({ arac }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{arac.logo}</span>
          <h3 className="text-lg font-semibold text-gray-900">{arac.isim}</h3>
        </div>
        <UcretBadge ucret={arac.ucret} />
      </div>

      <p className="text-sm text-gray-600 leading-relaxed flex-1">{arac.aciklama}</p>

      <div className="flex items-center justify-between mt-1">
        <TurkceBadge var={arac.turkceArayuz} />
        <a
          href={arac.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Siteye Git
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </div>
  );
}

function UcretBadge({ ucret }) {
  const styles = {
    ucretsiz: "bg-green-100 text-green-700",
    freemium: "bg-yellow-100 text-yellow-700",
    ucretli: "bg-red-100 text-red-700",
  };
  const labels = {
    ucretsiz: "Ücretsiz",
    freemium: "Freemium",
    ucretli: "Ücretli",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${styles[ucret]}`}>
      {labels[ucret]}
    </span>
  );
}

function TurkceBadge({ var: varMi }) {
  return varMi ? (
    <span className="inline-flex items-center gap-1 text-xs text-indigo-600 font-medium">
      <span>🇹🇷</span> Türkçe arayüz var
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-xs text-gray-400 font-medium">
      <span>🌐</span> Türkçe arayüz yok
    </span>
  );
}
