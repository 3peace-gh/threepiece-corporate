import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "サービス",
};

const services = [
  {
    id: "dx",
    label: "01",
    title: "DXコンサルティング",
    description:
      "企業のデジタル戦略策定から実行まで、一気通貫でご支援します。現状分析・課題整理から、ロードマップ策定、実行支援、効果測定まで、お客様に寄り添ったコンサルティングを提供します。",
    features: [
      "デジタル戦略策定・ロードマップ作成",
      "業務プロセスの可視化・改善提案",
      "DX推進体制の構築支援",
      "デジタル人材の育成支援",
      "KPI設計と効果測定",
    ],
  },
  {
    id: "development",
    label: "02",
    title: "システム開発",
    description:
      "Webアプリケーション、モバイルアプリ、業務システムなど、お客様のビジネスニーズに合わせた最適なシステムを設計・開発します。アジャイル開発手法を取り入れ、迅速かつ柔軟なデリバリーを実現します。",
    features: [
      "Webアプリケーション開発（React, Next.js, Vue.js）",
      "モバイルアプリ開発（iOS / Android / Flutter）",
      "業務システム・ERPカスタマイズ",
      "API設計・マイクロサービス構築",
      "クラウドインフラ構築・運用（AWS, GCP, Azure）",
    ],
  },
  {
    id: "ai",
    label: "03",
    title: "AI・データ活用",
    description:
      "機械学習・生成AI・データ分析を活用し、ビジネス課題の解決と新たな価値創造を支援します。PoC（概念実証）から本番環境での運用まで、エンドツーエンドでサポートします。",
    features: [
      "生成AI（LLM）活用・業務組み込み",
      "データ分析基盤の構築",
      "機械学習モデルの開発・運用（MLOps）",
      "自然言語処理・画像認識の実装",
      "自社プロダクト「ThinkAI」の導入支援",
    ],
  },
];

const techStack = [
  { category: "フロントエンド", items: ["React", "Next.js", "Vue.js", "TypeScript"] },
  { category: "バックエンド", items: ["Node.js", "Python", "Go", "Java"] },
  { category: "AI / ML", items: ["PyTorch", "LangChain", "OpenAI API", "TensorFlow"] },
  { category: "インフラ", items: ["AWS", "GCP", "Docker", "Kubernetes"] },
  { category: "データ", items: ["PostgreSQL", "BigQuery", "Redis", "Elasticsearch"] },
  { category: "DevOps", items: ["GitHub Actions", "Terraform", "Datadog", "Sentry"] },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-[var(--gray-900)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm tracking-widest text-blue-300 mb-2">SERVICES</p>
          <h1 className="text-3xl md:text-4xl font-bold">サービス</h1>
          <p className="mt-4 text-gray-300 max-w-2xl">
            テクノロジーとビジネスの架け橋として、3つの事業領域でお客様の課題解決を支援します。
          </p>
        </div>
      </section>

      {/* Service Details */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`py-20 ${index % 2 === 0 ? "bg-white" : "bg-[var(--gray-50)]"}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-5xl font-bold text-[var(--primary)] opacity-20">
                  {service.label}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)] mt-2 mb-6">
                  {service.title}
                </h2>
                <p className="text-[var(--gray-600)] leading-relaxed mb-8">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-[var(--primary)] mt-0.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-[var(--gray-700)]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[var(--gray-100)] rounded-2xl h-72 lg:h-80 flex items-center justify-center">
                <p className="text-[var(--gray-400)] text-sm">イメージ画像</p>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Tech Stack */}
      <section className="py-20 bg-[var(--gray-900)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-blue-300 tracking-widest mb-2">TECHNOLOGY</p>
            <h2 className="text-2xl md:text-3xl font-bold">技術スタック</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {techStack.map((stack) => (
              <div key={stack.category}>
                <h3 className="text-sm font-bold text-blue-300 mb-3">{stack.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {stack.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1.5 bg-white/10 rounded-full text-gray-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[var(--gray-900)] mb-4">
            サービスについてのご相談
          </h2>
          <p className="text-[var(--gray-600)] mb-8 max-w-xl mx-auto">
            お客様の課題やご要望に合わせて最適なプランをご提案します。まずはお気軽にご相談ください。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white font-medium rounded-lg transition-colors"
          >
            お問い合わせ
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
