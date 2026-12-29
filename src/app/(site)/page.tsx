// src/app/page.tsx (서버 컴포넌트)
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

import Reveal from '@/components/Reveal';
import HeroScreen from '@/components/HeroScreen';
import WhyOwl from '@/components/WhyOwl';
import BuyerChecklist from '@/components/BuyerChecklist';
import fs from 'fs';
import path from 'path';
import { NAVER_CAFE_URL } from '@/lib/nav';
import { parseManual } from '@/lib/manual-utils';
import { SITE_URL } from '@/lib/metadata';
import { PRO_HIGHLIGHTS, PRO_UPDATE } from '@/content/pro-update';
import { LITE_HISTORY } from '@/content/lite-history';
import {
  ChevronRight,
  CandlestickChart,
  ShieldCheck,
  BellRing,
  Workflow,
  LineChart,
  Zap,
  Check,
  Minus,
  Sparkles,
  Webhook,
  Plug,
  CodeXml,
  Database,
  Clock,
  MessagesSquare,
  Wrench,
} from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'SAGE LINE | 현명한 선택, 명확한 길',
  absolute: true,
  path: '/',
  description:
    '키움증권 REST API 기반 주식 자동매매 프로그램 부엉이 트레이더 — 내 전략이 언제 사고 언제 파는지 우리말로 알려 주고, 빠진 손절을 짚어 줍니다. 모든 기능을 무료로 쓸 수 있습니다.',
});

const START_STEPS = [
  {
    title: '몇 가지만 고릅니다',
    desc: '조건검색식과 금액, 익절 · 손절 비율을 정하면 매수와 매도가 갖춰진 전략 초안이 만들어집니다.',
    image: { src: '/images/home/step-create.webp', width: 878, height: 585 },
    alt: '간단히 만들기 창. 조건검색식과 종목당 금액, 동시에 매매할 종목 수를 고른다.',
  },
  {
    title: '문장으로 확인합니다',
    desc: '언제 사고 언제 파는지 우리말로 풀어 보여 줍니다. 빠진 손절 같은 실수도 저장하기 전에 알려 줍니다.',
    image: { src: '/images/home/step-check.webp', width: 878, height: 585 },
    alt: '익절과 손절 비율 아래에 이렇게 매매합니다라는 설명이 문장으로 나온다.',
  },
  {
    title: '켜 두고 지켜봅니다',
    desc: '모의투자로 먼저 확인하세요. 종목별 손익은 목록에서 보고, 필요하면 전체 정지로 한 번에 멈춥니다.',
    image: { src: '/images/home/step-run.webp', width: 1277, height: 850 },
    alt: '진행 중 매매작업 목록. 종목마다 보유수량과 손익률, 실현손익이 나온다.',
  },
];

const FULL_FEATURES = [
  '간단히 만들기 — 몇 가지만 정하면 전략 초안 완성',
  '조건검색식 · 단일종목 · 외부 신호 자동매매',
  '보조지표 조건식 — 이동평균 · 볼린저 · 일목 · ATR',
  'AI 매수의견 판정 — 매수 직전 ChatGPT · Gemini 확인',
  '전체 정지 · 일일 손실 한도로 새 매수 차단',
  '매매 통계 · 수익률 조회 · 데이터 백업과 PC 이동',
];

const LITE_FEATURES = [
  '손절 · 익절 · 트레일링 스탑 · 분할 매수/매도',
  '매매 설정별 당일청산 — 단타와 스윙을 한 계좌에서',
  '프리마켓 · KRX 애프터마켓(~20:00)까지 매매 · 청산',
  'HTS 매수 종목 감시 · 전략 자동 편입 · 수량 합치기',
  '체결 내역 — 초 단위 체결 시각과 조건검색 신호 대조',
  '계좌별 하드리밋 · 이상 시세 가드 · 권리이벤트 자동 중지',
];

const COMPARISON: { label: string; full: string | boolean; lite: string | boolean }[] = [
  { label: '조건검색식 자동매매', full: true, lite: true },
  { label: '손절 · 익절 · 트레일링 스탑', full: true, lite: true },
  { label: 'AI 매수의견 판정', full: true, lite: false },
  { label: '외부 프로그램 신호 연동 (REST API)', full: true, lite: false },
  { label: '사용자 정의 전략 · 수식 편집기', full: true, lite: false },
  { label: '차트 · 기술적 지표', full: true, lite: false },
  { label: 'KRX 애프터마켓 (16:00~20:00)', full: true, lite: true },
  { label: 'HTS 매수 종목 자동 편입', full: false, lite: true },
  { label: '실시간 감시 종목', full: '190종목', lite: '190종목' },
  { label: '알림', full: 'Discord + Telegram', lite: 'Telegram' },
  { label: '권장 사용자', full: '파워 트레이더', lite: '입문 · 실전 겸용' },
];

type UpdateGroup = {
  product: string;
  version: string;
  date: string;
  href: string;
  linkText: string;
  badgeClass: string;
  dotClass: string;
  linkClass: string;
  items: { title: string; desc: string }[];
};

const UPDATES: UpdateGroup[] = [
  {
    product: '부엉이 트레이더 프로',
    version: PRO_UPDATE.version ?? '출시 예정',
    date: PRO_UPDATE.date ?? '',
    href: '/updates',
    linkText: '화면과 함께 자세히 보기',
    badgeClass: 'bg-teal-500/10 text-teal-700',
    dotClass: 'bg-teal-500',
    linkClass: 'text-teal-700 hover:text-teal-800',
    items: PRO_HIGHLIGHTS,
  },
  {
    product: '부엉이 트레이더 라이트',
    version: LITE_HISTORY[0].version,
    date: LITE_HISTORY[0].date,
    href: '/updates/lite',
    linkText: '지난 업데이트까지 보기',
    badgeClass: 'bg-navy-500/10 text-navy-600',
    dotClass: 'bg-navy-500',
    linkClass: 'text-navy-600 hover:text-navy-700',
    items: [
      {
        title: '고점 대비 하락 손절 · 시간제한 청산',
        desc: '올랐다가 밀리는 종목과 시간이 지나도 오르지 않는 종목을 정한 기준에 따라 정리합니다.',
      },
      {
        title: '데이터 백업 · 복원',
        desc: '계좌와 전략, 매매 기록을 암호화한 파일 하나로 다른 PC에 옮깁니다.',
      },
      {
        title: '주문 현황(미체결)',
        desc: '걸려 있는 주문을 한곳에서 보고 취소하거나 가격을 정정합니다.',
      },
    ],
  },
];

type SupportTarget = {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  desc: string;
};

const SUPPORT_TARGETS: SupportTarget[] = [
  {
    icon: Plug,
    title: '증권사 API 자동화',
    desc: '직접 세운 매매 원칙을 증권사 API 연동 프로그램으로 자동화하려는 분',
  },
  {
    icon: CodeXml,
    title: '수식 → 실거래 코드',
    desc: '백테스팅으로 검증한 매매 수식을 실거래 코드로 이식하는 데 어려움이 있는 분',
  },
  {
    icon: Database,
    title: '데이터 · 주문 설계',
    desc: '조건 검색, 호가 · 체결 데이터 수집, 자동 주문 실행 로직 설계에 조언이 필요한 분',
  },
  {
    icon: Clock,
    title: '시간과 진입장벽',
    desc: '시간이 부족하거나 프로그래밍 진입장벽으로 전략을 직접 코딩하기 어려운 분',
  },
];

const QNA_TOPICS = [
  '구상 중인 로직의 구조 설계',
  '증권사 API 연동 방식',
  '데이터 처리 흐름과 저장 구조',
  '조건 검색 · 신호 판별 설계',
  '자동 주문 실행과 예외 처리',
];

const BUILD_STEPS = [
  { step: '01', title: '요구사항 협의', desc: '매매 원칙과 필요한 기능, 사용 환경을 먼저 정리합니다.' },
  { step: '02', title: '구조 설계', desc: '데이터 수집부터 주문 실행까지의 흐름과 예외 처리를 설계합니다.' },
  { step: '03', title: '개발 · 검증', desc: '전략을 코드로 옮기고 모의투자 · 소액 실거래로 동작을 확인합니다.' },
  { step: '04', title: '인수인계', desc: '실행 방법과 설정 값을 정리해 전달하고 사용 중 문의에 대응합니다.' },
];

const SESSION_TIMELINE = [
  { time: '08:00', label: '프리마켓', venue: 'NXT' },
  { time: '09:00', label: '정규장', venue: 'SOR' },
  { time: '15:40', label: '애프터 1부', venue: 'NXT' },
  { time: '16:00', label: '애프터 2부', venue: 'SOR' },
];

/** Technology 카드가 어느 제품에 해당하는지 표시하는 배지 */
function ScopeBadge({ scope }: { scope: 'both' | 'pro' }) {
  return scope === 'both' ? (
    <span className="absolute top-6 right-6 md:top-8 md:right-8 rounded-full bg-gradient-to-r from-teal-500/10 to-navy-500/10 px-2.5 py-1 text-[10px] font-bold tracking-wide text-navy-600">
      프로 · 라이트
    </span>
  ) : (
    <span className="absolute top-6 right-6 md:top-8 md:right-8 rounded-full bg-teal-500/10 px-2.5 py-1 text-[10px] font-bold tracking-wide text-teal-700">
      프로
    </span>
  );
}

function ComparisonCell({ value }: { value: string | boolean }) {
  if (value === true) return <Check size={16} className="mx-auto text-teal-500" />;
  if (value === false) return <Minus size={16} className="mx-auto text-slate-300" />;
  return <span className="text-xs font-medium text-slate-600">{value}</span>;
}

/** 설명서 frontmatter 의 버전을 읽는다. 릴리즈 때 설명서만 올리면 구조화 데이터도 따라온다. */
function manualVersion(file: string) {
  const raw = fs.readFileSync(path.join(process.cwd(), 'src/content', file), 'utf8');
  return parseManual(raw).meta.version;
}

/** 검색엔진용 구조화 데이터 (schema.org): 회사와 두 프로그램 */
function buildJsonLd() {
  const orgId = `${SITE_URL}/#organization`;
  const app = (name: string, anchor: string, version: string, operatingSystem: string, description: string) => ({
    '@type': 'SoftwareApplication',
    name,
    url: `${SITE_URL}/#${anchor}`,
    applicationCategory: 'FinanceApplication',
    operatingSystem,
    softwareVersion: version,
    description,
    downloadUrl: NAVER_CAFE_URL,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
    publisher: { '@id': orgId },
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: '세이지라인',
        alternateName: 'SAGE LINE',
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        email: 'sageline2024@gmail.com',
        sameAs: [NAVER_CAFE_URL],
      },
      app(
        '부엉이 트레이더 프로',
        'owl-trader',
        manualVersion('manual.md'),
        'Windows 10, Windows 11 (64비트)',
        '키움증권 REST API 기반 국내 주식 자동매매 프로그램. 조건검색식 · 사용자 정의 전략 자동매매, AI 매수의견 판정, 외부 매매신호 연동.',
      ),
      app(
        '부엉이 트레이더 라이트',
        'owl-trader-lite',
        manualVersion('manual-lite.md'),
        'Windows 10 이상 (64비트)',
        '키움증권 조건검색식 기반 자동매매와 손절 · 익절 · 트레일링 스탑 등 매도 전략에 집중한 경량 자동매매 프로그램.',
      ),
    ],
  };
}

export default function HomePage() {
  const jsonLd = buildJsonLd();
  return (
    <div className="flex flex-col text-slate-600 selection:bg-teal-500/30">

      <script
        type="application/ld+json"
        // JSON 안의 '<' 를 이스케이프해 스크립트 태그가 닫히지 않게 한다
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <main className="flex-grow">
        {/* 1. Hero 섹션 */}
        <section className="relative flex flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28">
          <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-teal-600/10 blur-[140px]" />
          <div className="absolute bottom-0 right-0 -z-10 h-[400px] w-[500px] rounded-full bg-navy-500/5 blur-[120px]" />

          <div className="container mx-auto max-w-6xl text-center">
            <Link
              href="/updates"
              className="group mb-8 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/5 py-1.5 pl-1.5 pr-4 text-xs font-bold text-teal-700 transition-colors hover:border-teal-500/40 md:mb-10"
            >
              <span className="rounded-full bg-teal-700 px-3 py-1 text-white">{PRO_UPDATE.version ?? 'NEW'}</span>
              새로워진 부엉이 트레이더 프로
              <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>

            <h1 className="text-5xl md:text-8xl font-black tracking-[-0.04em] text-slate-900 leading-[1.05]">
              현명한 선택,<br />
              <span className="bg-gradient-to-r from-navy-600 via-navy-500 to-teal-500 bg-clip-text text-transparent">
                명확한 길.
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-slate-600 break-keep md:mt-10 md:text-2xl">
              언제 사고 언제 파는지 우리말로 알려 주는 키움증권 자동매매,{' '}<br className="hidden md:block" />
              <span className="font-semibold text-teal-700">부엉이 트레이더 프로</span>를 무료로 사용하세요.
            </p>

            <div className="mt-9 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a
                href={NAVER_CAFE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-8 py-4 text-base font-bold text-white hover:bg-slate-800 transition-all duration-300 shadow-xl shadow-slate-900/10"
              >
                무료 다운로드
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden />
              </a>
              <Link
                href="/#why"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-4 text-base font-bold text-slate-600 hover:border-teal-500/40 hover:text-teal-600 transition-all duration-300"
              >
                무엇이 다른지 보기
              </Link>
            </div>
            <p className="mt-5 text-sm text-slate-500">Windows 10 · 11 (64비트) · 키움증권 계좌 필요 · 네이버 카페에서 배포</p>

            {/* 첫 화면에 걸리므로 등장 효과 없이 바로 보인다 */}
            <div className="mt-12 md:mt-16">
              <HeroScreen />
            </div>
          </div>
        </section>

        <WhyOwl />

        {/* 시작하는 순서 */}
        <section id="start" className="container mx-auto max-w-7xl px-6 md:px-8 py-16 md:py-24 border-t border-slate-100 scroll-mt-20">
          <Reveal className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              처음이어도, <span className="text-teal-600">세 단계면 됩니다</span>
            </h2>
            <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto break-keep">
              코딩도 수식도 없이 첫 전략을 만들 수 있습니다. 익숙해지면 조건을 하나씩 더해 나가세요.
            </p>
          </Reveal>
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {START_STEPS.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 100}>
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#f7f9fb] shadow-sm">
                    <Image
                      src={step.image.src}
                      width={step.image.width}
                      height={step.image.height}
                      alt={step.alt}
                      sizes="(min-width: 1280px) 390px, (min-width: 768px) 33vw, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                  <h3 className="mt-6 flex items-center gap-3 text-xl font-black text-slate-900">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm text-white">{i + 1}</span>
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 break-keep">{step.desc}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-center text-sm text-slate-500 break-keep">
            부엉이 트레이더 프로의 화면입니다. 종목 · 금액 · 비율은 예시이며 추천이 아닙니다.
          </p>
        </section>

        <BuyerChecklist />

        {/* 2. Products 섹션 */}
        <section id="products" className="container mx-auto max-w-7xl px-6 md:px-8 py-16 md:py-24 border-t border-slate-100 scroll-mt-20">
          <Reveal className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center space-x-2 rounded-full border border-teal-500/20 bg-teal-500/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-teal-700 mb-8">
              <span>Our Products</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              나에게 맞는 <span className="text-teal-600">부엉이 고르기</span>
            </h2>
            <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-light">
              전략을 직접 설계하려면 프로, <br className="hidden md:block" />
              조건검색식으로 가볍게 시작하려면 라이트를 선택하세요.
            </p>
          </Reveal>

          {/* 무료 다운로드 하이라이트 */}
          <Reveal className="mb-10 md:mb-16">
            <div className="relative overflow-hidden rounded-3xl border border-teal-500/20 bg-gradient-to-br from-teal-500/[0.08] via-white to-navy-500/[0.06] px-7 py-8 md:px-12 md:py-10">
              <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
                <div className="flex-grow">
                  <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-teal-700 mb-5">
                    100% Free
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-3">
                    네이버 카페에서 <span className="text-teal-600">무료로 다운로드</span>
                  </h3>
                  <p className="text-base text-slate-500 font-light leading-relaxed">
                    별도의 결제나 구독 없이, <span className="font-semibold text-slate-700">모든 기능을 무료로</span> 사용할 수 있습니다.
                    지금 바로 내려받아 자동매매를 시작하세요.
                  </p>
                </div>
                <a
                  href={NAVER_CAFE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#02803A] px-8 py-4 text-sm font-bold tracking-wide text-white hover:bg-[#026B31] transition-all duration-300 shadow-lg shadow-[#02803A]/20"
                >
                  네이버 카페에서 무료 다운로드
                  <ChevronRight size={16} />
                </a>
              </div>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-20">
            {/* 부엉이 트레이더 프로 */}
            <Reveal id="owl-trader" className="group relative h-full scroll-mt-24 rounded-3xl border border-slate-100 bg-slate-50/50 p-7 md:p-10 hover:border-teal-500/30 hover:shadow-lg hover:shadow-teal-500/5 transition-all duration-300">
              <div className="absolute top-8 right-8 hidden rounded-full sm:block bg-teal-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-teal-700">
                All-in-One
              </div>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-14 w-14 rounded-2xl bg-teal-500/10 flex items-center justify-center text-3xl">🦉</div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900">부엉이 트레이더 프로</h3>
                  <p className="text-xs text-teal-700 font-bold uppercase tracking-widest mt-1">Owl Trader Pro</p>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed font-light mb-8">
                처음에는 몇 가지만 골라 시작하고, 익숙해지면 분할 매수와 보조지표 조건까지 직접 설계합니다.
                매수 직전 AI에게 의견을 묻거나 외부 프로그램의 신호로 매매할 수 있고,
                KRX 애프터마켓이 끝나는 20:00까지 매매합니다.
              </p>
              <ul className="space-y-2.5 md:space-y-3 mb-8">
                {FULL_FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check size={15} className="mt-0.5 flex-shrink-0 text-teal-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/manual/1"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-teal-700 hover:text-teal-800 transition-colors group/link"
              >
                사용자 설명서 보기 <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </Reveal>

            {/* 부엉이 트레이더 라이트 */}
            <Reveal id="owl-trader-lite" delay={150} className="group relative h-full scroll-mt-24 rounded-3xl border border-slate-100 bg-slate-50/50 p-7 md:p-10 hover:border-navy-500/30 hover:shadow-lg hover:shadow-navy-500/5 transition-all duration-300">
              <div className="absolute top-8 right-8 hidden rounded-full sm:block bg-navy-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-navy-600">
                Light &amp; Fast
              </div>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-14 w-14 rounded-2xl bg-navy-500/10 flex items-center justify-center text-3xl">🪶</div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900">부엉이 트레이더 라이트</h3>
                  <p className="text-xs text-navy-600 font-bold uppercase tracking-widest mt-1">Owl Trader Lite</p>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed font-light mb-8">
                조건검색식 자동매매의 핵심만 담아 가볍고 빠르게 새로 설계한 버전입니다.
                복잡한 기능은 덜어내고, 계좌를 지키는 매매 전략에 집중했습니다.
                프리마켓부터 애프터마켓까지, HTS에서 직접 산 종목까지 같은 화면에서 관리합니다.
              </p>
              <ul className="space-y-2.5 md:space-y-3 mb-8">
                {LITE_FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check size={15} className="mt-0.5 flex-shrink-0 text-navy-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/manual-lite/1"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-navy-600 hover:text-navy-700 transition-colors group/link"
              >
                사용자 설명서 보기 <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </Reveal>
          </div>

          {/* 제품 비교 테이블 */}
          {/* 모바일: 행마다 프로 · 라이트를 나란히 보여 주는 카드 목록 */}
          <Reveal className="md:hidden rounded-3xl border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">기능 비교</span>
              <div className="flex gap-2 text-xs font-bold">
                <span className="w-16 text-center text-teal-700">프로</span>
                <span className="w-16 text-center text-navy-600">라이트</span>
              </div>
            </div>
            <ul>
              {COMPARISON.map((row) => (
                <li key={row.label} className="flex items-center justify-between gap-3 border-b border-slate-50 px-5 py-3.5 last:border-b-0">
                  <span className="text-sm font-medium text-slate-700">{row.label}</span>
                  <div className="flex flex-shrink-0 gap-2">
                    <span className="w-16 text-center"><ComparisonCell value={row.full} /></span>
                    <span className="w-16 text-center"><ComparisonCell value={row.lite} /></span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* 태블릿 이상: 표 */}
          <Reveal className="hidden md:block rounded-3xl border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70">
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">기능 비교</th>
                    <th className="px-6 py-5 text-center text-sm font-bold text-teal-700">프로</th>
                    <th className="px-6 py-5 text-center text-sm font-bold text-navy-600">라이트</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr key={row.label} className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-4 text-sm font-medium text-slate-700">{row.label}</td>
                      <td className="px-6 py-4 text-center"><ComparisonCell value={row.full} /></td>
                      <td className="px-6 py-4 text-center"><ComparisonCell value={row.lite} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>

        {/* 3. 최신 업데이트 섹션 */}
        <section id="updates" className="container mx-auto max-w-7xl px-6 md:px-8 py-16 md:py-24 border-t border-slate-100 scroll-mt-20">
          <Reveal className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center space-x-2 rounded-full border border-teal-500/20 bg-teal-500/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-teal-700 mb-8">
              <span>Latest Update</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              부엉이는 <span className="text-teal-600">계속 자랍니다</span>
            </h2>
            <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-light">
              사용자들이 장중에 겪은 일들을 그대로 반영합니다. <br className="hidden md:block" />
              최근 릴리즈에서 새로 더해진 기능입니다.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {UPDATES.map((group, gi) => (
              <Reveal
                key={group.product}
                delay={gi * 150}
                className="h-full rounded-3xl border border-slate-100 bg-white p-7 md:p-10"
              >
                <div className="mb-6 md:mb-8 flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-black text-slate-900">{group.product}</h3>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-black tracking-wide ${group.badgeClass}`}>
                    {group.version}
                  </span>
                  <span className="text-xs text-slate-500">{group.date}</span>
                </div>

                <ol className="relative space-y-5 md:space-y-6 border-l border-slate-100 pl-6">
                  {group.items.map((item) => (
                    <li key={item.title} className="relative">
                      <span className={`absolute -left-[1.9rem] top-1.5 h-2 w-2 rounded-full ${group.dotClass}`} />
                      <p className="text-sm font-bold text-slate-800 mb-1.5">{item.title}</p>
                      <p className="text-sm text-slate-500 leading-relaxed font-light">{item.desc}</p>
                    </li>
                  ))}
                </ol>

                <Link
                  href={group.href}
                  className={`mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors group/link ${group.linkClass}`}
                >
                  {group.linkText}
                  <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. Technology 섹션 */}
        <section id="technology" className="container mx-auto max-w-7xl px-6 md:px-8 py-16 md:py-24 border-t border-slate-100 scroll-mt-20">
          <Reveal className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center space-x-2 rounded-full border border-navy-500/20 bg-navy-500/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-navy-600 mb-8">
              <span>Core Technology</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              감정을 배제하고, <span className="text-navy-700">시스템이 매매합니다</span>
            </h2>
            <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-light">
              실시간 시장 데이터를 기반으로 감정을 배제하고 원칙대로 매매하는 시스템의 핵심 기술입니다.
            </p>
          </Reveal>

          {/* 벤토 그리드 */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* 전략 자동화 엔진 — 대형 카드 */}
            <Reveal className="relative md:col-span-2 md:row-span-2 rounded-3xl border border-slate-100 bg-white p-7 md:p-10 hover:border-teal-500/30 hover:shadow-xl hover:shadow-teal-500/5 transition-all duration-300">
              <ScopeBadge scope="both" />
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500/10 to-navy-500/10 text-teal-600">
                <Workflow size={22} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">신호부터 주문까지 자동으로</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-light mb-8 md:mb-10 max-w-lg">
                키움 조건검색식 신호를 실시간으로 받아 매수·매도 주문까지 사람의 개입 없이 실행합니다.
                코딩 없이 편집기만으로 전략을 완성합니다.
              </p>
              <div className="flex flex-wrap items-center gap-2" aria-hidden="true">
                {['조건검색 신호', '전략 필터', '자동 주문', '체결 알림'].map((step, i, arr) => (
                  <React.Fragment key={step}>
                    <span className="rounded-full border border-teal-500/20 bg-teal-500/5 px-4 py-2 text-xs font-bold text-teal-700">
                      {step}
                    </span>
                    {i < arr.length - 1 && <ChevronRight size={14} className="text-slate-300" />}
                  </React.Fragment>
                ))}
              </div>
              <div className="mt-8 md:mt-10 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-slate-50 px-5 py-4">
                  <p className="text-2xl font-black text-slate-900">08~20시</p>
                  <p className="mt-1 text-xs text-slate-500">프리 · 정규 · 애프터마켓</p>
                </div>
                <div className="rounded-2xl bg-slate-50 px-5 py-4">
                  <p className="text-2xl font-black text-slate-900">0줄</p>
                  <p className="mt-1 text-xs text-slate-500">필요한 코딩</p>
                </div>
                <div className="rounded-2xl bg-slate-50 px-5 py-4">
                  <p className="text-2xl font-black text-slate-900">실시간</p>
                  <p className="mt-1 text-xs text-slate-500">신호 → 주문</p>
                </div>
              </div>
            </Reveal>

            {/* 리스크 관리 */}
            <Reveal delay={100} className="relative rounded-3xl border border-slate-100 bg-white p-7 md:p-8 hover:border-teal-500/30 hover:shadow-xl hover:shadow-teal-500/5 transition-all duration-300">
              <ScopeBadge scope="both" />
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500/10 to-navy-500/10 text-teal-600">
                <ShieldCheck size={22} />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-3">리스크 관리</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-light mb-5">
                손절과 익절을 시스템이 대신 지켜봅니다. 프로는 하루 손실이 한도에 닿으면 새 자동 매수를 막고, 버튼 하나로 모든 전략을 멈춥니다.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['손절', '익절', '트레일링 스탑', '분할매매', '이익보존'].map((t) => (
                  <span key={t} className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600">{t}</span>
                ))}
              </div>
            </Reveal>

            {/* 차트 · 기술 지표 */}
            <Reveal delay={200} className="relative rounded-3xl border border-slate-100 bg-white p-7 md:p-8 hover:border-navy-500/30 hover:shadow-xl hover:shadow-navy-500/5 transition-all duration-300">
              <ScopeBadge scope="pro" />
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-500/10 to-blue-500/10 text-navy-600">
                <CandlestickChart size={22} />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-3">차트 · 기술 지표</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-light">
                분봉 · 일봉 · 업종 차트 데이터와 피벗 · 볼린저밴드 · 일목균형표를 조회하고, 이동평균 · ATR 같은 지표를 매매 조건으로 씁니다.
              </p>
            </Reveal>

            {/* AI 매수의견 판정 — 신규 */}
            <Reveal delay={100} className="relative md:col-span-2 rounded-3xl border border-slate-100 bg-white p-8 md:p-10 hover:border-teal-500/30 hover:shadow-xl hover:shadow-teal-500/5 transition-all duration-300">
              <ScopeBadge scope="pro" />
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500/10 to-navy-500/10 text-teal-600">
                <Sparkles size={22} />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-3">AI 매수의견 판정</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-light mb-6 max-w-xl">
                조건검색식은 숫자만 봅니다. 조건은 맞지만 이미 꼭대기까지 올라버린 종목도 똑같이 편입되죠.
                부엉이 트레이더 프로는 최초매수 직전에 한 번 더 묻습니다.
                <span className="font-semibold text-slate-700"> 판정만 기록하고 매수는 그대로 두는 Shadow 모드</span>로 먼저 관찰해 볼 수 있습니다.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['ChatGPT', 'Gemini', '프롬프트 프리셋 5종', 'Shadow 모드', 'AI 판정 이력', '하루 호출 한도'].map((t) => (
                  <span key={t} className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600">{t}</span>
                ))}
              </div>
            </Reveal>

            {/* 외부 신호 연동 — 신규 */}
            <Reveal delay={200} className="relative rounded-3xl border border-slate-100 bg-white p-7 md:p-8 hover:border-navy-500/30 hover:shadow-xl hover:shadow-navy-500/5 transition-all duration-300">
              <ScopeBadge scope="pro" />
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-500/10 to-blue-500/10 text-navy-600">
                <Webhook size={22} />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-3">외부 신호 연동</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-light">
                직접 만든 프로그램이나 다른 분석 도구가 REST API로 매수 · 매도 시점을 지시합니다.
                얼마나 어떻게 사고팔지는 기존 주문전략이 그대로 결정합니다.
              </p>
            </Reveal>

            {/* 거래 시간 — 프로 · 라이트 공통 */}
            <Reveal delay={100} className="relative rounded-3xl border border-slate-100 bg-white p-7 md:p-8 hover:border-navy-500/30 hover:shadow-xl hover:shadow-navy-500/5 transition-all duration-300">
              <ScopeBadge scope="both" />
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-500/10 to-teal-500/10 text-navy-600">
                <Clock size={22} />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-3">프리마켓부터 애프터마켓까지</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-light mb-5">
                KRX 애프터마켓이 끝나는 20:00까지 매매합니다. 시간대마다 맞는 거래소로 주문하고,
                KRX · NXT가 함께 열리면 더 좋은 호가로 체결합니다.
              </p>
              <ol className="grid grid-cols-4 gap-1.5" aria-label="시간대별 주문 거래소">
                {SESSION_TIMELINE.map((t) => (
                  <li key={t.time} className="rounded-lg bg-slate-50 px-1.5 py-2 text-center">
                    <p className="text-[11px] font-black text-slate-800">{t.time}</p>
                    <p className="mt-0.5 text-[10px] text-slate-500">{t.label}</p>
                    <p className={`mt-1 text-[10px] font-bold ${t.venue === 'SOR' ? 'text-teal-700' : 'text-navy-600'}`}>{t.venue}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* 실시간 알림 — 공통 */}
            <Reveal delay={200} className="relative md:col-span-2 rounded-3xl border border-slate-100 bg-white p-7 md:p-10 hover:border-teal-500/30 hover:shadow-xl hover:shadow-teal-500/5 transition-all duration-300">
              <ScopeBadge scope="both" />
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="lg:max-w-xs flex-shrink-0">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500/10 to-navy-500/10 text-teal-600">
                    <BellRing size={22} />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mb-3">실시간 알림</h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">
                    체결, 신호 포착, 전략 상태 변화를 즉시 전달합니다. 프로는 Discord와 Telegram,
                    라이트는 Telegram으로 받습니다.
                  </p>
                </div>
                <div className="flex-grow space-y-2 lg:pt-8" aria-hidden="true">
                  <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-xs">
                    <span className="rounded-md bg-[#5865F2]/10 px-2 py-1 font-black text-[#5865F2]">Discord</span>
                    <span className="font-bold text-slate-600">[체결] 매수 주문 체결 — 10주 · 09:32:05</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-xs">
                    <span className="rounded-md bg-[#229ED9]/10 px-2 py-1 font-black text-[#229ED9]">Telegram</span>
                    <span className="font-bold text-slate-600">[신호] 조건검색식 &lsquo;거래량 급증&rsquo; 신규 편입 감지</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-xs">
                    <span className="rounded-md bg-teal-500/10 px-2 py-1 font-black text-teal-600">전략</span>
                    <span className="font-bold text-slate-600">[익절] 정한 비율 도달 — 전량 매도 완료</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. Vision — 브랜드 이름의 뜻을 한 줄 띠로 */}
        <section id="vision" className="border-t border-slate-100 bg-slate-50/60 scroll-mt-20">
          <Reveal className="container mx-auto max-w-7xl px-6 md:px-8 py-10 md:py-14 grid md:grid-cols-2 gap-6 md:gap-12">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
                <LineChart size={18} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-teal-700 mb-1.5">Sage — 지혜</p>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  시세와 수급, 지표를 데이터로 읽어 <span className="font-semibold text-slate-800">소음이 아닌 신호</span>에 집중합니다.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-navy-500/10 text-navy-600">
                <Zap size={18} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-navy-600 mb-1.5">Line — 원칙</p>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  공포와 탐욕 대신 미리 정한 원칙이 <span className="font-semibold text-slate-800">진입부터 청산까지</span> 매매합니다.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 6. Development Support 섹션 */}
        <section id="support" className="container mx-auto max-w-7xl px-6 md:px-8 py-16 md:py-24 border-t border-slate-100 scroll-mt-20">
          <Reveal className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center space-x-2 rounded-full border border-teal-500/20 bg-teal-500/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-teal-700 mb-8">
              <span>Development Support</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              전략은 있는데, <span className="text-teal-600">코드가 없다면</span>
            </h2>
            <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-light">
              매매 원칙은 세웠지만 시스템 구현 단계에서 막히는 분들을 위해 <br className="hidden md:block" />
              기술 질의응답과 시스템 제작 대행을 지원합니다.
            </p>
          </Reveal>

          {/* 지원 대상 */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
            {SUPPORT_TARGETS.map((t, i) => (
              <Reveal
                key={t.title}
                delay={i * 100}
                className="h-full rounded-2xl md:rounded-3xl border border-slate-100 bg-white p-4 md:p-8 hover:border-teal-500/30 hover:shadow-xl hover:shadow-teal-500/5 transition-all duration-300"
              >
                <div className="mb-3 md:mb-5 flex h-9 w-9 md:h-12 md:w-12 items-center justify-center rounded-xl md:rounded-2xl bg-gradient-to-br from-teal-500/10 to-navy-500/10 text-teal-600">
                  <t.icon size={18} />
                </div>
                <h3 className="text-sm md:text-base font-black text-slate-900 mb-1.5 md:mb-3">{t.title}</h3>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-light">{t.desc}</p>
              </Reveal>
            ))}
          </div>

          {/* 두 가지 지원 방식 */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* 기술 질의응답 */}
            <Reveal className="h-full rounded-3xl border border-slate-100 bg-slate-50/50 p-7 md:p-10">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-600">
                  <MessagesSquare size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">기술 질의응답</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-700 mt-1">Q &amp; A</p>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed font-light mb-8">
                개발 중에 생긴 기술적 의문점을 함께 풀어드립니다.
                카페 댓글이나 쪽지로 남겨주시면 확인 후 답변드립니다.
              </p>
              <ul className="space-y-3">
                {QNA_TOPICS.map((topic) => (
                  <li key={topic} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check size={15} className="mt-0.5 flex-shrink-0 text-teal-500" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* 시스템 제작 대행 */}
            <Reveal delay={150} className="h-full rounded-3xl border border-slate-100 bg-slate-50/50 p-7 md:p-10">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-navy-500/10 text-navy-600">
                  <Wrench size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">시스템 제작 대행</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy-600 mt-1">Custom Build</p>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed font-light mb-8">
                직접 개발하기 어려운 환경이거나 단기간에 완성된 시스템이 필요하다면,
                요구사항 협의를 거쳐 제작을 대행해 드립니다.
              </p>
              <ol className="relative space-y-6 border-l border-slate-200 pl-6">
                {BUILD_STEPS.map((s) => (
                  <li key={s.step} className="relative">
                    <span className="absolute -left-[1.9rem] top-1.5 h-2 w-2 rounded-full bg-navy-500" />
                    <p className="text-sm font-bold text-slate-800 mb-1.5">
                      <span className="text-navy-500 mr-2">{s.step}</span>
                      {s.title}
                    </p>
                    <p className="text-sm text-slate-500 leading-relaxed font-light">{s.desc}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          {/* 문의 안내 */}
          <Reveal className="mt-8 rounded-3xl border border-teal-500/20 bg-gradient-to-br from-teal-500/[0.08] via-white to-navy-500/[0.06] px-8 py-10 md:px-12">
            <div className="flex flex-col md:flex-row md:items-center gap-8">
              <div className="flex-grow">
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-3">
                  편하게 <span className="text-teal-600">문의 남겨주세요</span>
                </h3>
                <p className="text-base text-slate-500 font-light leading-relaxed">
                  네이버 카페 댓글이나 쪽지로 문의하시면 확인 후 답변드립니다.
                  구상 중인 전략과 현재 막혀 있는 지점을 함께 적어주시면 더 정확하게 안내할 수 있습니다.
                </p>
              </div>
              <a
                href={NAVER_CAFE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#02803A] px-8 py-4 text-sm font-bold tracking-wide text-white hover:bg-[#026B31] transition-all duration-300 shadow-lg shadow-[#02803A]/20"
              >
                네이버 카페에서 문의하기
                <ChevronRight size={16} />
              </a>
            </div>
            <p className="mt-8 text-xs text-slate-500 font-light leading-relaxed">
              ※ 세이지라인은 구현에 관한 기술 지원만 제공합니다. 매매 전략의 수익성을 보장하거나 투자를 권유하지 않으며,
              매매 판단과 그 결과에 대한 책임은 이용자 본인에게 있습니다.
            </p>
          </Reveal>
        </section>

        {/* 7. CTA 섹션 */}
        <section className="border-t border-slate-100">
          <div className="container mx-auto max-w-5xl px-6 md:px-8 py-16 md:py-28 text-center">
            <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 px-6 py-14 md:px-8 md:py-20">
              <div className="absolute top-0 left-1/2 -z-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-teal-500/20 blur-[100px]" />
              <div className="relative z-10">
                <div className="text-5xl mb-8">🦉</div>
                <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-6">
                  부엉이는 밤에도 <span className="text-teal-300">시장을 지켜봅니다</span>
                </h2>
                <p className="text-base md:text-lg text-slate-400 max-w-xl mx-auto font-light mb-12">
                  네이버 카페에서 <span className="font-semibold text-teal-300">무료로 다운로드</span>하고 <span className="font-semibold text-teal-300">모든 기능을 무료로</span> 사용하세요. <br className="hidden md:block" />
                  커뮤니티에서 최신 소식과 전략을 사용자들과 나눠보세요.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={NAVER_CAFE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#02803A] px-8 py-4 text-sm font-bold tracking-wide text-white hover:bg-[#026B31] transition-all duration-300"
                  >
                    네이버 카페 바로가기
                  </a>
                  <Link
                    href="/manual"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white hover:bg-white/10 transition-all duration-300"
                  >
                    사용자 설명서
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
