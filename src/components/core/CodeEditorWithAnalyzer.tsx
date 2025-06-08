
'use client';

// This component combines a C code editor (Textarea) and the AiAnalyzer.
// For the PracticePad page (/src/app/practice/page.tsx), this component's
// functionality (Textarea for code and AiAnalyzer) has been integrated directly
// into the PracticePad page layout. This was done to allow the PracticePad page
// to manage the 'code' state centrally and share it with both the AiAnalyzer
// and the PracticeChatbot component.
//
// This CodeEditorWithAnalyzer component can still be used elsewhere in the application
// if a combined editor+analyzer without the chatbot is needed.

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { AiAnalyzer } from './AiAnalyzer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Code2 } from 'lucide-react';

interface CodeEditorWithAnalyzerProps {
  initialCode?: string;
  height?: string;
}

export function CodeEditorWithAnalyzer({ initialCode = '', height = '300px' }: CodeEditorWithAnalyzerProps) {
  const [code, setCode] = useState(initialCode);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="shadow-lg rounded-xl">
        <CardHeader>
          <CardTitle className="flex items-center text-xl">
            <Code2 className="mr-2 h-5 w-5 text-green-700" /> Your C Code
          </CardTitle>
          <CardDescription>Type your C code below and get AI-powered feedback.</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Start typing your C code here..."
            className="font-mono min-h-[200px] text-sm bg-background border-input"
            style={{ height }}
            aria-label="C Code Editor"
          />
        </CardContent>
      </Card>
      
      <Card className="shadow-lg rounded-xl">
        <CardHeader>
          <CardTitle className="text-xl">AI Analysis</CardTitle>
          <CardDescription>Get insights on correctness, efficiency, and style.</CardDescription>
        </CardHeader>
        <CardContent>
          <AiAnalyzer code={code} />
        </CardContent>
      </Card>
    </div>
  );
}
