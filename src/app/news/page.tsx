import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ニュース",
};

const categories = ["すべて", "プレスリリース", "お知らせ", "サービス", "メディア"];

const news = [
  { date: "2026.04.01", category: "プレスリリース", title: "AI活用プラットフォーム「ThinkAI」の提供を開始" },
  { date: "2026.03.15", category: "お知らせ", title: "2026年度 新卒採用エントリーを開始しました" },
  { date: "2026.03.01", category: "サービス", title: "DXコンサルティング事業の新サービスラインを発表" },
  { date: "2026.02.20", category: "メディア", title: "日経ビジネスに当社の取り組みが掲載されました" },
  { date: "2026.02.10", category: "お知らせ", title: "福岡オフィス移転のお知らせ" },
  { date: "2026.01.25", category: "プレスリリース", title: "大手製造業A社とのDXパートナーシップ契約を締結" },
  { date: "2026.01.15", category: "お知らせ", title: "年末年始休業のお知らせ" },
  { date: "2025.12.20", category: "サービス", title: "生成AIを活用した業務自動化ソリューションの提供開始" },
  { date: "2025.12.01", category: "メディア", title: "ITmedia にCTOインタビューが掲載されました" },
  { date: "2025.11.15", category: "プレスリリース", title: "シリーズBラウンドにて資金調達を実施" },
  { date: "2025.11.01", category: "お知らせ", title: "社員数100名を突破しました" },
  { date: "2025.10.15", category: "サービス", title: "クラウドマイグレーション支援サービスを開始" },
];

export default function NewsPage() {
  return (
    <>
      <section className="bg-[var(--gray-900)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm tracking-widest text-blue-300 mb-2">NEWS</p>
          <h1 className="text-3xl md:text-4xl font-bold">ニュース</h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat === "すべて"
                    ? "bg-[var(--primary)] text-white"
                    : "bg-[var(--gray-100)] text-[var(--gray-600)] hover:bg-[var(--gray-200)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* News List */}
          <div className="divide-y divide-[var(--gray-100)]">
            {news.map((item) => (
              <Link
                key={item.title}
                href="#"
                className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 py-6 hover:bg-[var(--gray-50)] px-4 -mx-4 rounded-lg transition-colors"
              >
                <time className="text-sm text-[var(--gray-500)] sm:w-28 shrink-0">
                  {item.date}
                </time>
                <span className="text-xs font-medium text-[var(--primary)] bg-blue-50 px-3 py-1 rounded-full w-fit">
                  {item.category}
                </span>
                <h3 className="text-sm md:text-base text-[var(--gray-800)] group-hover:text-[var(--primary)] transition-colors">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center gap-2">
            <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--primary)] text-white text-sm font-medium">
              1
            </span>
            <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--gray-100)] text-[var(--gray-600)] text-sm hover:bg-[var(--gray-200)] cursor-pointer transition-colors">
              2
            </span>
            <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--gray-100)] text-[var(--gray-600)] text-sm hover:bg-[var(--gray-200)] cursor-pointer transition-colors">
              3
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
