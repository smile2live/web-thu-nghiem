"use client";

import { useState } from "react";
import { RussianLetter, StartPoint } from "@/data/alphabet";
import { stripStress } from "@/lib/speech";
import { SpeakerIcon } from "./Icons";

interface CyrillicScriptShowcaseProps {
  letter: RussianLetter;
  onSpeakSampleWord: (cleanText: string, speechKey: string) => void;
  speakingKey: string | null;
}

const STROKE_ARROW_LEGEND = [
  { symbol: "↘", label: "Kéo xiên xuống" },
  { symbol: "↗", label: "Hất xiên lên" },
  { symbol: "↻", label: "Lượn vòng thuận KĐH" },
  { symbol: "↺", label: "Lượn vòng ngược KĐH" },
  { symbol: "↳", label: "Đá móc nối sang phải" },
  { symbol: "↲", label: "Uốn móc sang trái" },
] as const;

const HANDBOOK_CONFUSING_PAIRS = [
  {
    pair: "Т т",
    lookAlike: "m",
    sample: "три",
    note: "Chữ thường in nghiêng và viết tay có 3 vòm nối trên giống hệt chữ 'm' Latinh.",
  },
  {
    pair: "Д д",
    lookAlike: "D / g",
    sample: "дом",
    note: "Chữ Hoa viết tay giống 'D'; chữ Thường in nghiêng & viết tay có đuôi dưới dòng giống 'g'.",
  },
  {
    pair: "И и",
    lookAlike: "u",
    sample: "имя",
    note: "Chữ thường in nghiêng & viết tay mất gạch chéo, lượn võng đáy giống chữ 'u' (й giống 'ŭ').",
  },
  {
    pair: "П п",
    lookAlike: "n",
    sample: "папа",
    note: "Chữ thường in nghiêng & viết tay uốn vòm đỉnh tròn giống hệt chữ 'n' Latinh.",
  },
  {
    pair: "Г г",
    lookAlike: "r ngược",
    sample: "город",
    note: "Chữ thường in nghiêng & viết tay lượn mềm thành dáng chữ 'r' ngược / móc sóng.",
  },
  {
    pair: "З з",
    lookAlike: "3",
    sample: "завтра",
    note: "Đều giống số '3'; khi viết tay chữ thường kéo vòng khuyết dài xuống dưới dòng kẻ.",
  },
  {
    pair: "Л / М / Я",
    lookAlike: "Có móc đầu",
    sample: "мама",
    note: "Bắt buộc khởi đầu bằng nét móc tròn nhỏ ở chân trái (luôn dùng nối dưới ở chữ trước).",
  },
  {
    pair: "Ш / Щ / Ц",
    lookAlike: "Cột đứng",
    sample: "борщ",
    note: "Ш có 3 cột nối đáy; Щ có 3 cột + đuôi thắt dưới dòng; Ц có 2 cột + đuôi thắt dưới dòng.",
  },
] as const;

function NotebookGridSvg({
  dot,
  showMiddleLine = true,
}: {
  dot?: StartPoint;
  showMiddleLine?: boolean;
}) {
  // 65-degree slant from horizontal => dx = dy * cot(65 deg) ~= dy * 0.4663
  // For height 100, dx = 46.63 (slanted right from bottom to top)
  const slantOffsets = [-30, -5, 20, 45, 70, 95];

  return (
    <svg
      viewBox="0 0 120 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Horizontal ruled lines (Propisi standard) */}
      <line
        x1="0"
        y1="22"
        x2="120"
        y2="22"
        stroke="#CBD5E1"
        strokeWidth="0.7"
        strokeDasharray="2 2"
        opacity="0.75"
      />
      {showMiddleLine && (
        <line
          x1="0"
          y1="40"
          x2="120"
          y2="40"
          stroke="#94A3B8"
          strokeWidth="0.8"
          opacity="0.75"
        />
      )}
      <line
        x1="0"
        y1="72"
        x2="120"
        y2="72"
        stroke="#94A3B8"
        strokeWidth="0.95"
        opacity="0.9"
      />
      <line
        x1="0"
        y1="90"
        x2="120"
        y2="90"
        stroke="#CBD5E1"
        strokeWidth="0.7"
        strokeDasharray="2 2"
        opacity="0.75"
      />

      {/* 65-degree slant guide lines */}
      {slantOffsets.map((xBottom) => (
        <line
          key={xBottom}
          x1={xBottom}
          y1="100"
          x2={xBottom + 46.63}
          y2="0"
          stroke="#CBD5E1"
          strokeWidth="0.7"
          opacity="0.7"
        />
      ))}

      {/* Starting pen red dot */}
      {dot && (
        <g>
          <circle
            cx={(dot.x / 100) * 120}
            cy={dot.y}
            r="3.2"
            fill="#EF4444"
          />
          <circle
            cx={(dot.x / 100) * 120}
            cy={dot.y}
            r="5.5"
            fill="#EF4444"
            opacity="0.22"
          />
        </g>
      )}
    </svg>
  );
}

export function CyrillicScriptShowcase({
  letter,
  onSpeakSampleWord,
  speakingKey,
}: CyrillicScriptShowcaseProps) {
  const sampleWordKey = `alpha-sample-${letter.id}`;
  const cleanSampleWord = stripStress(letter.sampleWordRu);

  return (
    <section
      aria-label={`Đối chiếu 3 mặt chữ và hướng dẫn viết ${letter.upper} ${letter.lower}`}
      className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
            Đối chiếu 3 mặt chữ &amp; Vở ô ly nghiêng 65° —{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              {letter.upper} {letter.lower}
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            So sánh chữ in thẳng, chữ in nghiêng sách báo và chữ viết tay Про́писи chuẩn Viện Pushkin.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSpeakSampleWord(cleanSampleWord, sampleWordKey)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
            speakingKey === sampleWordKey
              ? "border-indigo-500 bg-indigo-600 text-white"
              : "border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300"
          }`}
        >
          <SpeakerIcon className="h-3.5 w-3.5" />
          Từ mẫu: {letter.sampleWordRu}
        </button>
      </div>

      {/* 3 Parallel Columns */}
      <div className="grid gap-3.5 md:grid-cols-3">
        {/* Column 1: Upright Print */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              1. Chữ in thẳng
            </span>
            <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500 shadow-2xs dark:bg-slate-900 dark:text-slate-400">
              Biển báo • Web
            </span>
          </div>

          <div className="my-4 grid grid-cols-2 gap-2.5">
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white py-3 dark:border-slate-700 dark:bg-slate-900">
              <span className="text-[10px] font-medium uppercase text-slate-400">
                Chữ Hoa
              </span>
              <span className="mt-1 font-sans text-4xl font-bold text-slate-900 dark:text-white">
                {letter.upper}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white py-3 dark:border-slate-700 dark:bg-slate-900">
              <span className="text-[10px] font-medium uppercase text-slate-400">
                Chữ Thường
              </span>
              <span className="mt-1 font-sans text-4xl font-bold text-slate-700 dark:text-slate-200">
                {letter.lower}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-center dark:border-slate-700 dark:bg-slate-900">
            <span className="text-[10px] uppercase tracking-wider text-slate-400">
              Từ mẫu
            </span>
            <div className="font-sans text-lg font-bold text-slate-900 dark:text-white">
              {letter.sampleWordRu}
            </div>
          </div>
        </div>

        {/* Column 2: Book/Press Italic */}
        <div className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              2. Chữ in nghiêng
            </span>
            <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-amber-700 shadow-2xs dark:bg-slate-900 dark:text-amber-300">
              Sách • Báo chí
            </span>
          </div>

          <div className="my-4 grid grid-cols-2 gap-2.5">
            <div className="flex flex-col items-center justify-center rounded-xl border border-amber-200/70 bg-white py-3 dark:border-amber-900/50 dark:bg-slate-900">
              <span className="text-[10px] font-medium uppercase text-slate-400">
                Chữ Hoa
              </span>
              <span
                style={{
                  fontFamily: 'Georgia, "Times New Roman", Times, serif',
                }}
                className="mt-1 text-4xl font-normal italic text-slate-900 dark:text-white"
              >
                {letter.upper}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl border border-amber-200/70 bg-white py-3 dark:border-amber-900/50 dark:bg-slate-900">
              <span className="text-[10px] font-medium uppercase text-slate-400">
                Chữ Thường
              </span>
              <span
                style={{
                  fontFamily: 'Georgia, "Times New Roman", Times, serif',
                }}
                className="mt-1 text-4xl font-normal italic text-amber-700 dark:text-amber-300"
              >
                {letter.lower}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200/70 bg-white px-3 py-2 text-center dark:border-amber-900/50 dark:bg-slate-900">
            <span className="text-[10px] uppercase tracking-wider text-slate-400">
              Từ mẫu
            </span>
            <div
              style={{
                fontFamily: 'Georgia, "Times New Roman", Times, serif',
              }}
              className="text-lg font-normal italic text-slate-900 dark:text-white"
            >
              {letter.sampleWordRu}
            </div>
          </div>
        </div>

        {/* Column 3: Propisi Handwriting + 65-degree Ruled Notebook SVG */}
        <div className="flex flex-col justify-between rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              3. Viết tay (Про́писи)
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600 shadow-2xs dark:bg-slate-900 dark:text-slate-300">
              <span className="h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />
              Điểm đặt bút • 65°
            </span>
          </div>

          <div className="my-4 grid grid-cols-2 gap-2.5">
            <div className="relative flex h-24 flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950">
              <NotebookGridSvg dot={letter.startDotUpper} />
              <span className="relative z-10 font-handwriting text-5xl leading-none text-slate-900 dark:text-white">
                {letter.upper}
              </span>
              <span className="absolute bottom-1 right-1.5 z-10 text-[9px] font-semibold uppercase text-slate-400">
                Hoa
              </span>
            </div>

            <div className="relative flex h-24 flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950">
              <NotebookGridSvg dot={letter.startDotLower} />
              <span className="relative z-10 font-handwriting text-5xl leading-none text-indigo-700 dark:text-indigo-300">
                {letter.lower}
              </span>
              <span className="absolute bottom-1 right-1.5 z-10 text-[9px] font-semibold uppercase text-slate-400">
                Thường
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white px-3 py-2 text-center dark:border-slate-700 dark:bg-slate-950">
            <NotebookGridSvg showMiddleLine={false} />
            <span className="relative z-10 block text-[10px] uppercase tracking-wider text-slate-400">
              Viết mẫu cả từ
            </span>
            <div className="relative z-10 font-handwriting text-2xl leading-tight text-slate-900 dark:text-white">
              {cleanSampleWord}
            </div>
          </div>
        </div>
      </div>

      {/* 6-Arrow Stroke Legend + 3 Instructional Sections below the 3 columns */}
      <div className="mt-4 space-y-3">
        <div
          aria-label="Bảng chú giải ký hiệu mũi tên đi nét"
          className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-3 dark:border-indigo-900/50 dark:bg-indigo-950/20"
        >
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            Chú giải 6 ký hiệu mũi tên đi nét
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
            {STROKE_ARROW_LEGEND.map((item) => (
              <div
                key={item.symbol}
                className="flex items-center gap-1.5 rounded-xl border border-indigo-100/80 bg-white px-2.5 py-1.5 text-[11px] dark:border-indigo-900/60 dark:bg-slate-900"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-600 font-mono text-xs font-bold text-white">
                  {item.symbol}
                </span>
                <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              Nhận diện mặt chữ (In vs Viết tay)
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {letter.visualDiffVi}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              Cách đi nét Chữ Hoa ({letter.upper})
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {letter.strokeOrderUpperVi}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Cách đi nét Chữ Thường ({letter.lower})
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {letter.strokeOrderLowerVi}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CyrillicScriptHandbook() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section
      aria-label="Cẩm nang Đối chiếu Chữ in và Chữ viết tay Nga"
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
            Cẩm nang Đối chiếu Chữ in &amp; Chữ viết tay Nga
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Quy luật hệ thống giúp đọc thông thạo sách truyện in nghiêng và viết chuẩn Про́писи 65°.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer touch-manipulation"
        >
          {isOpen ? "Thu gọn cẩm nang" : "Mở cẩm nang"}
        </button>
      </div>

      {isOpen && (
        <div className="mt-5 space-y-5">
          {/* Why book italic looks like handwriting */}
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/25">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              1. Tại sao chữ in nghiêng trong sách báo Nga lại giống chữ viết tay?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
              Khác với chữ Latinh thường chỉ nghiêng nhẹ thân chữ thẳng khi in nghiêng, hệ thống chữ in dân sự Nga (<em>Гражда́нский шрифт</em>) kế thừa trực tiếp kiểu chữ viết tay thanh thoát từ thế kỷ XVIII. Vì vậy, khi mở sách truyện, lời thoại hay chú thích báo chí bằng font Serif in nghiêng (như Georgia/Times New Roman), các chữ cái như{" "}
              <span className="font-semibold">т, д, и, п, г</span> sẽ chuyển sang dáng viết tay (<span className="font-serif italic font-semibold">т, д, и, п, г</span>) để mắt người đọc nhận biết mạch chữ tự nhiên hơn.
            </p>
          </div>

          {/* 8 Most Confusing Pairs Table */}
          <div>
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              2. Bảng tóm tắt 8 cặp chữ dễ đọc nhầm nhất khi đọc truyện &amp; viết tay
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
                  <tr>
                    <th className="px-3.5 py-2.5">In thẳng</th>
                    <th className="px-3.5 py-2.5">In nghiêng</th>
                    <th className="px-3.5 py-2.5">Viết tay</th>
                    <th className="px-3.5 py-2.5">Dễ nhầm thành</th>
                    <th className="px-3.5 py-2.5">Quy tắc nhận diện</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {HANDBOOK_CONFUSING_PAIRS.map((row) => (
                    <tr
                      key={row.pair}
                      className="bg-white hover:bg-slate-50/70 dark:bg-slate-900 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-3.5 py-2.5 font-sans text-base font-bold text-slate-900 dark:text-white">
                        {row.pair}
                      </td>
                      <td
                        style={{
                          fontFamily:
                            'Georgia, "Times New Roman", Times, serif',
                        }}
                        className="px-3.5 py-2.5 text-lg italic text-amber-700 dark:text-amber-300"
                      >
                        {row.pair}
                      </td>
                      <td className="px-3.5 py-2.5 font-handwriting text-2xl text-indigo-700 dark:text-indigo-300">
                        {row.sample}
                      </td>
                      <td className="px-3.5 py-2.5 font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
                        {row.lookAlike}
                      </td>
                      <td className="px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 65-degree slant + Upper/Lower connections */}
          <div className="grid gap-3.5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                3. Quy tắc nghiêng 65 độ chuẩn vở ô ly Nga
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Trong vở tập viết tiếng Nga (Про́писи), các đường kẻ chéo tạo với dòng kẻ ngang một góc{" "}
                <strong>65° nghiêng sang phải</strong>. Mọi nét sổ thẳng (như trong{" "}
                <span className="font-mono">и, п, т, ш, р</span>) đều bám song song theo đường chéo 65° này để giữ chữ đều tay, thoáng và dễ nối liền mạch.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                4. Quy tắc Nối nét trên vs Nối nét dưới
              </h3>
              <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <li>
                  <strong>Nối nét trên:</strong> Dùng khi nối vào chữ có bụng tròn hoặc khởi đầu từ phía trên như{" "}
                  <span className="font-mono">о, а, э, ю, е, в</span>.
                </li>
                <li>
                  <strong>Nối nét dưới (bắt buộc):</strong> Khi nối vào{" "}
                  <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
                    л, м, я
                  </span>{" "}
                  (hoặc <span className="font-mono">г</span>), nét nối phải chạm xuống gần dòng dưới để làm nổi rõ nét móc tròn đầu bên trái, tránh bị mất nét chữ.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
