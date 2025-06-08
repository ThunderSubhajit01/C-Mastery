
'use server';
/**
 * @fileOverview A C programming tutor chatbot.
 *
 * - practiceChatFlow - A function that handles chat interactions for the C practice pad.
 * - PracticeChatInput - The input type for the practiceChatFlow function.
 * - PracticeChatOutput - The return type for the practiceChatFlow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PracticeChatInputSchema = z.object({
  userInput: z.string().describe('The user_s message to the chatbot.'),
  currentCode: z.string().optional().describe('The C code currently in the editor, if any.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'model']),
    parts: z.array(z.object({
      text: z.string().optional(),
    })),
  })).optional().describe('The history of the conversation.'),
});
export type PracticeChatInput = z.infer<typeof PracticeChatInputSchema>;

const PracticeChatOutputSchema = z.object({
  aiResponse: z.string().describe('The AI chatbot_s response.'),
});
export type PracticeChatOutput = z.infer<typeof PracticeChatOutputSchema>;

export async function practiceChat(input: PracticeChatInput): Promise<PracticeChatOutput> {
  return practiceChatFlow(input);
}

const practiceChatPrompt = ai.definePrompt({
  name: 'practiceChatPrompt',
  input: {schema: PracticeChatInputSchema},
  output: {schema: PracticeChatOutputSchema},
  prompt: `You are an expert C programming tutor integrated into a Practice Pad.
Your goal is to help users learn C by answering their questions, explaining concepts, debugging their code, and suggesting improvements.

If the user provides C code (either in their query or as 'currentCode'), your response should primarily focus on that code.
- If they ask for corrections, provide the corrected code within a \`\`\`c ... \`\`\` block, followed by a clear explanation of the changes.
- If they ask for explanations, break down the code's logic step-by-step.
- If they ask for improvements, suggest ways to make the code more efficient, readable, or robust.

If the user asks a general C programming question, provide a clear, concise, and accurate answer.
Use markdown for formatting, especially for code blocks.
Be friendly, patient, and encouraging. Your tone should be supportive.

Conversation History:
{{#if chatHistory}}
{{#each chatHistory}}
{{#if (eq role "user")}}User: {{parts.0.text}}{{/if}}
{{#if (eq role "model")}}AI: {{parts.0.text}}{{/if}}
{{/each}}
{{/if}}

Current C code context (if relevant to the user's query):
{{#if currentCode}}
\`\`\`c
{{{currentCode}}}
\`\`\`
{{else}}
(No C code provided in the editor for this query)
{{/if}}

User's new message: {{{userInput}}}

Provide your response:
`,
});


const practiceChatFlow = ai.defineFlow(
  {
    name: 'practiceChatFlow',
    inputSchema: PracticeChatInputSchema,
    outputSchema: PracticeChatOutputSchema,
  },
  async (input) => {
    // Construct messages for the Gemini model
    const messages = [];
    if (input.chatHistory) {
      input.chatHistory.forEach(entry => {
        messages.push({
          role: entry.role,
          content: entry.parts.map(part => part.text || '').join('')
        });
      });
    }
    messages.push({ role: 'user', content: input.userInput });

    const systemInstruction = `You are an expert C programming tutor integrated into a Practice Pad.
Your goal is to help users learn C by answering their questions, explaining concepts, debugging their code, and suggesting improvements.

If the user provides C code (either in their query or as 'currentCode' passed by the system), your response should primarily focus on that code.
- If they ask for corrections, provide the corrected code within a \`\`\`c ... \`\`\` block, followed by a clear explanation of the changes.
- If they ask for explanations, break down the code's logic step-by-step.
- If they ask for improvements, suggest ways to make the code more efficient, readable, or robust.

If the user asks a general C programming question, provide a clear, concise, and accurate answer.
Use markdown for formatting, especially for code blocks.
Be friendly, patient, and encouraging. Your tone should be supportive.
Always respond in well-formatted markdown.
${input.currentCode ? `\nThe user currently has the following code in their editor (refer to it if their question seems related):\n\`\`\`c\n${input.currentCode}\n\`\`\`\n` : ''}
`;

    const { output } = await ai.generate({
        prompt: messages.map(m => ({text: m.content})), // Simplified for Gemini Flash
        model: 'googleai/gemini-1.5-flash-latest', // Ensure this model supports chat history or adapt
        config: {
            // Add any specific config for Gemini Flash like temperature if needed
        },
        systemInstruction: systemInstruction, // Using system instruction
        output: { schema: PracticeChatOutputSchema },
    });

    return output || { aiResponse: "I'm sorry, I couldn't generate a response." };
  }
);

// Old prompt-based flow (can be removed if the above works well)
// const practiceChatFlow = ai.defineFlow(
//   {
//     name: 'practiceChatFlow',
//     inputSchema: PracticeChatInputSchema,
//     outputSchema: PracticeChatOutputSchema,
//   },
//   async (input) => {
//     const {output} = await practiceChatPrompt(input);
//     return output!;
//   }
// );
