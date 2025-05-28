import type { Lesson } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { CheckCircle, ListChecks } from 'lucide-react';

interface LessonDisplayProps {
  lesson: Lesson;
}

export function LessonDisplay({ lesson }: LessonDisplayProps) {
  return (
    <Card className="w-full shadow-lg rounded-xl">
      <CardHeader className="bg-card rounded-t-xl p-6">
        <CardTitle className="text-3xl font-bold text-primary">{lesson.title}</CardTitle>
        <CardDescription className="text-md text-muted-foreground">
          Estimated time: {lesson.estimatedTime}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="prose prose-lg max-w-none dark:prose-invert text-foreground/90">
          <p>{lesson.content}</p>
        </div>
        
        {lesson.objectives && lesson.objectives.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center text-primary">
              <ListChecks className="mr-2 h-5 w-5" />
              Learning Objectives
            </h3>
            <ul className="list-none space-y-2 pl-0">
              {lesson.objectives.map((objective, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 shrink-0" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {lesson.exampleCode && (
          <div>
            <h3 className="text-xl font-semibold mb-3 text-primary">Example Code</h3>
            <pre className="bg-muted p-4 rounded-md overflow-x-auto">
              <code className="font-mono text-sm text-muted-foreground">{lesson.exampleCode}</code>
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
