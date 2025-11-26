import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/pillpal/header";
import { SearchForm } from "@/components/pillpal/search-form";

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-8 rounded-xl shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              {/* Header Skeleton */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                    <Skeleton className="h-10 w-48" />
                    <Skeleton className="h-6 w-24 rounded-full" />
                </div>
                <Skeleton className="h-6 w-32" />
              </div>

              {/* Composition Skeleton */}
              <div className="space-y-4">
                <Skeleton className="h-5 w-32" />
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <Skeleton className="h-8 w-40 rounded-md" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-px w-full" />
                    <Skeleton className="h-5 w-full" />
                     <Skeleton className="h-px w-full" />
                    <Skeleton className="h-5 w-full" />
                </div>
              </div>
              
              {/* Usage Skeleton */}
              <div className="space-y-4">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-5/6" />
                <Skeleton className="h-16 w-full rounded-lg" />
              </div>
              
              {/* Side Effects Skeleton */}
              <div className="space-y-4">
                <Skeleton className="h-5 w-40" />
                <div className="flex flex-wrap gap-2">
                    <Skeleton className="h-6 w-24 rounded-full" />
                    <Skeleton className="h-6 w-28 rounded-full" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              </div>

            </div>
            <div className="space-y-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
