import Link from "next/link";
import { Logo } from "./logo";

export function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <Logo className="h-8" />
          </Link>
        </div>
      </div>
    </header>
  );
}
