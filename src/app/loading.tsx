import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/pillpal/header";
import { SearchForm } from "@/components/pillpal/search-form";

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-3xl mx-auto mb-8">
          <SearchForm />
        </div>
        <div className="space-y-12">
            {/* Main Medicine Card Skeleton */}
            <div className="overflow-hidden shadow-lg rounded-xl border bg-card text-card-foreground">
                <Skeleton className="h-64 w-full" />
                <div className="p-6 space-y-6">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-5/6" />

                    <div className="space-y-2 pt-4">
                        <Skeleton className="h-12 w-full rounded-lg" />
                        <Skeleton className="h-12 w-full rounded-lg" />
                        <Skeleton className="h-12 w-full rounded-lg" />
                    </div>
                </div>
            </div>

            {/* Similar Medicines Skeleton */}
            <div>
                <Skeleton className="h-10 w-1/3 mb-6" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="p-6 border rounded-xl space-y-4 bg-card">
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-5/6" />
                        <Skeleton className="h-10 w-full mt-4" />
                    </div>
                ))}
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
