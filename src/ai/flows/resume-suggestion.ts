'use server';
/**
 * @fileOverview Provides AI-powered suggestions for each section of a resume to improve its content and effectiveness.
 *
 * - getResumeSuggestions - A function that accepts resume content and returns AI suggestions for improvement.
 * - ResumeSuggestionInput - The input type for the getResumeSuggestions function.
 * - ResumeSuggestionOutput - The return type for the getResumeSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeSuggestionInputSchema = z.object({
  resumeContent: z
    .string()
    .describe('The complete text content of the resume.'),
});
export type ResumeSuggestionInput = z.infer<typeof ResumeSuggestionInputSchema>;

const ResumeSuggestionOutputSchema = z.object({
  suggestions: z.record(z.string(), z.string()).describe('A map of resume section titles to AI-powered suggestions for that section.'),
});
export type ResumeSuggestionOutput = z.infer<typeof ResumeSuggestionOutputSchema>;

export async function getResumeSuggestions(input: ResumeSuggestionInput): Promise<ResumeSuggestionOutput> {
  return resumeSuggestionFlow(input);
}

const resumeSuggestionPrompt = ai.definePrompt({
  name: 'resumeSuggestionPrompt',
  input: {schema: ResumeSuggestionInputSchema},
  output: {schema: ResumeSuggestionOutputSchema},
  prompt: `You are an AI resume expert. Provide suggestions for improvement for each section of the resume provided. Format the output as a JSON object where the keys are the resume section titles and the values are the suggestions.

Resume Content:
{{{resumeContent}}}`, // Handlebars syntax is used here.
});

const resumeSuggestionFlow = ai.defineFlow(
  {
    name: 'resumeSuggestionFlow',
    inputSchema: ResumeSuggestionInputSchema,
    outputSchema: ResumeSuggestionOutputSchema,
  },
  async input => {
    const {output} = await resumeSuggestionPrompt(input);
    return output!;
  }
);
