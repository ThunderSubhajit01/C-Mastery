
import Link from 'next/link';
import { levels } from '@/lib/data';
import { APP_NAME } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, PencilLine } from 'lucide-react';
import Image from 'next/image';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="bg-gradient-to-r from-primary to-blue-700 text-primary-foreground p-8 md:p-12 rounded-xl shadow-xl">
        <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to {APP_NAME}!</h1>
            <p className="text-lg md:text-xl mb-6 opacity-90">
              Your journey to mastering C programming starts here. Explore guided lessons, practice coding, and test your knowledge.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href={`/learn/${levels[0].slug}/${levels[0].lessons[0].id}`}>
                  Start Learning <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-primary-foreground">
                <Link href="/practice">
                  Practice Pad <PencilLine className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            {/* New image for mobile view */}
            <div className="mt-8 md:hidden">
              <Image
                src="https://placehold.co/300x200.png"
                alt="Learn C Programming on mobile"
                width={300}
                height={200}
                className="rounded-lg shadow-md mx-auto"
                data-ai-hint="coding education"
              />
            </div>
          </div>
          <div className="hidden md:block">
            <Image
              src="https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=600&h=400&auto=format&fit=crop"
              alt="C Programming Abstract"
              width={600}
              height={400}
              className="rounded-lg shadow-md"
              data-ai-hint="programming keyboard"
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-semibold mb-6 text-foreground">Learning Levels</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {levels.map((level) => (
            <Card key={level.id} className="hover:shadow-xl transition-shadow duration-300 rounded-lg">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  {level.icon ? <level.icon className="h-8 w-8 text-primary" /> : <BookOpen className="h-8 w-8 text-primary" />}
                  <CardTitle className="text-2xl font-bold">{level.title}</CardTitle>
                </div>
                <CardDescription className="text-sm min-h-[40px]">{level.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {level.lessons.length} lessons
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={`/learn/${level.slug}/${level.lessons[0].id}`}>
                    Explore Level <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
