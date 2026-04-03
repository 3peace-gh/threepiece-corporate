import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "採用情報",
};

const values = [
  {
    title: "Challenge",
    subtitle: "挑戦",
    description: "新しい技術やアイデアに果敢に挑戦し、常に成長し続ける文化を大切にしています。",
  },
  {
    title: "Collaboration",
    subtitle: "共創",
    description: "多様なバックグラウンドを持つメンバーが協力し、チームとして最大の成果を生み出します。",
  },
  {
    title: "Commitment",
    subtitle: "貢献",
    description: "テクノロジーの力で社会に貢献し、お客様のビジネス成功にコミットします。",
  },
];

const positions = [
  {
    type: "エンジニア",
    roles: [
      { title: "フロントエンドエンジニア", experience: "3年以上", location: "東京" },
      { title: "バックエンドエンジニア", experience: "3年以上", location: "東京・大阪" },
      { title: "AIエンジニア", experience: "2年以上", location: "東京" },
      { title: "SRE / インフラエンジニア", experience: "3年以上", location: "東京" },
    ],
  },
  {
    type: "ビジネス",
    roles: [
      { title: "DXコンサルタント", experience: "3年以上", location: "東京・大阪・福岡" },
      { title: "プロジェクトマネージャー", experience: "5年以上", location: "東京" },
      { title: "営業（ソリューション営業）", experience: "2年以上", location: "東京・大阪" },
    ],
  },
];

const benefits = [
  "フレックスタイム制（コアタイム 11:00-15:00）",
  "リモートワーク可（週3回まで）",
  "年間休日125日以上",
  "書籍購入・カンファレンス参加費補助",
  "資格取得支援制度",
  "育児・介護休暇制度",
  "社内勉強会・LT大会（月1回）",
  "副業OK（要申請）",
];

export default function RecruitPage() {
  return (
    <>
      <section className="bg-[var(--gray-900)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm tracking-widest text-blue-300 mb-2">RECRUIT</p>
          <h1 className="text-3xl md:text-4xl font-bold">採用情報</h1>
          <p className="mt-4 text-gray-300 max-w-2xl">
            テクノロジーで未来をデザインする仲間を募集しています。
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-2">VALUES</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)]">
              私たちの価値観
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="text-center p-8 rounded-2xl border border-[var(--gray-200)]"
              >
                <h3 className="text-2xl font-bold text-[var(--primary)]">{value.title}</h3>
                <p className="text-sm text-[var(--gray-500)] mt-1 mb-4">{value.subtitle}</p>
                <p className="text-sm text-[var(--gray-600)] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Positions */}
      <section className="py-20 bg-[var(--gray-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-2">POSITIONS</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)]">
              募集職種
            </h2>
          </div>
          {positions.map((group) => (
            <div key={group.type} className="mb-12 last:mb-0">
              <h3 className="text-lg font-bold text-[var(--gray-900)] mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-[var(--primary)] rounded-full" />
                {group.type}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.roles.map((role) => (
                  <div
                    key={role.title}
                    className="bg-white rounded-xl p-6 border border-[var(--gray-100)] hover:shadow-md transition-shadow"
                  >
                    <h4 className="font-bold text-[var(--gray-900)] mb-3">{role.title}</h4>
                    <div className="flex flex-wrap gap-3">
                      <span className="text-xs bg-[var(--gray-100)] text-[var(--gray-600)] px-3 py-1 rounded-full">
                        経験 {role.experience}
                      </span>
                      <span className="text-xs bg-[var(--gray-100)] text-[var(--gray-600)] px-3 py-1 rounded-full">
                        勤務地: {role.location}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-2">BENEFITS</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)]">
              福利厚生・制度
            </h2>
          </div>
          <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 p-4 bg-[var(--gray-50)] rounded-xl">
                <svg
                  className="w-5 h-5 text-[var(--primary)] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-[var(--gray-700)]">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            一緒に未来を創りませんか？
          </h2>
          <p className="text-blue-100 mb-8">
            ご応募・ご質問はお気軽にお問い合わせください。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-10 py-4 bg-white text-[var(--primary)] font-bold rounded-lg hover:bg-gray-50 transition-colors shadow-lg"
          >
            エントリー・お問い合わせ
          </Link>
        </div>
      </section>
    </>
  );
}
