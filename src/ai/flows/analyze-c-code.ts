// src/ai/flows/analyze-c-code.ts
'use server';

/**
 * @fileOverview Analyzes C code for correctness, efficiency, and style.
 *
 * - analyzeCCode - A function that analyzes C code and provides feedback.
 * - AnalyzeCCodeInput - The input type for the analyzeCCode function.
 * - AnalyzeCCodeOutput - The return type for the analyzeCCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCCodeInputSchema = z.object({
  code: z.string().describe('The C code to analyze.'),
});

export type AnalyzeCCodeInput = z.infer<typeof AnalyzeCCodeInputSchema>;

const AnalyzeCCodeOutputSchema = z.object({
  correctness: z.string().describe('Feedback on the correctness of the code.'),
  efficiency: z.string().describe('Feedback on the efficiency of the code.'),
  style: z.string().describe('Feedback on the style of the code.'),
  suggestions: z.string().describe('Suggestions for improvement.'),
});

export type AnalyzeCCodeOutput = z.infer<typeof AnalyzeCCodeOutputSchema>;

export async function analyzeCCode(input: AnalyzeCCodeInput): Promise<AnalyzeCCodeOutput> {
  return analyzeCCodeFlow(input);
}

const analyzeCCodePrompt = ai.definePrompt({
  name: 'analyzeCCodePrompt',
  input: {schema: AnalyzeCCodeInputSchema},
  output: {schema: AnalyzeCCodeOutputSchema},
  prompt: `You are a C programming expert. Analyze the following C code for correctness, efficiency, and style. Provide feedback and suggestions for improvement.

Code:
{{code}}`,
});

const analyzeCCodeFlow = ai.defineFlow(
  {
    name: 'analyzeCCodeFlow',
    inputSchema: AnalyzeCCodeInputSchema,
    outputSchema: AnalyzeCCodeOutputSchema,
  },
  async input => {
    const {output} = await analyzeCCodePrompt(input);
    return output!;
  }
);
