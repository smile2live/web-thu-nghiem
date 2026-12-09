import Link from "next/link";
import type { Metadata } from "next";
import { RUSSIAN_ALPHABET } from "@/data/alphabet";

export const metadata: Metadata = {
  title: "Kiểm tra 33 chữ cái Про́писи | PoraRu",
  description:
    "Trang kiểm tra trực quan toàn bộ 33 tệp SVG hướng dẫn viết tay chuẩn Про́писи.",
};

export default function PreviewPropisiPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                Kiểm tra trực quan 33 chữ cái Про́писи
              </h1>
              <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {RUSSIAN_ALPHABET.length} / 33 SVG
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-red-500">●</span> Điểm đặt bút •{" "}
              <span className="font-semibold text-red-500">1→2→</span> Mũi tên chỉ hướng •{" "}
              Lưới 3 cột đối chiếu toàn bộ{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-[11px] dark:bg-slate-800">
                /images/propisi/01.svg – 33.svg
              </code>
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            ← Quay lại PoraRu
          </Link>
        </header>

        <section
          aria-label="Lưới kiểm tra 33 chữ cái Propisi"
          className="grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {RUSSIAN_ALPHABET.map((letter) => {
            const fileNum = String(letter.id).padStart(2, "0");
            const src = `/images/propisi/${fileNum}.svg`;

            return (
              <article
                key={letter.id}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-1.5 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-slate-900 px-1.5 py-0.5 text-[11px] font-bold text-white dark:bg-indigo-600">
                      {letter.upper} {letter.lower}
                    </span>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      ({letter.ruName})
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-slate-400">
                    {fileNum}.svg
                  </span>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] dark:border-slate-700">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`Propisi ${letter.upper} ${letter.lower}`}
                    className="block h-auto w-full"
                  />
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
