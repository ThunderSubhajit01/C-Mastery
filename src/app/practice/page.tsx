import { CodeEditorWithAnalyzer } from '@/components/core/CodeEditorWithAnalyzer';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Practice Pad',
  description: 'Hone your C programming skills in the Practice Pad. Write code and get instant AI feedback.',
};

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

  return (
    <div className="space-y-6">
      <Card className="shadow-xl rounded-xl">
        <CardHeader className="bg-primary text-primary-foreground rounded-t-xl p-6">
          <CardTitle className="text-3xl font-bold">Practice Pad</CardTitle>
          <CardDescription className="text-lg text-primary-foreground/80">
            Write, experiment, and analyze your C code. Get instant feedback from our AI assistant to improve your skills.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
           <CodeEditorWithAnalyzer initialCode={defaultPracticeCode} height="calc(100vh - 320px)" />
        </CardContent>
      </Card>
    </div>
  );
}
