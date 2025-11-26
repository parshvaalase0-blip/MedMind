'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useTransition } from 'react';

const formSchema = z.object({
  query: z.string().min(2, {
    message: 'Search query must be at least 2 characters.',
  }),
});

export function SearchForm({ initialQuery }: { initialQuery?: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      query: initialQuery || '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(() => {
      router.push(`/?query=${encodeURIComponent(values.query)}`);
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
        <FormField
          control={form.control}
          name="query"
          render={({ field }) => (
            <FormItem>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl>
                  <Input
                    placeholder="Search for a medicine like 'Nicip', 'Paracetamol'..."
                    className="pl-12 h-14 text-lg rounded-full"
                    {...field}
                    disabled={isPending}
                  />
                </FormControl>
              </div>
              <FormMessage className="pl-4" />
            </FormItem>
          )}
        />
        <Button type="submit" className="hidden">
          Search
        </Button>
      </form>
    </Form>
  );
}
