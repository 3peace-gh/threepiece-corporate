import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "魚のLINEスタンプ",
  description:
    "株式会社スリーピースが制作したオリジナルの魚キャラクターLINEスタンプ。すべて自社デザインのオリジナル作品です。",
};

type Variant =
  | "happy"
  | "love"
  | "sleep"
  | "excited"
  | "sorry"
  | "cheer"
  | "bye"
  | "cry";

type Sticker = {
  variant: Variant;
  text: string;
  body: string;
  dark: string;
  belly: string;
};

const stickers: Sticker[] = [
  { variant: "happy", text: "おはよう！", body: "#ff944d", dark: "#f2742a", belly: "#ffd9b3" },
  { variant: "love", text: "ありがとう♪", body: "#ff7eb6", dark: "#ef5fa0", belly: "#ffd1e6" },
  { variant: "sleep", text: "おやすみ…", body: "#5aa9e6", dark: "#3d8bd4", belly: "#cfe6fb" },
  { variant: "excited", text: "うれしい！", body: "#ffce3a", dark: "#f2b400", belly: "#fff0b8" },
  { variant: "sorry", text: "ごめんね", body: "#4ecdc4", dark: "#2bb3a9", belly: "#cdf3ef" },
  { variant: "cheer", text: "がんばろ！", body: "#ff6b6b", dark: "#ee5253", belly: "#ffd2d2" },
  { variant: "bye", text: "またね〜", body: "#63c97a", dark: "#46af5e", belly: "#d3f3da" },
  { variant: "cry", text: "えーん", body: "#a98bd6", dark: "#8e6fc7", belly: "#e6dcf5" },
];

function Fish({ variant, body, dark, belly }: Omit<Sticker, "text">) {
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full" role="img" aria-hidden="true">
      {/* bubbles rising from the mouth */}
      <circle cx="30" cy="92" r="7" fill={dark} opacity="0.35" />
      <circle cx="17" cy="66" r="4.5" fill={dark} opacity="0.3" />
      <circle cx="26" cy="46" r="3" fill={dark} opacity="0.25" />

      {/* tail */}
      <path d="M168 122 L224 84 Q232 122 224 160 Z" fill={dark} />
      {/* dorsal fin */}
      <path d="M104 70 Q124 38 158 60 Q146 80 112 80 Z" fill={dark} />
      {/* ventral fin */}
      <path d="M104 174 Q124 206 158 184 Q146 164 112 164 Z" fill={dark} />

      {/* body */}
      <ellipse cx="116" cy="122" rx="74" ry="54" fill={body} />
      {/* belly */}
      <path d="M64 150 Q116 196 178 150 Q150 176 116 176 Q82 176 64 150 Z" fill={belly} opacity="0.9" />
      {/* side fin */}
      <path d="M124 128 Q150 140 142 162 Q124 154 120 134 Z" fill={dark} opacity="0.85" />

      {/* cheek blush */}
      <ellipse cx="72" cy="142" rx="11" ry="6.5" fill="#ff7a7a" opacity="0.45" />

      <Face variant={variant} dark={dark} />
    </svg>
  );
}

function Face({ variant, dark }: { variant: Variant; dark: string }) {
  switch (variant) {
    case "happy":
      return (
        <>
          <circle cx="84" cy="104" r="17" fill="#fff" />
          <circle cx="80" cy="106" r="9" fill="#33312f" />
          <circle cx="76" cy="102" r="3" fill="#fff" />
          <path d="M44 134 Q56 146 72 138" stroke="#33312f" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M96 80 l4 -10 l4 10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case "love":
      return (
        <>
          {/* happy closed eye */}
          <path d="M72 104 Q84 92 96 104" stroke="#33312f" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* smile */}
          <path d="M46 134 Q58 148 74 138" stroke="#33312f" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* floating heart */}
          <path
            d="M108 64 c-6 -8 -20 -3 -20 8 c0 9 14 16 20 22 c6 -6 20 -13 20 -22 c0 -11 -14 -16 -20 -8 Z"
            fill="#ff4d79"
          />
        </>
      );
    case "sleep":
      return (
        <>
          {/* closed sleepy eye */}
          <path d="M70 106 Q84 116 98 106" stroke="#33312f" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* small mouth */}
          <circle cx="56" cy="134" r="5" fill="#33312f" />
          {/* Zzz */}
          <text x="118" y="68" fontSize="22" fontWeight="700" fill={dark} fontFamily="sans-serif">
            zZ
          </text>
        </>
      );
    case "excited":
      return (
        <>
          {/* star sparkle eye */}
          <circle cx="84" cy="104" r="17" fill="#fff" />
          <circle cx="84" cy="104" r="9" fill="#33312f" />
          <circle cx="80" cy="100" r="3.5" fill="#fff" />
          {/* open big smile */}
          <path d="M44 130 Q60 152 78 132 Q62 142 44 130 Z" fill="#7a2e2e" />
          <path d="M44 130 Q60 152 78 132" stroke="#33312f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* sparkles */}
          <path d="M120 70 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 Z" fill="#fff" />
          <path d="M150 110 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 Z" fill="#fff" />
        </>
      );
    case "sorry":
      return (
        <>
          {/* worried eye */}
          <circle cx="84" cy="106" r="14" fill="#fff" />
          <circle cx="82" cy="110" r="7" fill="#33312f" />
          <circle cx="79" cy="107" r="2.5" fill="#fff" />
          {/* eyebrow */}
          <path d="M70 88 Q84 84 96 92" stroke="#33312f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* wavy mouth */}
          <path d="M46 136 q8 -8 14 0 q6 8 12 0" stroke="#33312f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* sweat drop */}
          <path d="M108 84 c-7 9 -7 16 0 16 c7 0 7 -7 0 -16 Z" fill="#5ec6f0" />
        </>
      );
    case "cheer":
      return (
        <>
          {/* determined eye */}
          <circle cx="84" cy="104" r="16" fill="#fff" />
          <circle cx="84" cy="106" r="9" fill="#33312f" />
          <circle cx="80" cy="102" r="3" fill="#fff" />
          <path d="M68 90 Q84 86 98 94" stroke="#33312f" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* open shouting mouth */}
          <path d="M46 130 Q58 150 74 134 Q60 140 46 130 Z" fill="#7a2e2e" />
          {/* spark / exclamation */}
          <text x="116" y="78" fontSize="30" fontWeight="800" fill={dark} fontFamily="sans-serif">
            !
          </text>
        </>
      );
    case "bye":
      return (
        <>
          {/* winking eye */}
          <path d="M72 104 Q84 96 96 104" stroke="#33312f" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* gentle smile */}
          <path d="M46 134 Q58 146 74 137" stroke="#33312f" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* waving fin emphasis */}
          <path d="M150 96 q10 -6 18 2" stroke={dark} strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M156 84 q12 -4 20 6" stroke={dark} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
        </>
      );
    case "cry":
      return (
        <>
          {/* teary eye */}
          <circle cx="84" cy="104" r="16" fill="#fff" />
          <circle cx="84" cy="106" r="8" fill="#33312f" />
          <circle cx="80" cy="103" r="2.5" fill="#fff" />
          {/* tears */}
          <path d="M76 120 q-4 18 0 30 q6 -12 0 -30 Z" fill="#5ec6f0" />
          <path d="M92 120 q4 18 0 30 q-6 -12 0 -30 Z" fill="#5ec6f0" />
          {/* crying open mouth */}
          <ellipse cx="56" cy="138" rx="9" ry="11" fill="#7a2e2e" />
        </>
      );
  }
}

export default function StickersPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[var(--gray-900)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm tracking-widest text-blue-300 mb-2">LINE STICKERS</p>
          <h1 className="text-3xl md:text-4xl font-bold">魚のLINEスタンプ</h1>
          <p className="mt-4 text-gray-300 max-w-2xl leading-relaxed">
            おさかなの仲間たちがあなたのトークを彩ります。毎日使えるあいさつから
            気持ちを伝えるひとことまで、全8種類のオリジナルスタンプ。
          </p>
        </div>
      </section>

      {/* Sticker Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-[var(--primary)] tracking-widest mb-2">
              SUKOSUKO FISH
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)]">
              すこすこフィッシュ
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {stickers.map((s) => (
              <div
                key={s.text}
                className="group rounded-2xl border border-[var(--gray-200)] bg-[var(--gray-50)] p-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-square flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Fish variant={s.variant} body={s.body} dark={s.dark} belly={s.belly} />
                </div>
                <p className="mt-2 text-center text-sm font-bold text-[var(--gray-800)]">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notice */}
      <section className="pb-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-blue-50 border border-blue-100 p-6 text-sm text-[var(--gray-600)] leading-relaxed">
            <p className="font-bold text-[var(--gray-800)] mb-2">スタンプについて</p>
            <p>
              本ページのキャラクターはすべて株式会社スリーピースが制作したオリジナルデザインです。
              第三者の著作物は使用していません。LINE Creators Marketでの配信を予定しています。
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
