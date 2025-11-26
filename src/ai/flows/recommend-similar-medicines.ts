'use server';
/**
 * @fileOverview This file defines a Genkit flow for recommending similar medicines based on a given medicine name.
 *
 * The flow takes a medicine name as input and returns a list of similar medicine names with descriptions.
 *
 * @exported recommendSimilarMedicines - The main function to trigger the flow.
 * @exported RecommendSimilarMedicinesInput - The input type for the flow.
 * @exported RecommendSimilarMedicinesOutput - The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendSimilarMedicinesInputSchema = z.object({
  medicineName: z
    .string()
    .describe('The name of the medicine for which to find similar alternatives.'),
});
export type RecommendSimilarMedicinesInput = z.infer<
  typeof RecommendSimilarMedicinesInputSchema
>;

const RecommendSimilarMedicinesOutputSchema = z.object({
  similarMedicines: z.array(
    z.object({
      name: z.string().describe('Name of the similar medicine.'),
      description: z.string().describe('Description of the similar medicine.'),
    })
  ).describe('A list of similar medicines with descriptions.'),
});
export type RecommendSimilarMedicinesOutput = z.infer<
  typeof RecommendSimilarMedicinesOutputSchema
>;

export async function recommendSimilarMedicines(
  input: RecommendSimilarMedicinesInput
): Promise<RecommendSimilarMedicinesOutput> {
  return recommendSimilarMedicinesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendSimilarMedicinesPrompt',
  input: {schema: RecommendSimilarMedicinesInputSchema},
  output: {schema: RecommendSimilarMedicinesOutputSchema},
  prompt: `You are a helpful AI assistant specializing in medicine recommendations.

  Based on the provided medicine name, recommend a list of similar medicines.
  Include a brief description for each recommended medicine.

  Medicine Name: {{{medicineName}}}

  Format your output as a JSON object conforming to the following schema:
  ${JSON.stringify(RecommendSimilarMedicinesOutputSchema.describe())}
  `, 
});

const recommendSimilarMedicinesFlow = ai.defineFlow(
  {
    name: 'recommendSimilarMedicinesFlow',
    inputSchema: RecommendSimilarMedicinesInputSchema,
    outputSchema: RecommendSimilarMedicinesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
