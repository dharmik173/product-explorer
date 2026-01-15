import Link from 'next/link';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Header() {
  return (
    <header className="bg-white dark:bg-gray-900 shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-900 dark:text-white">
          Product Explorer
        </Link>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
