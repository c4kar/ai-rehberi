"use client";
import { useState } from "react";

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

function getDomain(url) {
  try { return new URL(url).hostname.replace(/^www\./, ""); }
  catch { return null; }
}

const sizeMap = {
  xs: { wrap: "w-7 h-7 rounded-lg",   text: "text-[9px]",  px: 28  },
  sm: { wrap: "w-9 h-9 rounded-lg",   text: "text-[10px]", px: 36  },
  md: { wrap: "w-11 h-11 rounded-xl", text: "text-xs",     px: 44  },
  lg: { wrap: "w-14 h-14 rounded-2xl",text: "text-sm",     px: 56  },
  xl: { wrap: "w-20 h-20 rounded-2xl",text: "text-2xl",    px: 80  },
};

export default function AracLogo({ isim, kategori, url, size = "md", className = "" }) {
  const [err, setErr] = useState(false);
  const domain  = getDomain(url);
  const s       = sizeMap[size] ?? sizeMap.md;
  const gradient = kategoriGradient[kategori] ?? "from-slate-500 to-slate-700";

  if (domain && !err) {
    const src = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
    return (
      <div className={`${s.wrap} bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-md ${className}`}>
        <img
          src={src}
          alt={isim}
          width={s.px}
          height={s.px}
          className="w-4/5 h-4/5 object-contain"
          onError={() => setErr(true)}
        />
      </div>
    );
  }

  return (
    <div className={`${s.wrap} bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow-md ${className}`}>
      <span className={`text-white font-extrabold tracking-wide ${s.text}`}>{initials(isim)}</span>
    </div>
  );
}
