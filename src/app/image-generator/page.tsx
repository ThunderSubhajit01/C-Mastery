
'use client';

import type { Metadata } from 'next';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Image as ImageIcon, AlertTriangle, Loader2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { generateImage, type GenerateImageInput, type GenerateImageOutput } from '@/ai/flows/generate-image-flow';
import { useToast } from '@/hooks/use-toast';

// export const metadata: Metadata = { // Cannot export metadata from client component
//   title: 'AI Image Generator',
//   description: 'Generate unique images from text prompts using AI.',
// };

export default function ImageGeneratorPage() {
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      toast({
        title: 'Empty Prompt',
        description: 'Please enter a prompt to generate an image.',
        variant: 'destructive',
      });
      return;
    }

    startTransition(async () => {
      setError(null);
      setGeneratedImage(null);
      try {
        const result: GenerateImageOutput = await generateImage({ prompt });
        setGeneratedImage(result.imageDataUri);
        toast({
          title: 'Image Generated!',
          description: 'Your image is ready.',
        });
      } catch (err) {
        console.error('Image Generation Error:', err);
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during image generation.';
        setError(errorMessage);
        toast({
          title: 'Image Generation Failed',
          description: errorMessage.length > 100 ? 'Could not generate the image. Please try again.' : errorMessage,
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <div className="container mx-auto py-8 space-y-8">
      <Card className="shadow-xl rounded-xl">
        <CardHeader className="bg-primary text-primary-foreground p-6 rounded-t-xl">
          <CardTitle className="text-3xl font-bold flex items-center">
            <Sparkles className="mr-3 h-8 w-8" /> AI Image Generator
          </CardTitle>
          <CardDescription className="text-lg text-primary-foreground/90">
            Bring your ideas to life! Describe an image, and our AI will generate it for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <label htmlFor="prompt-input" className="text-sm font-medium text-foreground">
              Enter your image prompt:
            </label>
            <Input
              id="prompt-input"
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A futuristic cityscape at sunset, cyberpunk style"
              className="text-base"
              disabled={isPending}
            />
          </div>
          <Button onClick={handleGenerateImage} disabled={isPending} size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            {isPending ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <ImageIcon className="mr-2 h-5 w-5" />
            )}
            Generate Image
          </Button>

          {error && (
            <Alert variant="destructive" className="mt-6">
              <AlertTriangle className="h-5 w-5" />
              <AlertTitle>Generation Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {generatedImage && (
            <Card className="mt-6 border-2 border-accent shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl text-accent">Generated Image</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center items-center p-4">
                <Image
                  src={generatedImage}
                  alt={prompt || 'Generated AI image'}
                  width={512} // Adjust as needed, but large images can be slow
                  height={512} // Adjust as needed
                  className="rounded-md border"
                  priority={true} // Since it's the main content after generation
                />
              </CardContent>
            </Card>
          )}
          {isPending && !generatedImage && !error && (
             <div className="mt-6 flex flex-col items-center justify-center text-muted-foreground space-y-2">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="text-lg">Generating your masterpiece...</p>
                <p className="text-sm">This might take a few moments.</p>
            </div>
          )}

        </CardContent>
        <CardFooter className="p-6 text-xs text-muted-foreground">
          <p>Note: Image generation can take some time. Generated images are experimental. Please ensure your prompts adhere to safety guidelines.</p>
        </CardFooter>
      </Card>
    </div>
  );
}
