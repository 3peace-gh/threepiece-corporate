import Link from "next/link";

const topics = [
  {
    date: "2026.04.01",
    category: "プレスリリース",
    title: "AI活用プラットフォーム「ThinkAI」の提供を開始",
    href: "/news",
  },
  {
    date: "2026.03.15",
    category: "お知らせ",
    title: "2026年度 新卒採用エントリーを開始しました",
    href: "/news",
  },
  {
    date: "2026.03.01",
    category: "サービス",
    title: "DXコンサルティング事業の新サービスラインを発表",
    href: "/news",
  },
  {
    date: "2026.02.20",
    category: "メディア",
    title: "日経ビジネスに当社の取り組みが掲載されました",
    href: "/news",
  },
];

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "DXコンサルティング",
    description: "企業のデジタル戦略策定から実行まで、一気通貫でご支援します。業界知見とテクノロジーを掛け合わせ、ビジネスの変革を加速させます。",
    href: "/services#dx",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "システム開発",
    description: "Webアプリケーション、モバイルアプリ、業務システムなど、最新技術を活用した高品質なシステムを開発します。",
    href: "/services#development",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "AI・データ活用",
    description: "機械学習・生成AI・データ分析を活用し、業務効率化や新たな価値創造を実現します。PoC から本番運用までサポートします。",
    href: "/services#ai",
  },
];

const numbers = [
  { value: "150+", label: "プロジェクト実績" },
  { value: "50+", label: "クライアント企業" },
  { value: "98%", label: "顧客満足度" },
  { value: "120", label: "社員数" },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--gray-900)] via-[#1a2332] to-[var(--primary-dark)] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--primary)] rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-44">
          <div className="max-w-3xl">
            <p className="text-sm tracking-[0.3em] text-blue-300 mb-6 animate-fade-in">
              THREE PIECE Inc.
            </p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8 animate-fade-in-up">
              テクノロジーで、<br />
              未来をデザインする。
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
              株式会社スリーピースは、DX・システム開発・AI活用を通じて<br className="hidden md:block" />
              企業のデジタル変革を支援するテクノロジーカンパニーです。
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up animation-delay-400">
              <Link
                href="/services"
                className="inline-flex items-center px-8 py-4 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white font-medium rounded-lg transition-colors duration-200"
              >
                サービスを見る
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 border border-white/30 hover:bg-white/10 text-white font-medium rounded-lg transition-colors duration-200"
              >
                お問い合わせ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Numbers Section */}
      <section className="bg-white py-16 border-b border-[var(--gray-100)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {numbers.map((item) => (
              <div key={item.label}>
                <p className="text-3xl md:text-4xl font-bold text-[var(--primary)]">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-[var(--gray-500)]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section className="bg-[var(--gray-50)] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-1">
                TOPICS
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)]">
                トピックス
              </h2>
            </div>
            <Link
              href="/news"
              className="text-sm font-medium text-[var(--primary)] hover:text-[var(--primary-dark)] transition-colors flex items-center gap-1"
            >
              一覧を見る
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topics.map((topic) => (
              <Link
                key={topic.title}
                href={topic.href}
                className="group bg-white rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-[var(--gray-100)]"
              >
                <div className="flex items-center gap-4 mb-3">
                  <time className="text-xs text-[var(--gray-500)]">{topic.date}</time>
                  <span className="text-xs font-medium text-[var(--primary)] bg-blue-50 px-3 py-1 rounded-full">
                    {topic.category}
                  </span>
                </div>
                <h3 className="text-sm md:text-base font-medium text-[var(--gray-800)] group-hover:text-[var(--primary)] transition-colors leading-relaxed">
                  {topic.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-1">
              SERVICES
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)]">
              事業内容
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group p-8 rounded-2xl border border-[var(--gray-200)] hover:border-[var(--primary)] hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-[var(--primary)] mb-6 group-hover:bg-[var(--primary)] group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--gray-900)] mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-[var(--gray-600)] leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 text-sm font-medium text-[var(--primary)] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  詳しく見る
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            お気軽にお問い合わせください
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            プロジェクトのご相談、お見積もり、その他ご質問がございましたら、お気軽にご連絡ください。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-10 py-4 bg-white text-[var(--primary)] font-bold rounded-lg hover:bg-gray-50 transition-colors duration-200 shadow-lg"
          >
            お問い合わせはこちら
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
