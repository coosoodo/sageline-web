import { useId } from 'react';

/**
 * 부엉이 마크. 눈썹은 펼친 날개, 배경은 브랜드 색(남색 → 청록)이다.
 * 같은 그림을 app/icon.png(브라우저 탭 · 검색 결과)에도 쓰므로 고치면 함께 다시 만든다.
 */
export default function LogoMark({ className }: { className?: string }) {
  const gradientId = useId();

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e3a5f" />
          <stop offset="1" stopColor="#0d9488" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradientId})`} />
      <g fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 15C21 16 28 19 32 25C36 19 43 16 51 15" />
        <circle cx="22" cy="33" r="7.4" />
        <circle cx="42" cy="33" r="7.4" />
      </g>
      <g fill="#5eead4">
        <circle cx="22" cy="33" r="2.6" />
        <circle cx="42" cy="33" r="2.6" />
        <path d="M32 39L35 43.5L32 49L29 43.5Z" />
      </g>
    </svg>
  );
}
