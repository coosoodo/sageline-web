import Link from 'next/link';

const TABS = [
  { key: 'pro', label: '프로', href: '/updates' },
  { key: 'lite', label: '라이트', href: '/updates/lite' },
] as const;

/** 업데이트 화면 맨 위에서 프로와 라이트를 오가는 메뉴 */
export default function UpdateTabs({ current }: { current: 'pro' | 'lite' }) {
  return (
    <nav aria-label="제품별 업데이트" className="mb-10 inline-flex rounded-full border border-slate-200 bg-slate-50 p-1 text-sm font-bold">
      {TABS.map(({ key, label, href }) => (
        <Link
          key={key}
          href={href}
          aria-current={key === current ? 'page' : undefined}
          className={`rounded-full px-6 py-2 transition-colors ${key === current ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
