'use server';

/**
 * @fileOverview A flow to summarize the key points, obligations, and limitations of liability in a Terms and Conditions document.
 *
 * - summarizeTermsAndConditions - A function that handles the summarization process.
 * - SummarizeTermsAndConditionsInput - The input type for the summarizeTermsAndConditions function.
 * - SummarizeTermsAndConditionsOutput - The return type for the summarizeTermsAndConditions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTermsAndConditionsInputSchema = z.object({
  documentText: z
    .string()
    .describe('The text content of the Terms and Conditions document.'),
});
export type SummarizeTermsAndConditionsInput = z.infer<
  typeof SummarizeTermsAndConditionsInputSchema
>;

const SummarizeTermsAndConditionsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the key points, obligations, and limitations of liability in the Terms and Conditions document.'
    ),
});
export type SummarizeTermsAndConditionsOutput = z.infer<
  typeof SummarizeTermsAndConditionsOutputSchema
>;

export async function summarizeTermsAndConditions(
  input: SummarizeTermsAndConditionsInput
): Promise<SummarizeTermsAndConditionsOutput> {
  return summarizeTermsAndConditionsFlow(input);
}

const summarizeTermsAndConditionsPrompt = ai.definePrompt({
  name: 'summarizeTermsAndConditionsPrompt',
  input: {schema: SummarizeTermsAndConditionsInputSchema},
  output: {schema: SummarizeTermsAndConditionsOutputSchema},
  prompt: `You are an AI assistant that summarizes legal documents.

  Summarize the following Terms and Conditions document, focusing on key points, obligations, and limitations of liability. Be concise and clear.

  Document:
  {{documentText}}`,
});

const summarizeTermsAndConditionsFlow = ai.defineFlow(
  {
    name: 'summarizeTermsAndConditionsFlow',
    inputSchema: SummarizeTermsAndConditionsInputSchema,
    outputSchema: SummarizeTermsAndConditionsOutputSchema,
  },
  async input => {
    const {output} = await summarizeTermsAndConditionsPrompt(input);
    return output!;
  }
);
