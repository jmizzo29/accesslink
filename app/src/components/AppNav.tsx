import { Link, useLocation } from 'react-router-dom';
import { PRODUCT_NAME } from '../lib/constants';

const LINKS = [
  { to: '/search', label: 'Search' },
  { to: '/contribute', label: 'Contribute' },
] as const;

type AppNavProps = {
  variant?: 'landing' | 'app' | 'hero';
};

export function AppNav({ variant = 'app' }: AppNavProps) {
  const { pathname } = useLocation();
  const onHero = variant === 'hero';
  const onHome = pathname === '/';

  const linkBase = onHero
    ? 'text-white hover:bg-white/15'
    : 'text-[var(--ink)] hover:bg-[var(--teal-soft)]';
  const linkActive = onHero ? 'bg-white/20 text-white' : 'bg-[var(--teal-soft)] text-[var(--teal)]';

  return (
    <header
      className={[
        'z-[60]',
        onHero
          ? 'absolute inset-x-0 top-0 border-0 bg-transparent'
          : 'sticky top-0 border-b border-[var(--sand)] bg-[var(--paper)]/95 backdrop-blur-xl',
      ].join(' ')}
    >
      <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between gap-2 px-2 sm:h-[4.25rem] sm:gap-6 sm:px-8">
        <Link
          to="/"
          className={[
            'inline-flex min-h-[44px] min-w-0 shrink items-center gap-1.5 rounded-md py-1 pl-0.5 pr-1 font-display text-[15px] font-semibold tracking-tight sm:gap-2.5 sm:text-[20px]',
            onHero ? 'text-white' : 'text-[var(--ink)]',
          ].join(' ')}
          aria-label={`${PRODUCT_NAME} home`}
          aria-current={onHome ? 'page' : undefined}
        >
          <img
            src="/favicon.svg?v=isa"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 shrink-0 rounded-[7px] sm:h-8 sm:w-8 sm:rounded-[8px]"
          />
          <span className="whitespace-nowrap">{PRODUCT_NAME}</span>
        </Link>

        <nav aria-label="Main" className="shrink-0">
          <ul className="flex items-center gap-0 sm:gap-1">
            {LINKS.map((item) => {
              const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={[
                      'inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-2.5 text-[13.5px] font-semibold sm:px-4 sm:text-[15px]',
                      active ? linkActive : linkBase,
                    ].join(' ')}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
