import Link from 'next/link';

import LogoMark from '@/components/LogoMark';

/** 부엉이 마크 + "SAGE LINE" 워드마크. 사이트 헤더와 로그인 화면이 함께 쓴다. */
export default function BrandLogo({
  subtitle = 'Consulting & Technology',
}: {
  subtitle?: string;
}) {
  return (
    <Link href="/" className="group flex flex-shrink-0 items-center space-x-3 cursor-pointer">
      <LogoMark className="h-10 w-10 flex-shrink-0 sm:h-11 sm:w-11" />
      <div className="flex flex-col leading-none">
        <span className="whitespace-nowrap text-[20px] font-extrabold tracking-[0.03em] text-navy-700 group-hover:text-navy-500 transition-colors duration-300">
          SAGE<span className="text-teal-600"> LINE</span>
        </span>
        <span className="whitespace-nowrap text-[8px] font-semibold tracking-[0.14em] sm:text-[9px] sm:tracking-[0.17em] text-slate-500 uppercase mt-1.5">{subtitle}</span>
      </div>
    </Link>
  );
}
