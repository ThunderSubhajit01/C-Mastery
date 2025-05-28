import { levels, getExamByLevelId } from '@/lib/data';
import { QuizView } from '@/components/core/QuizView';
import { notFound } from 'next/navigation';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

interface ExamPageProps {
  params: {
    levelSlug: string;
  };
}

export async function generateStaticParams() {
  return levels.map(level => ({
    levelSlug: level.slug,
  }));
}

export async function generateMetadata({ params }: ExamPageProps): Promise<Metadata> {
  const level = levels.find(l => l.slug === params.levelSlug);
  if (!level) return { title: 'Exam Not Found' };
  const exam = getExamByLevelId(level.id);
  return {
    title: exam ? exam.title : `Exam for ${level.title}`,
    description: `Test your knowledge for ${level.title}.`,
  };
}

export default function ExamPage({ params }: ExamPageProps) {
  const level = levels.find(l => l.slug === params.levelSlug);
  if (!level) {
    notFound();
  }
  const exam = getExamByLevelId(level.id);

  if (!exam) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center">
        <Alert variant="destructive" className="max-w-md">
          <AlertTriangle className="h-5 w-5" />
          <AlertTitle>Exam Not Available</AlertTitle>
          <AlertDescription>
            The exam for {level.title} is not yet available. Please check back later.
          </AlertDescription>
        </Alert>
        <Button asChild variant="link" className="mt-4">
          <Link href={`/learn/${level.slug}/${level.lessons[0].id}`}>Back to Learning</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <QuizView exam={exam} levelSlug={level.slug} />
    </div>
  );
}
