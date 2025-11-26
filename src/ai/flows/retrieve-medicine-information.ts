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
  name: z.string().describe('The brand name of the medicine.'),
  activeSalt: z.string().describe('The active salt in the medicine.'),
  strength: z.string().describe('The strength of the medicine (e.g., 400mg).'),
  price: z.number().describe('The price of the medicine.'),
  usage: z.string().describe('A brief description of the medicine\'s usage.'),
  recommendedDosage: z.string().describe('The recommended dosage for the medicine.'),
  sideEffects: z.array(z.string()).describe('A list of possible side effects.'),
  type: z.enum(['Tablet', 'Capsule', 'Syrup', 'Injection']).describe('The form of the medicine.'),
  risk: z.enum(['Low', 'Moderate', 'High']).describe('The risk level associated with the medicine.'),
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
  
  Provide the following details for the medicine: brand name, active salt, strength, price, usage, recommended dosage, possible side effects, type (Tablet, Capsule, Syrup, or Injection), and risk level (Low, Moderate, High).
  
  Medicine Name: {{{medicineName}}}

  Generate a realistic but fictional price for the medicine.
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
