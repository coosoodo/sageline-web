import type { Metadata } from 'next';
import Image from 'next/image';
import { Check, ChevronDown, TriangleAlert } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PRO_CHANGES, PRO_FEATURES, PRO_NOTICES, PRO_UPDATE } from '@/content/pro-update';
import { PRO_HISTORY } from '@/content/pro-history';

export const metadata: Metadata = pageMetadata({
  title: '부엉이 트레이더 프로 업데이트',
  path: '/updates',
  description:
    '간단히 만들기, 전략 요약, 전체 정지, 일일 손실 한도, 실현손익 컬럼 등 부엉이 트레이더 프로의 새 기능을 화면과 함께 소개합니다.',
});

export default function UpdatesPage() {
  return (
    <div className="bg-white text-slate-600">
      <main className="container mx-auto max-w-5xl px-6 md:px-8 pt-32 pb-24">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <p className="text-sm font-bold text-teal-700">부엉이 트레이더 프로</p>
          <span className="rounded-full bg-teal-500/10 px-3 py-1 text-xs font-black text-teal-700">
            {PRO_UPDATE.version ?? '출시 예정'}
          </span>
          {PRO_UPDATE.date && <span className="text-xs text-slate-500">{PRO_UPDATE.date}</span>}
        </div>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 break-keep">
          처음 쓰는 분도 전략을 만들 수 있게 바꿨습니다
        </h1>
        <p className="mt-5 text-sm text-slate-500 break-keep">
          화면은 예시 데이터로 만든 것이며, 종목 · 금액 · 비율은 추천이 아닙니다. 이미지를 누르면 크게 볼 수 있습니다.
        </p>
        <a href="#history" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-teal-700 hover:text-teal-800">
          지난 업데이트 보기
          <ChevronDown size={16} aria-hidden />
        </a>

        <div className="mt-16 space-y-20">
          {PRO_FEATURES.map(({ title, desc, points, image, narrow }) => (
            <section key={title} className={narrow ? 'grid items-center gap-8 md:grid-cols-2 md:gap-12' : ''}>
              <div>
                <h2 className="text-2xl font-black text-slate-900">{title}</h2>
                <p className="mt-3 leading-relaxed break-keep">{desc}</p>
                <ul className="mt-5 space-y-2 text-sm leading-relaxed">
                  {points.map((point) => (
                    <li key={point} className="flex gap-2 break-keep">
                      <Check size={16} className="mt-1 shrink-0 text-teal-600" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={image.src}
                target="_blank"
                rel="noopener"
                aria-label={`${title} 화면 크게 보기`}
                className={`block overflow-hidden rounded-xl border border-slate-200 shadow-sm transition-shadow hover:shadow-md ${narrow ? '' : 'mt-8'}`}
              >
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  sizes={narrow ? '(min-width: 768px) 480px, 100vw' : '(min-width: 1024px) 960px, 100vw'}
                  className="h-auto w-full"
                />
              </a>
            </section>
          ))}
        </div>

        <div className="mt-24 space-y-12 border-t border-slate-100 pt-16">
          {PRO_CHANGES.map(({ title, items }) => (
            <section key={title}>
              <h2 className="text-xl font-black text-slate-900">{title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
                {items.map((item) => (
                  <li key={item} className="break-keep">{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-12 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
          <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden />
          <div className="space-y-3">
            {PRO_NOTICES.map((notice) => (
              <p key={notice} className="break-keep">{notice}</p>
            ))}
          </div>
        </div>

        <section id="history" className="mt-24 scroll-mt-20 border-t border-slate-100 pt-16">
          <h2 className="text-2xl font-black text-slate-900">지난 업데이트</h2>
          <p className="mt-3 text-sm text-slate-500 break-keep">주요 버전의 변경 사항입니다. 버전을 누르면 내용이 펼쳐집니다.</p>
          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {PRO_HISTORY.map(({ version, date, title, items }) => (
              <details key={version} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <div className="flex flex-1 flex-col gap-1 md:flex-row md:items-center md:gap-6">
                    <div className="flex items-center gap-3 md:w-52 md:shrink-0">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">{version}</span>
                      <span className="text-xs text-slate-500">{date}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 break-keep">{title}</h3>
                  </div>
                  <ChevronDown size={18} className="shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <ul className="space-y-4 pb-6 text-sm leading-relaxed md:pl-58">
                  {items.map((item) => (
                    <li key={item.title} className="break-keep">
                      <p className="font-bold text-slate-800">{item.title}</p>
                      <p className="mt-1">{item.desc}</p>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
