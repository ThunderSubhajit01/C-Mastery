import { codeExamples, levels } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BookCopy, Code2 } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Code Examples',
  description: 'Browse through various C programming code examples to understand concepts better.',
};

export default function ExamplesPage() {
  return (
    <div className="space-y-8">
      <Card className="bg-primary text-primary-foreground shadow-lg rounded-xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold flex items-center">
            <BookCopy className="mr-3 h-8 w-8" /> Code Examples
          </CardTitle>
          <CardDescription className="text-lg text-primary-foreground/80">
            Explore practical C code snippets for various concepts. Each example comes with an explanation.
          </CardDescription>
        </CardHeader>
      </Card>

      {levels.map(level => {
        const examplesForLevel = codeExamples.filter(ex => ex.levelId === level.id);
        if (examplesForLevel.length === 0) return null;

        return (
          <section key={level.id} className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">{level.title} Examples</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {examplesForLevel.map((example) => (
                <Card key={example.id} className="hover:shadow-lg transition-shadow duration-300 rounded-lg">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-primary flex items-center">
                      <Code2 className="mr-2 h-5 w-5" /> {example.title}
                    </CardTitle>
                    <CardDescription className="text-sm">{example.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <pre className="bg-muted p-3 rounded-md overflow-x-auto max-h-60">
                      <code className="font-mono text-xs text-muted-foreground">{example.code}</code>
                    </pre>
                  </CardContent>
                  {/* Optional: Link to a dedicated example page if needed
                  <CardFooter>
                    <Button asChild variant="link" className="p-0 h-auto">
                      <Link href={`/examples/${example.id}`}>View Details</Link>
                    </Button>
                  </CardFooter>
                  */}
                </Card>
              ))}
            </div>
          </section>
        );
      })}
       {codeExamples.length === 0 && (
        <p className="text-center text-muted-foreground py-10">No code examples available yet. Check back soon!</p>
      )}
    </div>
  );
}
