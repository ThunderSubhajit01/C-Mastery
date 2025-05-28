'use client';

import { useState, useTransition } from 'react';
import { analyzeCCode, type AnalyzeCCodeOutput } from '@/ai/flows/analyze-c-code';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, CheckCircle, Zap, Palette, AlertTriangle, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AiAnalyzerProps {
  code: string;
}

export function AiAnalyzer({ code }: AiAnalyzerProps) {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeCCodeOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleAnalyzeCode = async () => {
    if (!code.trim()) {
      toast({
        title: "Empty Code",
        description: "Please write some C code to analyze.",
        variant: "destructive",
      });
      return;
    }
    
    startTransition(async () => {
      setError(null);
      setAnalysisResult(null);
      try {
        const result = await analyzeCCode({ code });
        setAnalysisResult(result);
        toast({
          title: "Analysis Complete",
          description: "AI feedback is ready.",
        });
      } catch (err) {
        console.error("AI Analysis Error:", err);
        setError(err instanceof Error ? err.message : "An unknown error occurred during analysis.");
        toast({
          title: "Analysis Failed",
          description: "Could not analyze the code. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="space-y-4">
      <Button onClick={handleAnalyzeCode} disabled={isPending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
        Analyze Code with AI
      </Button>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {analysisResult && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Correctness</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{analysisResult.correctness}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><Zap className="mr-2 h-5 w-5 text-blue-500" /> Efficiency</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{analysisResult.efficiency}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><Palette className="mr-2 h-5 w-5 text-purple-500" /> Style</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{analysisResult.style}</p>
            </CardContent>
          </Card>
          <Card className="border-accent">
            <CardHeader>
              <CardTitle className="flex items-center text-accent"><Lightbulb className="mr-2 h-5 w-5" /> Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{analysisResult.suggestions}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
