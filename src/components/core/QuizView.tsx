'use client';

import type { Exam, QuizQuestion } from '@/lib/types';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, CheckCircle, ChevronLeft, ChevronRight, TimerIcon } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

interface QuizViewProps {
  exam: Exam;
  levelSlug: string;
}

export function QuizView({ exam, levelSlug }: QuizViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(exam.durationMinutes * 60);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    if (showResults) return;
    if (timeLeft <= 0) {
      handleSubmitQuiz();
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showResults]);

  const currentQuestion = exam.questions[currentQuestionIndex];

  const handleAnswerSelect = (questionId: string, optionId: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < exam.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmitQuiz = () => {
    let correctAnswers = 0;
    exam.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctOptionId) {
        correctAnswers++;
      }
    });
    const calculatedScore = (correctAnswers / exam.questions.length) * 100;
    setScore(calculatedScore);
    setShowResults(true);
    setTimeLeft(0); // Stop timer explicitly

    if (calculatedScore >= exam.passPercentage) {
       toast({
        title: "Congratulations!",
        description: `You passed the exam with a score of ${calculatedScore.toFixed(0)}%.`,
        duration: 5000,
      });
    } else {
       toast({
        title: "Try Again!",
        description: `Your score is ${calculatedScore.toFixed(0)}%. Keep practicing!`,
        variant: "destructive",
        duration: 5000,
      });
    }
  };

  if (showResults) {
    const isPassed = score >= exam.passPercentage;
    return (
      <Card className="w-full max-w-2xl mx-auto shadow-xl rounded-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">{isPassed ? "Congratulations!" : "Exam Results"}</CardTitle>
          <CardDescription className="text-lg">
            You scored {score.toFixed(0)}%
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {isPassed ? (
            <div className="text-center text-green-600">
              <CheckCircle className="mx-auto h-16 w-16 mb-4" />
              <p className="text-xl font-semibold">You have successfully passed the {exam.title}!</p>
              <Button asChild className="mt-6">
                <Link href={`/exams/certificate/${levelSlug}`}>View Your Certificate</Link>
              </Button>
            </div>
          ) : (
            <div className="text-center text-destructive">
              <AlertCircle className="mx-auto h-16 w-16 mb-4" />
              <p className="text-xl font-semibold">Unfortunately, you did not pass this time.</p>
              <p>You needed {exam.passPercentage}% to pass. Keep practicing and try again!</p>
            </div>
          )}
          <div className="mt-6 pt-6 border-t">
             <h3 className="text-xl font-semibold mb-3 text-center">Answer Review</h3>
             {exam.questions.map((q, idx) => (
               <div key={q.id} className={`p-3 rounded-md mb-2 ${selectedAnswers[q.id] === q.correctOptionId ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}`}>
                 <p className="font-medium">Q{idx+1}: {q.questionText}</p>
                 <p className="text-sm">Your answer: {q.options.find(opt => opt.id === selectedAnswers[q.id])?.text || 'Not answered'}</p>
                 <p className="text-sm">Correct answer: {q.options.find(opt => opt.id === q.correctOptionId)?.text}</p>
                 {q.explanation && selectedAnswers[q.id] !== q.correctOptionId && (
                    <p className="text-xs mt-1 text-muted-foreground italic">Explanation: {q.explanation}</p>
                 )}
               </div>
             ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Button asChild variant="outline">
            <Link href={`/learn/${levelSlug}/${exam.questions[0].id}`}>Back to Learning</Link>
          </Button>
        </CardFooter>
      </Card>
    );
  }

  const progress = ((currentQuestionIndex + 1) / exam.questions.length) * 100;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl rounded-xl">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold text-primary">{exam.title}</CardTitle>
        <div className="flex justify-between items-center text-sm text-muted-foreground mt-2">
          <span>Question {currentQuestionIndex + 1} of {exam.questions.length}</span>
          <span className="flex items-center"><TimerIcon className="mr-1 h-4 w-4" /> {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
        </div>
        <Progress value={progress} className="w-full mt-2 h-2" />
      </CardHeader>
      <CardContent className="space-y-6 py-6">
        <h3 className="text-lg font-medium leading-relaxed">{currentQuestion.questionText}</h3>
        <RadioGroup
          value={selectedAnswers[currentQuestion.id] || ''}
          onValueChange={(value) => handleAnswerSelect(currentQuestion.id, value)}
          className="space-y-3"
        >
          {currentQuestion.options.map((option) => (
            <div key={option.id} className="flex items-center space-x-3 p-3 border rounded-md hover:bg-muted/50 transition-colors">
              <RadioGroupItem value={option.id} id={option.id} />
              <Label htmlFor={option.id} className="flex-1 cursor-pointer text-base">
                {option.text}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={handlePrevQuestion} disabled={currentQuestionIndex === 0}>
          <ChevronLeft className="mr-2 h-4 w-4" /> Previous
        </Button>
        {currentQuestionIndex === exam.questions.length - 1 ? (
          <Button onClick={handleSubmitQuiz} className="bg-green-600 hover:bg-green-700">
            Submit Quiz <CheckCircle className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleNextQuestion}>
            Next <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
