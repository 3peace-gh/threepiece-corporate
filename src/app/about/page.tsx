import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "会社概要",
};

const companyInfo = [
  { label: "会社名", value: "株式会社スリーピース（THREE PIECE Inc.）" },
  { label: "設立", value: "2018年4月1日" },
  { label: "代表取締役", value: "山田 太郎" },
  { label: "資本金", value: "1億円" },
  { label: "従業員数", value: "120名（2026年4月現在）" },
  { label: "事業内容", value: "DXコンサルティング、システム開発、AI・データ活用支援" },
  { label: "所在地", value: "〒100-0001 東京都千代田区千代田1-1-1 スリーピースビル 10F" },
  { label: "電話番号", value: "03-1234-5678" },
  { label: "取引銀行", value: "三菱UFJ銀行、みずほ銀行" },
];

const history = [
  { year: "2018", event: "東京都千代田区にて設立。システム開発事業を開始" },
  { year: "2019", event: "DXコンサルティング事業を本格始動" },
  { year: "2020", event: "AI・データ活用事業部を新設。社員数50名突破" },
  { year: "2021", event: "大阪オフィスを開設。大手製造業のDX案件を複数受注" },
  { year: "2022", event: "資本金1億円に増資。社員数80名突破" },
  { year: "2023", event: "自社プロダクト「ThinkAI」の開発を開始" },
  { year: "2024", event: "福岡オフィスを開設。パートナーアライアンスを拡大" },
  { year: "2025", event: "社員数100名突破。生成AI活用サービスを本格展開" },
  { year: "2026", event: "AI活用プラットフォーム「ThinkAI」正式リリース" },
];

const executives = [
  {
    name: "山田 太郎",
    role: "代表取締役 CEO",
    bio: "大手SIerにて15年間、金融・製造業のシステム開発プロジェクトをリード。2018年に株式会社スリーピースを設立。テクノロジーの力で企業の変革を支援するという理念のもと、経営をリードしている。",
  },
  {
    name: "鈴木 花子",
    role: "取締役 CTO",
    bio: "外資系テクノロジー企業にてAI研究開発に従事。機械学習とクラウドアーキテクチャの専門家。当社の技術戦略と開発組織のマネジメントを担当。",
  },
  {
    name: "佐藤 次郎",
    role: "取締役 COO",
    bio: "コンサルティングファームにて事業戦略・DX戦略の策定に10年以上携わる。当社ではコンサルティング事業とビジネス開発を統括。",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[var(--gray-900)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm tracking-widest text-blue-300 mb-2">ABOUT</p>
          <h1 className="text-3xl md:text-4xl font-bold">会社概要</h1>
        </div>
      </section>

      {/* CEO Message */}
      <section id="message" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-2">MESSAGE</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)] mb-8">
              代表メッセージ
            </h2>
            <div className="text-left space-y-4 text-[var(--gray-700)] leading-relaxed">
              <p>
                株式会社スリーピースは「テクノロジーで、未来をデザインする」という理念のもと、
                2018年の創業以来、企業のデジタル変革に寄り添ってまいりました。
              </p>
              <p>
                急速に変化するテクノロジーの世界において、私たちは常にお客様の課題に真摯に向き合い、
                最適なソリューションを提供し続けることをお約束します。
                DX、AI、クラウドといった先端技術を駆使し、お客様のビジネスに新たな価値を創出します。
              </p>
              <p>
                これからも「人」と「テクノロジー」の掛け合わせで、
                社会に貢献する企業であり続けることを目指してまいります。
              </p>
              <p className="text-right mt-8 font-medium text-[var(--gray-900)]">
                代表取締役 CEO　山田 太郎
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 bg-[var(--gray-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-2">COMPANY</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)]">会社情報</h2>
          </div>
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm overflow-hidden">
            {companyInfo.map((item, index) => (
              <div
                key={item.label}
                className={`flex flex-col sm:flex-row ${
                  index !== companyInfo.length - 1 ? "border-b border-[var(--gray-100)]" : ""
                }`}
              >
                <div className="sm:w-48 px-6 py-4 bg-[var(--gray-50)] font-medium text-sm text-[var(--gray-700)]">
                  {item.label}
                </div>
                <div className="flex-1 px-6 py-4 text-sm text-[var(--gray-600)]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executives */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-2">EXECUTIVES</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)]">役員紹介</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {executives.map((exec) => (
              <div key={exec.name} className="bg-[var(--gray-50)] rounded-2xl p-8">
                <div className="w-20 h-20 bg-[var(--gray-200)] rounded-full mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-10 h-10 text-[var(--gray-400)]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[var(--gray-900)] text-center">{exec.name}</h3>
                <p className="text-sm text-[var(--primary)] text-center mb-4">{exec.role}</p>
                <p className="text-sm text-[var(--gray-600)] leading-relaxed">{exec.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-[var(--gray-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-2">HISTORY</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)]">沿革</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            {history.map((item, index) => (
              <div key={item.year} className="flex gap-6 relative">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-[var(--primary)] rounded-full z-10" />
                  {index !== history.length - 1 && (
                    <div className="w-px flex-1 bg-[var(--gray-200)]" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="font-bold text-[var(--primary)] text-lg">{item.year}</p>
                  <p className="text-sm text-[var(--gray-700)] mt-1">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Access */}
      <section id="access" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-2">ACCESS</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)]">アクセス</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="bg-[var(--gray-100)] rounded-2xl h-64 flex items-center justify-center mb-6">
              <p className="text-[var(--gray-500)] text-sm">Google Map 埋め込みエリア</p>
            </div>
            <div className="text-sm text-[var(--gray-700)] space-y-2">
              <p className="font-medium">株式会社スリーピース 本社</p>
              <p>〒100-0001 東京都千代田区千代田1-1-1 スリーピースビル 10F</p>
              <p>東京メトロ千代田線「大手町駅」C13a出口より徒歩3分</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
