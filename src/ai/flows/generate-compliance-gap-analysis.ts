'use server';

/**
 * @fileOverview Analyzes user business practices against uploaded Terms and Conditions to identify compliance gaps.
 *
 * - generateComplianceGapAnalysis - A function that handles the compliance gap analysis process.
 * - ComplianceGapAnalysisInput - The input type for the generateComplianceGapAnalysis function.
 * - ComplianceGapAnalysisOutput - The return type for the generateComplianceGapAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComplianceGapAnalysisInputSchema = z.object({
  termsAndConditions: z
    .string()
    .describe('The Terms and Conditions document to analyze.'),
  businessPractices: z
    .string()
    .describe('Description of current business practices.'),
});
export type ComplianceGapAnalysisInput = z.infer<
  typeof ComplianceGapAnalysisInputSchema
>;

const ComplianceGapAnalysisOutputSchema = z.object({
  gapAnalysisReport: z
    .string()
    .describe(
      'A report identifying gaps between business practices and the Terms and Conditions.'
    ),
});
export type ComplianceGapAnalysisOutput = z.infer<
  typeof ComplianceGapAnalysisOutputSchema
>;

export async function generateComplianceGapAnalysis(
  input: ComplianceGapAnalysisInput
): Promise<ComplianceGapAnalysisOutput> {
  return generateComplianceGapAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'complianceGapAnalysisPrompt',
  input: {schema: ComplianceGapAnalysisInputSchema},
  output: {schema: ComplianceGapAnalysisOutputSchema},
  prompt: `You are a compliance expert. Analyze the provided Terms and Conditions against the description of current business practices to identify any gaps in compliance.

Terms and Conditions:
{{termsAndConditions}}

Business Practices:
{{businessPractices}}

Identify specific areas where the business practices do not meet the requirements of the Terms and Conditions. Provide a detailed report.
`,
});

const generateComplianceGapAnalysisFlow = ai.defineFlow(
  {
    name: 'generateComplianceGapAnalysisFlow',
    inputSchema: ComplianceGapAnalysisInputSchema,
    outputSchema: ComplianceGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
