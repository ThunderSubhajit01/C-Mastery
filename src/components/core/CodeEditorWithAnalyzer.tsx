
'use client';

// This component is no longer used directly by PracticePage.
// Its functionality has been integrated into PracticePage.tsx
// to allow PracticePage to manage the 'code' state and share it
// with the new PracticeChatbot component.
// This file can be kept for reference or if it's used elsewhere,
// or it can be deleted if PracticePage is the only consumer.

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
            className="font-mono min-h-[200px] text-sm bg-background"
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

