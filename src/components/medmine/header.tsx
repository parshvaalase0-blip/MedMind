import Link from "next/link";
import { Pill } from "lucide-react";

export function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <Pill className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-xl text-foreground">
              MedMind
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
