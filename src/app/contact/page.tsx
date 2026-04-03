import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お問い合わせ",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[var(--gray-900)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm tracking-widest text-blue-300 mb-2">CONTACT</p>
          <h1 className="text-3xl md:text-4xl font-bold">お問い合わせ</h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[var(--gray-600)] mb-10 text-center leading-relaxed">
            サービスに関するご質問、お見積もりのご依頼、採用に関するお問い合わせなど、
            お気軽にご連絡ください。通常2営業日以内にご返信いたします。
          </p>

          <form className="space-y-6">
            {/* Inquiry Type */}
            <div>
              <label className="block text-sm font-medium text-[var(--gray-700)] mb-2">
                お問い合わせ種別 <span className="text-red-500">*</span>
              </label>
              <select className="w-full px-4 py-3 rounded-lg border border-[var(--gray-300)] text-sm text-[var(--gray-700)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent">
                <option value="">選択してください</option>
                <option value="service">サービスについて</option>
                <option value="estimate">お見積もりのご依頼</option>
                <option value="recruit">採用について</option>
                <option value="media">取材・メディアについて</option>
                <option value="other">その他</option>
              </select>
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-sm font-medium text-[var(--gray-700)] mb-2">
                会社名 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="例：株式会社〇〇"
                className="w-full px-4 py-3 rounded-lg border border-[var(--gray-300)] text-sm placeholder-[var(--gray-300)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
              />
            </div>

            {/* Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--gray-700)] mb-2">
                  お名前（姓） <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="山田"
                  className="w-full px-4 py-3 rounded-lg border border-[var(--gray-300)] text-sm placeholder-[var(--gray-300)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--gray-700)] mb-2">
                  お名前（名） <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="太郎"
                  className="w-full px-4 py-3 rounded-lg border border-[var(--gray-300)] text-sm placeholder-[var(--gray-300)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[var(--gray-700)] mb-2">
                メールアドレス <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="example@company.co.jp"
                className="w-full px-4 py-3 rounded-lg border border-[var(--gray-300)] text-sm placeholder-[var(--gray-300)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-[var(--gray-700)] mb-2">
                電話番号
              </label>
              <input
                type="tel"
                placeholder="03-1234-5678"
                className="w-full px-4 py-3 rounded-lg border border-[var(--gray-300)] text-sm placeholder-[var(--gray-300)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-[var(--gray-700)] mb-2">
                お問い合わせ内容 <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={6}
                placeholder="お問い合わせ内容をご記入ください"
                className="w-full px-4 py-3 rounded-lg border border-[var(--gray-300)] text-sm placeholder-[var(--gray-300)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent resize-vertical"
              />
            </div>

            {/* Privacy Policy */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="privacy"
                className="mt-1 w-4 h-4 rounded border-[var(--gray-300)] text-[var(--primary)] focus:ring-[var(--primary)]"
              />
              <label htmlFor="privacy" className="text-sm text-[var(--gray-600)]">
                <a href="/privacy" className="text-[var(--primary)] underline">プライバシーポリシー</a>
                に同意の上、送信してください。
              </label>
            </div>

            {/* Submit */}
            <div className="text-center pt-4">
              <button
                type="submit"
                className="inline-flex items-center px-12 py-4 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white font-medium rounded-lg transition-colors duration-200 shadow-lg"
              >
                送信する
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-[var(--gray-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-[var(--gray-900)] text-sm mb-1">メール</h3>
              <p className="text-sm text-[var(--gray-600)]">info@threepiece.co.jp</p>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-bold text-[var(--gray-900)] text-sm mb-1">電話</h3>
              <p className="text-sm text-[var(--gray-600)]">03-1234-5678（平日 9:00-18:00）</p>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-[var(--gray-900)] text-sm mb-1">所在地</h3>
              <p className="text-sm text-[var(--gray-600)]">東京都千代田区千代田1-1-1</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
