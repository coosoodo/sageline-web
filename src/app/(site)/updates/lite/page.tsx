import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import UpdateHistory from '@/components/UpdateHistory';
import UpdateTabs from '@/components/UpdateTabs';
import { pageMetadata } from '@/lib/metadata';
import { LITE_HISTORY } from '@/content/lite-history';

export const metadata: Metadata = pageMetadata({
  title: '부엉이 트레이더 라이트 업데이트',
  path: '/updates/lite',
  description:
    '고점 대비 하락 손절, 주문 현황, 체결 내역, KRX 애프터마켓 대응 등 부엉이 트레이더 라이트의 버전별 변경 사항입니다.',
});

export default function LiteUpdatesPage() {
  const latest = LITE_HISTORY[0];

  return (
    <div className="bg-white text-slate-600">
      <main className="container mx-auto max-w-5xl px-6 md:px-8 pt-32 pb-24">
        <UpdateTabs current="lite" />
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <p className="text-sm font-bold text-navy-600">부엉이 트레이더 라이트</p>
          <span className="rounded-full bg-navy-500/10 px-3 py-1 text-xs font-black text-navy-600">{latest.version}</span>
          <span className="text-xs text-slate-500">{latest.date}</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 break-keep">라이트 업데이트</h1>
        <p className="mt-5 text-sm text-slate-500 break-keep">
          주요 버전의 변경 사항을 최신순으로 모았습니다. 버전을 누르면 내용이 펼쳐집니다.
        </p>
        <Link href="/manual-lite/1" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-navy-600 hover:text-navy-700">
          사용자 설명서 보기
          <ChevronRight size={16} aria-hidden />
        </Link>

        <UpdateHistory entries={LITE_HISTORY} openFirst />
      </main>
    </div>
  );
}
