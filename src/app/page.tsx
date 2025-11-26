import { recommendSimilarMedicines, RecommendSimilarMedicinesOutput } from '@/ai/flows/recommend-similar-medicines';
import { retrieveMedicineInformation, RetrieveMedicineInformationOutput } from '@/ai/flows/retrieve-medicine-information';
import { Header } from '@/components/medmine/header';
import { SearchForm } from '@/components/medmine/search-form';
import { MedicineCard } from '@/components/medmine/medicine-card';
import { SimilarMedicineCard } from '@/components/medmine/similar-medicine-card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from 'lucide-react';
import Loading from './loading';
import { Suspense } from 'react';
import { Logo } from '@/components/medmine/logo';

async function SearchResults({ query }: { query: string }) {
  let medicineInfo: RetrieveMedicineInformationOutput | null = null;
  let similarMedicines: RecommendSimilarMedicinesOutput | null = null;
  let error = null;

  try {
    // We only fetch similar medicines if a medicine is found.
    medicineInfo = await retrieveMedicineInformation({ medicineName: query });
    if(medicineInfo) {
      similarMedicines = await recommendSimilarMedicines({ medicineName: query });
    }
  } catch (e) {
    console.error(e);
    error = 'An error occurred while fetching medicine data. Please try again.';
  }

  if (error || !medicineInfo) {
    return (
      <Alert variant="destructive" className="max-w-2xl mx-auto">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>{error ? 'An Error Occurred' : 'Medicine Not Found'}</AlertTitle>
        <AlertDescription>
          {error || `We couldn't find any information for "${query}". Please check the spelling or try another search.`}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-12">
      <MedicineCard medicine={medicineInfo} />
      
      {similarMedicines && similarMedicines.similarMedicines.length > 0 && (
        <div>
          <h2 className="text-3xl font-headline font-bold mb-6">Similar Medicines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {similarMedicines.similarMedicines.map((med) => (
              <SimilarMedicineCard key={med.name} name={med.name} description={med.description} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Welcome() {
  return (
    <div className="text-center py-16 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <div className="flex justify-center mb-6">
            <Logo className="h-16" />
        </div>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
          Welcome to MedMine
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Your AI-powered guide to understanding medication. Search for a medicine to get started.
        </p>
      </div>
    </div>
  );
}

export default function Home({
  searchParams,
}: {
  searchParams?: { query?: string };
}) {
  const query = searchParams?.query;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-3xl mx-auto mb-8">
          <SearchForm initialQuery={query} />
        </div>
        <Suspense fallback={<Loading />}>
          {query ? (
            <SearchResults query={query} />
          ) : (
            <Welcome />
          )}
        </Suspense>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>MedMine - AI-driven medicine information. For informational purposes only.</p>
      </footer>
    </div>
  );
}
