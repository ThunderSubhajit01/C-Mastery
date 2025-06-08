
import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-c-code.ts';
import '@/ai/flows/practice-chat-flow.ts';
// Ensure generate-image-flow is removed if it was previously here
// import '@/ai/flows/generate-image-flow.ts'; 
