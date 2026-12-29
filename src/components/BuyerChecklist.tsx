import { Check, Info } from 'lucide-react';
import Reveal from '@/components/Reveal';

// 다른 제품의 가격이나 단점은 적지 않는다. 이름을 바꿔도 어느 제품인지 짐작되면 비교 광고가 되고,
// 남의 제품 사양은 수시로 바뀌어 틀린 말이 되기 쉽다. 독자가 직접 물어볼 질문과 우리 답만 둔다.
const QUESTIONS = [
  {
    topic: '비용',
    question: '매달 얼마가 나가나요?',
    why: '구독료는 수익이 없는 달에도 나갑니다. 계좌를 늘릴 때 돈을 더 내는지도 확인하세요.',
    answer: '라이트와 프로 모두 무료',
    detail: '구독료가 없고, 계좌를 늘려도 이용료가 없습니다.',
  },
  {
    topic: '실행 환경',
    question: 'HTS를 계속 켜 두어야 하나요?',
    why: '함께 켜 둘 프로그램이 많을수록 챙길 것도 늘어납니다.',
    answer: 'HTS 없이 실행',
    detail: '키움증권 REST API로 직접 주문합니다. HTS는 조건검색식을 만들 때만 씁니다.',
  },
  {
    topic: '전략 수',
    question: '여러 전략을 함께 돌릴 수 있나요?',
    why: '전략마다 살 종목과 금액을 나누려면 따로 켜고 끌 수 있어야 합니다.',
    answer: '여러 계좌, 여러 전략',
    detail: '계좌와 전략을 나눠 동시에 운용합니다.',
  },
  {
    topic: '파는 규칙',
    question: '파는 규칙을 어디까지 정할 수 있나요?',
    why: '손절과 익절만으로 부족할 때가 있습니다.',
    answer: '손절 · 익절 · 분할매도 · 트레일링 스탑',
    detail: '나눠 사고 나눠 파는 규칙까지 미리 정합니다.',
  },
  {
    topic: '난이도',
    question: '처음인 사람도 설정할 수 있나요?',
    why: '기능이 많아도 뜻을 모르면 쓰기 어렵습니다.',
    answer: '처음 쓰는 분을 위한 안내',
    detail: '라이트는 첫 실행 마법사, 프로는 간단히 만들기로 시작합니다.',
  },
  {
    topic: '연습',
    question: '돈을 넣기 전에 시험해 볼 수 있나요?',
    why: '내 규칙이 생각대로 움직이는지 먼저 봐야 합니다.',
    answer: '모의투자 계좌 지원',
    detail: '모의투자로 확인한 뒤 실전투자로 옮깁니다.',
  },
];

const LIMITS = [
  { title: '키움증권 계좌만 됩니다', desc: '다른 증권사 계좌로는 매매할 수 없습니다.' },
  { title: 'PC가 켜져 있어야 합니다', desc: '전원이나 인터넷이 끊기면 매매도 멈춥니다.' },
  { title: '충분히 검증된 프로그램이 아닙니다', desc: 'AI로 만들었고 실전 테스트가 부족합니다. 최소 일주일은 모의투자로 확인하세요.' },
];

/** 자동매매 프로그램을 고를 때 확인할 질문과 부엉이 트레이더의 답 */
export default function BuyerChecklist() {
  return (
    <section id="checklist" className="scroll-mt-20 border-t border-slate-100 bg-slate-50/70">
      <div className="container mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
        <Reveal className="mb-10 text-center md:mb-14">
          <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-900 break-keep md:text-5xl">
            자동매매 프로그램, <br className="md:hidden" />
            <span className="text-teal-600">이 여섯 가지는 물어보세요</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 break-keep md:text-lg">
            어떤 프로그램을 고르든 도움이 되는 질문입니다. 부엉이 트레이더의 답도 함께 적었습니다.
          </p>
        </Reveal>

        <Reveal className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
          <div className="hidden grid-cols-[1.35fr_1fr] border-b border-slate-200 text-sm font-bold md:grid">
            <span className="px-8 py-4 text-slate-500">고르기 전에 물어볼 것</span>
            <span className="bg-teal-500/5 px-8 py-4 text-teal-800">부엉이 트레이더의 답</span>
          </div>
          <ul className="divide-y divide-slate-200">
            {QUESTIONS.map(({ topic, question, why, answer, detail }) => (
              <li key={topic} className="grid md:grid-cols-[1.35fr_1fr]">
                <div className="px-6 pt-6 pb-4 md:px-8 md:py-6">
                  <p className="text-sm font-bold text-slate-500">{topic}</p>
                  <h3 className="mt-1 text-lg font-black text-slate-900 break-keep md:text-xl">{question}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600 break-keep">{why}</p>
                </div>
                <div className="mx-4 mb-5 flex gap-3 rounded-2xl bg-teal-500/5 p-4 md:m-0 md:items-center md:rounded-none md:px-8 md:py-6">
                  <Check size={22} className="mt-0.5 shrink-0 text-teal-600 md:mt-0" aria-hidden />
                  <div>
                    <p className="text-base font-black text-slate-900 break-keep md:text-lg">{answer}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 break-keep">{detail}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-7 md:mt-8 md:p-8">
          <h3 className="flex items-center gap-2.5 text-xl font-black text-slate-900">
            <Info size={22} className="shrink-0 text-amber-700" aria-hidden />
            부엉이의 한계도 알려 드립니다
          </h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-3 md:gap-8">
            {LIMITS.map(({ title, desc }) => (
              <li key={title}>
                <p className="text-base font-bold text-slate-900 break-keep">{title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 break-keep">{desc}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
