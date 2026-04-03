import Link from "next/link";

const footerLinks = {
  company: [
    { name: "会社概要", href: "/about" },
    { name: "代表メッセージ", href: "/about#message" },
    { name: "アクセス", href: "/about#access" },
  ],
  services: [
    { name: "DXコンサルティング", href: "/services#dx" },
    { name: "システム開発", href: "/services#development" },
    { name: "AI・データ活用", href: "/services#ai" },
  ],
  other: [
    { name: "ニュース", href: "/news" },
    { name: "採用情報", href: "/recruit" },
    { name: "お問い合わせ", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[var(--gray-900)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[var(--primary)] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">3P</span>
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight">THREE PIECE</span>
                <span className="block text-[10px] text-gray-400 tracking-widest">
                  株式会社スリーピース
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mt-4">
              〒100-0001<br />
              東京都千代田区千代田1-1-1<br />
              スリーピースビル 10F
            </p>
            <p className="text-sm text-gray-400 mt-2">
              TEL: 03-1234-5678
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-bold mb-4 tracking-wider">企業情報</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div>
            <h3 className="text-sm font-bold mb-4 tracking-wider">サービス</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Links */}
          <div>
            <h3 className="text-sm font-bold mb-4 tracking-wider">その他</h3>
            <ul className="space-y-3">
              {footerLinks.other.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} 株式会社スリーピース All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
              プライバシーポリシー
            </Link>
            <Link href="/sitemap" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
              サイトマップ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
