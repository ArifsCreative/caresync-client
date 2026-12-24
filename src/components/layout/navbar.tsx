import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { AccountArea } from "./account-area";
import { MobileMenu } from "./mobile-menu";
import { DesktopNavLinks } from "./nav-links";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background print:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden xl:block">
          <DesktopNavLinks />
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <AccountArea />
          <MobileMenu className="xl:hidden" />
        </div>
      </div>
    </header>
  );
}
