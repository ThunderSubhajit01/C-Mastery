
'use client';

import React, { useState } from 'react'; // Import React for proper JSX transformation
import { Textarea } from '@/components/ui/textarea';
import { AiAnalyzer } from '@/components/core/AiAnalyzer';
import { PracticeChatbot } from '@/components/core/PracticeChatbot';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Code2 } from 'lucide-react';

// Metadata can't be used in client components directly.
// export const metadata: Metadata = { 
//   title: 'Practice Pad',
//   description: 'Hone your C programming skills. Write code, get AI feedback, and chat with an AI tutor.',
// };


export default function PracticePage() {
  const defaultPracticeCode = `#include <stdio.h>

int main() {
  // Try your C code here!
  // Example: Print numbers from 1 to 5
  for (int i = 1; i <= 5; ++i) {
    printf("%d ", i);
  }
  printf("\\n");
  
  return 0;
}`;
  const [code, setCode] = useState(defaultPracticeCode);
  // Editor height can be managed by Tailwind's h-full if parent containers are set up correctly.
  // const editorHeight = "calc(100vh - 400px)"; 

  return (
    <div className="space-y-6 h-full flex flex-col">
      <Card className="shadow-xl rounded-xl flex-grow flex flex-col">
        <CardHeader className="bg-green-600 text-white rounded-t-xl p-6">
          <CardTitle className="text-3xl font-bold">Practice Pad</CardTitle>
          <CardDescription className="text-lg text-green-100/90">
            Write, experiment, analyze your C code, and chat with our AI tutor.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 flex-grow">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
            {/* Column 1: Code Editor */}
            <Card className="lg:col-span-2 shadow-lg rounded-xl flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <Code2 className="mr-2 h-5 w-5 text-green-700" /> Your C Code
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <Textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="// Start typing your C code here..."
                  className="font-mono text-sm bg-background h-full resize-none border-input"
                  aria-label="C Code Editor"
                />
              </CardContent>
            </Card>

            {/* Column 2: AI Tools (Analyzer + Chatbot) */}
            <div className="space-y-6 flex flex-col">
              <Card className="shadow-lg rounded-xl">
                <CardHeader>
                  <CardTitle className="text-xl">AI Analysis</CardTitle>
                  <CardDescription>Get insights on correctness, efficiency, and style.</CardDescription>
                </CardHeader>
                <CardContent>
                  <AiAnalyzer code={code} />
                </CardContent>
              </Card>
              {/* This div makes the chatbot take remaining space */}
              <div className="flex-grow flex flex-col"> 
                <PracticeChatbot currentCode={code} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
