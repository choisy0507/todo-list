import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-20 max-w-5xl items-center px-6">
        <Link href="/" aria-label="홈으로 이동">
          <img
            src="/images/logo.svg"
            alt="do it logo"
            className="h-10 w-auto"
          />
        </Link>
      </div>
    </header>
  );
}
