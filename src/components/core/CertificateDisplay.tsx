import { APP_NAME } from '@/lib/constants';
import { Card, CardContent } from '@/components/ui/card';
import { Award, CheckCircle, CalendarDays } from 'lucide-react';
import Image from 'next/image';

interface CertificateDisplayProps {
  levelTitle: string;
  userName?: string; // Optional, can be passed if user system exists
  dateIssued?: string; // Optional, can be generated
}

export function CertificateDisplay({
  levelTitle,
  userName = "Valued Learner",
  dateIssued,
}: CertificateDisplayProps) {
  const currentDate = dateIssued || new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-2xl rounded-xl overflow-hidden border-4 border-primary relative">
      <CardContent className="p-0">
        <div className="bg-gradient-to-br from-primary to-blue-700 text-primary-foreground p-8 md:p-12 relative">
           <Image 
              src="https://placehold.co/800x200.png" 
              alt="Certificate Background" 
              layout="fill"
              objectFit="cover"
              className="opacity-10 absolute inset-0 z-0"
              data-ai-hint="abstract pattern"
            />
          <div className="relative z-10 text-center space-y-4">
            <Award className="mx-auto h-20 w-20 md:h-24 md:w-24 text-accent" />
            <h1 className="text-3xl md:text-4xl font-bold">Certificate of Achievement</h1>
            <p className="text-lg md:text-xl opacity-90">This certificate is proudly presented to</p>
            <p className="text-4xl md:text-5xl font-extrabold text-accent py-2">{userName}</p>
            <p className="text-lg md:text-xl opacity-90">
              for successfully completing the course and passing the exam for
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold">{levelTitle}</h2>
          </div>
        </div>
        
        <div className="p-8 md:p-10 bg-background space-y-6 text-center">
          <div className="flex justify-center items-center text-muted-foreground">
            <CalendarDays className="mr-2 h-5 w-5" />
            <span>Date Issued: {currentDate}</span>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-around items-center mt-8 pt-6 border-t">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="font-semibold text-foreground">Verified Achievement</p>
                <p className="text-sm text-muted-foreground">{APP_NAME} Learning Platform</p>
              </div>
            </div>
             <Image 
              src="https://placehold.co/150x60.png" 
              alt="C-Mastery Logo" 
              width={150} 
              height={60} 
              className="mt-4 sm:mt-0"
              data-ai-hint="logo c programming"
            />
          </div>
           <p className="text-xs text-muted-foreground mt-8">
            This certificate acknowledges the recipient's dedication and proficiency in the specified C programming level.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
