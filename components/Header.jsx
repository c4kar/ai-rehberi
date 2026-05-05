import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600 hover:text-indigo-700 transition-colors">
          <span className="text-2xl">🤖</span>
          <span>AI Rehberi</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-indigo-600 transition-colors">Ana Sayfa</Link>
          <Link href="/kategori/yazi" className="hover:text-indigo-600 transition-colors">Yazı</Link>
          <Link href="/kategori/gorsel" className="hover:text-indigo-600 transition-colors">Görsel</Link>
          <Link href="/kategori/kod" className="hover:text-indigo-600 transition-colors">Kod</Link>
        </nav>
      </div>
    </header>
  );
}
