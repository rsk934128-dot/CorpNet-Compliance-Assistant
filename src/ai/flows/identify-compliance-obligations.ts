'use server';
/**
 * @fileOverview An AI agent that identifies compliance obligations from a document.
 *
 * - identifyComplianceObligations - A function that identifies compliance obligations.
 * - IdentifyComplianceObligationsInput - The input type for the identifyComplianceObligations function.
 * - IdentifyComplianceObligationsOutput - The return type for the identifyComplianceObligations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyComplianceObligationsInputSchema = z.object({
  documentText: z.string().describe('The text content of the legal document (e.g., Terms and Conditions).'),
});
export type IdentifyComplianceObligationsInput = z.infer<typeof IdentifyComplianceObligationsInputSchema>;

const IdentifyComplianceObligationsOutputSchema = z.object({
  obligations: z.array(
    z.object({
      action: z.string().describe('A specific action required to be compliant.'),
      deadline: z.string().optional().describe('The deadline for the action, if any. Represent in ISO 8601 format.'),
      source: z.string().describe('The section of the document where the obligation is mentioned.'),
    })
  ).describe('A list of compliance obligations extracted from the document.'),
});
export type IdentifyComplianceObligationsOutput = z.infer<typeof IdentifyComplianceObligationsOutputSchema>;

export async function identifyComplianceObligations(input: IdentifyComplianceObligationsInput): Promise<IdentifyComplianceObligationsOutput> {
  return identifyComplianceObligationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyComplianceObligationsPrompt',
  input: {schema: IdentifyComplianceObligationsInputSchema},
  output: {schema: IdentifyComplianceObligationsOutputSchema},
  prompt: `You are an AI assistant designed to identify compliance obligations from legal documents.

  Analyze the following document and extract specific actions and deadlines that a user needs to take to comply with the terms. Identify the section of the document where the obligation is mentioned.

  Document:
  {{documentText}}

  Output the obligations in JSON format.
  Ensure that the deadlines are in ISO 8601 format. If no deadline exists, omit the field.
  Each object in the array should contain the keys action, deadline, and source.
`,
});

const identifyComplianceObligationsFlow = ai.defineFlow(
  {
    name: 'identifyComplianceObligationsFlow',
    inputSchema: IdentifyComplianceObligationsInputSchema,
    outputSchema: IdentifyComplianceObligationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
