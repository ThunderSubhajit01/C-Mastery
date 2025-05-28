import { levels } from '@/lib/data';
import { CertificateDisplay } from '@/components/core/CertificateDisplay';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Download, Share2 } from 'lucide-react';

interface CertificatePageProps {
  params: {
    levelSlug: string;
  };
}

export async function generateStaticParams() {
  return levels.map(level => ({
    levelSlug: level.slug,
  }));
}

export async function generateMetadata({ params }: CertificatePageProps): Promise<Metadata> {
  const level = levels.find(l => l.slug === params.levelSlug);
  return {
    title: level ? `Certificate: ${level.title}` : 'Certificate Not Found',
    description: level ? `Your certificate for completing ${level.title}.` : '',
  };
}


export default function CertificatePage({ params }: CertificatePageProps) {
  const level = levels.find(l => l.slug === params.levelSlug);

  if (!level) {
    notFound();
  }

  // In a real app, you'd verify the user actually passed the exam for this level.
  // For this scaffold, we assume if they reach this page, they earned it.

  return (
    <div className="container mx-auto py-8 md:py-12 flex flex-col items-center space-y-8">
      <CertificateDisplay levelTitle={level.title} />
      <div className="flex flex-col sm:flex-row gap-4">
        <Button variant="outline" size="lg" disabled> {/* Print/Download logic would be custom */}
          <Download className="mr-2 h-5 w-5" /> Download Certificate
        </Button>
        <Button variant="outline" size="lg" disabled> {/* Sharing logic would be custom */}
          <Share2 className="mr-2 h-5 w-5" /> Share Certificate
        </Button>
      </div>
       <Button asChild variant="link">
          <Link href="/">Back to Dashboard</Link>
        </Button>
    </div>
  );
}
