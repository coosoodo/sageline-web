import Reveal from '@/components/Reveal';

const STEPS = [
  { title: '신호', desc: '조건검색식에 종목이 들어옵니다. 아직 사지 않습니다.', color: 'bg-slate-500' },
  { title: '기다림', desc: '그때 가격보다 3% 내려오는지 지켜봅니다. 내려오지 않으면 사지 않습니다.', color: 'bg-amber-600' },
  { title: '주문', desc: '3% 내려온 순간, 정해 둔 금액만큼 삽니다.', color: 'bg-teal-600' },
];

const PRICE_BEFORE = 'M20 214 L70 206 L110 212 L155 178 L200 150 L240 118';
const PRICE_WAIT = 'M240 118 L285 88 L325 104 L370 78 L420 112 L465 100 L515 146 L560 158 L600 198';
const PRICE_AFTER = 'M600 198 L645 214 L690 190 L735 202 L780 176';

/** 준비조건(신호) 뒤에 실행조건(가격 하락)을 기다렸다가 주문하는 방식을 보여 주는 그림 */
export default function WaitThenBuy() {
  return (
    <Reveal className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 md:mt-8 md:p-10">
      <h3 className="text-2xl font-black leading-snug tracking-tight text-slate-900 break-keep md:text-4xl">
        신호가 왔다고 바로 사지 않습니다. <br className="hidden md:block" />
        <span className="text-teal-600">기다렸다가, 원할 때 삽니다.</span>
      </h3>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 break-keep md:text-lg">
        무엇을 기다렸다가 언제 주문할지, 순서가 있는 전략을 코딩 없이 만듭니다.
      </p>

      <svg
        viewBox="0 0 800 250"
        role="img"
        aria-label="종목이 조건검색식에 들어온 뒤 가격이 3% 내려올 때까지 기다렸다가 매수하는 그림"
        className="mt-6 h-auto w-full md:mt-8"
      >
        <rect x="240" y="20" width="360" height="215" className="fill-amber-50" />
        <line x1="240" y1="118" x2="780" y2="118" strokeWidth="2" strokeDasharray="7 7" className="stroke-slate-400" />
        <line x1="240" y1="198" x2="780" y2="198" strokeWidth="2" strokeDasharray="7 7" className="stroke-teal-500" />
        <g fill="none" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
          <path d={PRICE_BEFORE} className="stroke-slate-400" />
          <path d={PRICE_AFTER} className="stroke-slate-400" />
          <path d={PRICE_WAIT} className="stroke-amber-500" />
        </g>
        <g strokeWidth="3" className="stroke-teal-700">
          <line x1="700" y1="124" x2="700" y2="180" />
          <path d="M692 172 L700 183 L708 172" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </g>
        <text x="716" y="162" className="fill-teal-800 text-[26px] font-black">-3%</text>
        {[
          { n: 1, x: 240, y: 118, fill: 'fill-slate-500' },
          { n: 2, x: 420, y: 48, fill: 'fill-amber-600' },
          { n: 3, x: 600, y: 198, fill: 'fill-teal-600' },
        ].map(({ n, x, y, fill }) => (
          <g key={n}>
            <circle cx={x} cy={y} r="21" strokeWidth="4" className={`${fill} stroke-white`} />
            <text x={x} y={y + 8} textAnchor="middle" className="fill-white text-[23px] font-black">{n}</text>
          </g>
        ))}
      </svg>

      <ol className="mt-6 grid gap-5 md:grid-cols-3 md:gap-8">
        {STEPS.map(({ title, desc, color }, i) => (
          <li key={title} className="flex gap-3">
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base font-black text-white ${color}`}>{i + 1}</span>
            <div>
              <p className="text-lg font-black text-slate-900">{title}</p>
              <p className="mt-1 text-base leading-relaxed text-slate-600 break-keep">{desc}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-7 rounded-xl bg-slate-100 px-5 py-4 text-base leading-relaxed text-slate-700 break-keep">
        <span className="font-bold text-slate-900">팔 때도 같습니다.</span> 4% 오르기를 기다렸다가, 그 뒤 최고가에서 3% 내리면 팔도록 정할 수 있습니다.
      </p>
      <p className="mt-4 text-sm leading-relaxed text-slate-500 break-keep">
        작동 방식을 설명하는 그림이며 실제 시세나 수익이 아닙니다. 산 뒤에 가격이 더 내릴 수 있습니다.
      </p>
    </Reveal>
  );
}
