import { getImageProps } from 'next/image';

const ALT =
  '부엉이 트레이더 프로 메인 화면. 오늘 현황과 전체 정지 버튼, 자동매매 실행 스위치, 진행 중 매매작업이 한 화면에 보인다.';

/** 첫 화면의 실제 프로그램 화면. 좁은 화면에서는 글자가 읽히도록 매매작업 목록만 보여 준다. */
export default function HeroScreen() {
  const { props: { srcSet: wide } } = getImageProps({
    src: '/images/home/dashboard.webp', width: 1982, height: 1018, alt: ALT, sizes: '(min-width: 1152px) 1104px, 100vw',
  });
  const { props: { srcSet: narrow, ...rest } } = getImageProps({
    src: '/images/home/jobs.webp', width: 1237, height: 602, alt: ALT, sizes: '100vw', loading: 'eager',
  });

  return (
    <figure className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-r from-teal-500/15 via-navy-500/10 to-blue-500/15 blur-3xl" />
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 md:rounded-2xl">
        <picture>
          <source media="(min-width: 768px)" srcSet={wide} sizes="(min-width: 1152px) 1104px, 100vw" width={1982} height={1018} />
          <img {...rest} srcSet={narrow} alt={ALT} className="h-auto w-full" />
        </picture>
      </div>
      <figcaption className="mt-4 text-sm text-slate-500">부엉이 트레이더 프로 실제 화면 · 종목과 금액은 예시입니다</figcaption>
    </figure>
  );
}
