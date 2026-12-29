import { ChevronDown } from 'lucide-react';
import type { HistoryEntry } from '@/content/pro-history';

/** 버전별 변경 사항을 접었다 펴는 목록. openFirst 를 주면 맨 위 버전을 펼친 채로 보여 준다. */
export default function UpdateHistory({ entries, openFirst = false }: { entries: HistoryEntry[]; openFirst?: boolean }) {
  return (
    <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
      {entries.map(({ version, date, title, items }, i) => (
        <details key={version} open={openFirst && i === 0} className="group">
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
  );
}
