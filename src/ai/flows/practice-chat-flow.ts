
'use server';
/**
 * @fileOverview A C programming tutor chatbot.
 *
 * - practiceChat - A function that handles chat interactions for the C practice pad.
 * - PracticeChatInput - The input type for the practiceChat function.
 * - PracticeChatOutput - The return type for the practiceChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type {Message, Part} from 'genkit'; // Import Message and Part types

const PracticeChatInputSchema = z.object({
  userInput: z.string().describe('The user_s message to the chatbot.'),
  currentCode: z.string().optional().describe('The C code currently in the editor, if any.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'model']),
    parts: z.array(z.object({ // Corresponds to content: Part[] in Genkit Message
      text: z.string().optional(),
    })),
  })).optional().describe('The history of the conversation, excluding the current userInput.'),
});
export type PracticeChatInput = z.infer<typeof PracticeChatInputSchema>;

const PracticeChatOutputSchema = z.object({
  aiResponse: z.string().describe('The AI chatbot_s response.'),
});
export type PracticeChatOutput = z.infer<typeof PracticeChatOutputSchema>;

export async function practiceChat(input: PracticeChatInput): Promise<PracticeChatOutput> {
  return practiceChatFlow(input);
}

const practiceChatFlow = ai.defineFlow(
  {
    name: 'practiceChatFlow',
    inputSchema: PracticeChatInputSchema,
    outputSchema: PracticeChatOutputSchema,
  },
  async (input) => {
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

    const genkitMessages: Message[] = [];
    if (input.chatHistory) {
      input.chatHistory.forEach(entry => {
        // Map from schema's 'parts' to Genkit Message 'content'
        const contentParts: Part[] = entry.parts
          .filter(part => typeof part.text === 'string' && part.text.trim() !== '')
          .map(part => ({ text: part.text! }));

        if (contentParts.length > 0) {
          genkitMessages.push({
            role: entry.role,
            content: contentParts,
          });
        }
      });
    }
    // Add the current user input as the last message
    genkitMessages.push({ role: 'user', content: [{ text: input.userInput }] });

    const { output } = await ai.generate({
        messages: genkitMessages, // Use the messages parameter for chat history
        model: 'googleai/gemini-1.5-flash-latest',
        config: {
            // Example: temperature: 0.7
        },
        systemInstruction: systemInstruction,
        output: { schema: PracticeChatOutputSchema },
    });

    return output || { aiResponse: "I'm sorry, I couldn't generate a response at this moment." };
  }
);
