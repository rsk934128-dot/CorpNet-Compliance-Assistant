'use server';

/**
 * @fileOverview Analyzes company practices against uploaded Terms and Conditions to identify compliance gaps and suggests improvements.
 *
 * - analyzeComplianceGaps - A function that handles the compliance gap analysis process.
 * - AnalyzeComplianceGapsInput - The input type for the analyzeComplianceGaps function.
 * - AnalyzeComplianceGapsOutput - The return type for the analyzeComplianceGaps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeComplianceGapsInputSchema = z.object({
  termsAndConditions: z
    .string()
    .describe('The Terms and Conditions document to analyze.'),
  companyPractices: z
    .string()
    .describe('Description of current company practices.'),
});
export type AnalyzeComplianceGapsInput = z.infer<
  typeof AnalyzeComplianceGapsInputSchema
>;

const AnalyzeComplianceGapsOutputSchema = z.object({
  gapAnalysisReport: z
    .string()
    .describe(
      'A report identifying gaps between company practices and the Terms and Conditions, including suggested improvements.'
    ),
});
export type AnalyzeComplianceGapsOutput = z.infer<
  typeof AnalyzeComplianceGapsOutputSchema
>;

export async function analyzeComplianceGaps(
  input: AnalyzeComplianceGapsInput
): Promise<AnalyzeComplianceGapsOutput> {
  return analyzeComplianceGapsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeComplianceGapsPrompt',
  input: {schema: AnalyzeComplianceGapsInputSchema},
  output: {schema: AnalyzeComplianceGapsOutputSchema},
  prompt: `You are a compliance expert. Analyze the provided Terms and Conditions against the description of current company practices to identify any gaps in compliance and suggest improvements.

Terms and Conditions:
{{termsAndConditions}}

Company Practices:
{{companyPractices}}

Identify specific areas where the company practices do not meet the requirements of the Terms and Conditions. Provide a detailed report, including suggested improvements to align the company practices with the Terms and Conditions.
`,
});

const analyzeComplianceGapsFlow = ai.defineFlow(
  {
    name: 'analyzeComplianceGapsFlow',
    inputSchema: AnalyzeComplianceGapsInputSchema,
    outputSchema: AnalyzeComplianceGapsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
