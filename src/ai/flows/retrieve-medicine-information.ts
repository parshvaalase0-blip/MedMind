'use server';

/**
 * @fileOverview AI agent that retrieves comprehensive information about a medicine.
 *
 * - retrieveMedicineInformation - A function that retrieves information about a medicine.
 * - RetrieveMedicineInformationInput - The input type for the retrieveMedicineInformation function.
 * - RetrieveMedicineInformationOutput - The return type for the retrieveMedicineInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RetrieveMedicineInformationInputSchema = z.object({
  medicineName: z.string().describe('The name of the medicine to search for.'),
});
export type RetrieveMedicineInformationInput = z.infer<typeof RetrieveMedicineInformationInputSchema>;

const RetrieveMedicineInformationOutputSchema = z.object({
  medicineInfo: z.string().describe('Comprehensive information about the medicine, including its uses, dosage, side effects, and warnings.'),
});
export type RetrieveMedicineInformationOutput = z.infer<typeof RetrieveMedicineInformationOutputSchema>;

export async function retrieveMedicineInformation(input: RetrieveMedicineInformationInput): Promise<RetrieveMedicineInformationOutput> {
  return retrieveMedicineInformationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'retrieveMedicineInformationPrompt',
  input: {schema: RetrieveMedicineInformationInputSchema},
  output: {schema: RetrieveMedicineInformationOutputSchema},
  prompt: `You are a helpful AI assistant that retrieves comprehensive information about a medicine from a reliable source.

  Please provide the following information about the medicine: uses, dosage, side effects, and warnings.

  Medicine Name: {{{medicineName}}}
  `,
});

const retrieveMedicineInformationFlow = ai.defineFlow(
  {
    name: 'retrieveMedicineInformationFlow',
    inputSchema: RetrieveMedicineInformationInputSchema,
    outputSchema: RetrieveMedicineInformationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
