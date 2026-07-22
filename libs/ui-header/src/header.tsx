export type CrivoZone = 'shell' | 'reports' | 'crm';

const NAV_ITEMS: { zone: CrivoZone; href: string; label: string }[] = [
  { zone: 'shell', href: '/', label: 'Home' },
  { zone: 'reports', href: '/reports', label: 'Reports' },
  { zone: 'crm', href: '/crm', label: 'CRM' },
];

/**
 * Rendered independently by every zone (shell, reports, crm) from this
 * shared build-time lib — there is no runtime component sharing between
 * zones, so links are plain <a> tags (a real page load across zones is
 * expected here, not next/link's client-side transition).
 */
export function Header({ current }: { current: CrivoZone }) {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-2xl items-center gap-6 px-4 py-4">
        <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
          Crivo
        </span>
        <nav className="flex gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.zone}
              href={item.href}
              className={
                item.zone === current
                  ? 'rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white dark:bg-white dark:text-slate-900'
                  : 'rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
