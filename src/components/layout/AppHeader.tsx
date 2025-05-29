import Link from 'next/link';
import { CodeXml } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { ThemeToggleButton } from '@/components/core/ThemeToggleButton';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-md md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold md:text-xl">
          <CodeXml className="h-6 w-6 text-primary" />
          <span className="font-bold">{APP_NAME}</span>
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggleButton />
        {/* Placeholder for user profile or other actions */}
        {/* <Button variant="outline" size="sm">Sign In</Button> */}
      </div>
    </header>
  );
}
