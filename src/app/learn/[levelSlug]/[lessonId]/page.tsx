import { levels, getLessonById, getLevelById } from '@/lib/data';
import { LessonDisplay } from '@/components/core/LessonDisplay';
import { CodeEditorWithAnalyzer } from '@/components/core/CodeEditorWithAnalyzer';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Home } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface LessonPageProps {
  params: {
    levelSlug: string;
    lessonId: string;
  };
}

export async function generateStaticParams() {
  const paths: { levelSlug: string; lessonId: string }[] = [];
  levels.forEach(level => {
    level.lessons.forEach(lesson => {
      paths.push({ levelSlug: level.slug, lessonId: lesson.id });
    });
  });
  return paths;
}

export async function generateMetadata({ params }: LessonPageProps) {
  const level = levels.find(l => l.slug === params.levelSlug);
  if (!level) return { title: 'Lesson Not Found' };
  const lesson = level.lessons.find(l => l.id === params.lessonId);
  return {
    title: lesson ? `${lesson.title} | ${level.title}` : 'Lesson Not Found',
  };
}


export default function LessonPage({ params }: LessonPageProps) {
  const level = levels.find(l => l.slug === params.levelSlug);
  if (!level) {
    notFound();
  }
  const lesson = level.lessons.find(l => l.id === params.lessonId);

  if (!lesson) {
    notFound();
  }

  const currentLessonIndex = level.lessons.findIndex(l => l.id === lesson.id);
  const prevLesson = currentLessonIndex > 0 ? level.lessons[currentLessonIndex - 1] : null;
  const nextLesson = currentLessonIndex < level.lessons.length - 1 ? level.lessons[currentLessonIndex + 1] : null;

  return (
    <div className="space-y-8">
      <LessonDisplay lesson={lesson} />
      
      <Card className="mt-8 shadow-lg rounded-xl">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Try It Yourself!</h2>
          <CodeEditorWithAnalyzer initialCode={lesson.exampleCode || '// Start coding here...'} height="400px" />
        </CardContent>
      </Card>

      <nav className="mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-card rounded-lg shadow">
        {prevLesson ? (
          <Button asChild variant="outline">
            <Link href={`/learn/${level.slug}/${prevLesson.id}`}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Previous: {prevLesson.title}
            </Link>
          </Button>
        ) : <div className="w-1/3"></div>} {/* Placeholder for alignment */}
        
        <Button asChild variant="ghost">
          <Link href={`/learn/${level.slug}/${level.lessons[0].id}`}>
            <Home className="mr-2 h-4 w-4" /> Back to {level.title}
          </Link>
        </Button>

        {nextLesson ? (
          <Button asChild variant="default">
            <Link href={`/learn/${level.slug}/${nextLesson.id}`}>
              Next: {nextLesson.title} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        ) : (
           <Button asChild variant="default" className="bg-green-600 hover:bg-green-700">
            <Link href={`/exams/${level.slug}`}>
              Level Exam <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </nav>
    </div>
  );
}
