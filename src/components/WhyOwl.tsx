import { AlertTriangle, ArrowDown, ArrowRight, Bot, Check, OctagonX } from 'lucide-react';
import Reveal from '@/components/Reveal';
import WaitThenBuy from '@/components/WaitThenBuy';

// 왼쪽은 조건식, 오른쪽은 프로그램이 '전략 요약'에 실제로 보여 주는 문장이다.
const TRANSLATIONS = [
  { label: '살 때', code: '거래량 급증 ▶ 편입', text: "조건검색식 '거래량 급증'에 들어오면 30만원어치 시장가 주문으로 삽니다." },
  { label: '오르면', code: '현재가 >= 평균매수가 * 1.04', text: '평균 매수가보다 4% 이상 오르면 보유 수량을 전부 시장가 주문으로 팝니다.' },
  { label: '내리면', code: '현재가 <= 평균매수가 * 0.975', text: '평균 매수가보다 2.5% 이상 내리면 보유 수량을 전부 시장가 주문으로 팝니다.' },
];

const PROMISES = [
  { title: '모든 기능 무료', desc: '결제도 구독도 없습니다' },
  { title: '내 PC에서 실행', desc: '키움 KEY도 내 PC에 보관합니다' },
  { title: '08시부터 20시까지', desc: '프리마켓부터 애프터마켓까지 매매합니다' },
];

const CARD = 'h-full rounded-3xl border border-slate-200 bg-white p-7 md:p-8';

/** 첫 화면에서 부엉이 트레이더 프로만의 특징을 보여 주는 구역 */
export default function WhyOwl() {
  return (
    <section id="why" className="scroll-mt-20 border-t border-slate-100 bg-slate-50/70">
      <div className="container mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
        <Reveal className="mb-10 text-center md:mb-14">
          <p className="mb-5 text-sm font-bold text-teal-700">부엉이 트레이더 프로가 다른 점</p>
          <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-900 break-keep md:text-6xl">
            내 전략을 <span className="text-teal-600">우리말로</span> 알려 줍니다
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 break-keep md:text-lg">
            무슨 뜻인지 모르는 수식에 돈을 맡기지 마세요. <br className="hidden md:block" />
            언제 사고 언제 파는지, 켜기 전에 문장으로 읽고 확인합니다.
          </p>
        </Reveal>

        <Reveal className="rounded-3xl bg-slate-900 p-6 md:p-10">
          <div className="mb-4 hidden grid-cols-[1fr_2rem_2.3fr] gap-5 text-sm font-bold text-slate-400 md:grid">
            <span>컴퓨터가 읽는 조건</span>
            <span />
            <span className="text-teal-300">부엉이가 풀어 주는 말</span>
          </div>
          <ul className="space-y-6 md:space-y-4">
            {TRANSLATIONS.map(({ label, code, text }) => (
              <li key={label} className="grid items-center gap-2 md:grid-cols-[1fr_2rem_2.3fr] md:gap-5">
                <code className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-400 md:py-5">{code}</code>
                <ArrowRight size={22} className="hidden justify-self-center text-teal-400 md:block" aria-hidden />
                <ArrowDown size={20} className="justify-self-center text-teal-400 md:hidden" aria-hidden />
                <p className="rounded-xl bg-white px-5 py-4 text-base font-bold leading-relaxed text-slate-900 break-keep md:text-lg">
                  <span className="mr-2.5 rounded-md bg-teal-100 px-2 py-1 text-sm text-teal-800">{label}</span>
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <WaitThenBuy />

        <div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-3">
          <Reveal className={CARD}>
            <h3 className="text-xl font-black text-slate-900 break-keep">깜빡한 손절을 짚어 줍니다</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600 break-keep">
              저장하기 전에 빠진 설정을 찾아 알려 줍니다. 켜고 나서야 알게 되는 실수를 줄입니다.
            </p>
            <p className="mt-6 flex gap-2.5 rounded-xl bg-amber-50 p-4 text-sm font-medium leading-relaxed text-amber-900 break-keep">
              <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden />
              가격이 내려갈 때 파는 조건(손절)이 없습니다. 오르지 않으면 계속 보유합니다.
            </p>
          </Reveal>

          <Reveal delay={100} className={CARD}>
            <h3 className="text-xl font-black text-slate-900 break-keep">사기 직전, AI에게 한 번 더 묻습니다</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600 break-keep">
              ChatGPT나 Gemini가 보류하면 사지 않습니다. 왜 그렇게 답했는지도 기록으로 남습니다.
            </p>
            <div className="mt-6 rounded-xl bg-navy-500/5 p-4 text-sm leading-relaxed text-slate-700">
              <p className="flex items-center gap-2.5 font-bold text-slate-900">
                <Bot size={18} className="shrink-0 text-navy-600" aria-hidden />
                예시종목 C · 보류
              </p>
              <p className="mt-1.5 pl-7">신뢰도 55 (기준 70) → 주문 안 함</p>
            </div>
          </Reveal>

          <Reveal delay={200} className={CARD}>
            <h3 className="text-xl font-black text-slate-900 break-keep">잃는 날, 더 사지 않게 막습니다</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600 break-keep">
              하루 손실 한도를 정해 두면 새 자동 매수를 멈춥니다. 급할 때는 버튼 하나로 모든 전략을 끕니다.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl bg-red-50 p-4 text-sm font-bold text-red-800">
              <span className="break-keep">손실 한도 도달 · 오늘 자동 매수 멈춤</span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-red-700 bg-white px-2.5 py-1 text-red-700">
                <OctagonX size={15} aria-hidden />
                전체 정지
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6 md:mt-8">
          <ul className="grid gap-5 rounded-3xl border border-teal-500/20 bg-teal-500/5 p-7 md:grid-cols-3 md:p-8">
            {PROMISES.map(({ title, desc }) => (
              <li key={title} className="flex gap-3">
                <Check size={22} className="mt-0.5 shrink-0 text-teal-600" aria-hidden />
                <div>
                  <p className="text-lg font-black text-slate-900">{title}</p>
                  <p className="mt-1 text-sm text-slate-600">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-slate-500 break-keep">
          종목 · 금액 · 비율은 예시이며 추천이 아닙니다. AI 의견과 손실 한도는 직접 켜야 동작하고, AI 이용료는 본인 계정에서 나갑니다.
          프로그램 오류로 손실이 생길 수 있으니 <span className="font-bold text-slate-700">최소 일주일은 모의투자로 먼저 확인하세요.</span>
        </p>
      </div>
    </section>
  );
}
