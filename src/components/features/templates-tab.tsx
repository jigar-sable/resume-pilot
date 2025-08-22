
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const templates = [
  {
    name: 'Modern Deedy',
    description: 'A clean, modern, one-column resume template perfect for professionals in any field. Easy to read and customize.',
    imageUrl: 'https://i.ibb.co/tYHk1k2/deedy-resume-template.png',
    overleafUrl: 'https://www.overleaf.com/latex/templates/deedy-resume/bjvdpzfjwsvn',
    aiHint: 'resume modern'
  },
  {
    name: 'Awesome CV',
    description: 'A popular choice for academics and researchers. This template is highly structured and can accommodate extensive publications.',
    imageUrl: 'https://i.ibb.co/SNsL8hC/awesome-cv-template.png',
    overleafUrl: 'https://www.overleaf.com/latex/templates/awesome-cv/dfhdnnhwdevr',
    aiHint: 'resume academic'
  },
  {
    name: 'AltaCV',
    description: 'A beautiful and minimalist curriculum vitae template that is perfect for showcasing your skills and experience in a stylish way.',
    imageUrl: 'https://i.ibb.co/3sYG3S2/alta-cv-template.png',
    overleafUrl: 'https://www.overleaf.com/latex/templates/altacv/vpxwfdggrcws',
    aiHint: 'resume minimalist'
  },
  {
    name: 'Twenty Seconds',
    description: 'Designed to be scannable in under 20 seconds. This template uses a two-column layout to pack a lot of information neatly.',
    imageUrl: 'https://i.ibb.co/k2h4zXn/twenty-seconds-resume-template.png',
    overleafUrl: 'https://www.overleaf.com/latex/templates/twenty-seconds-resume-cv/prnptwctkghp',
    aiHint: 'resume scannable'
  },
];

export function TemplatesTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Popular Resume Templates</CardTitle>
        <CardDescription>
          Browse these popular LaTeX templates on Overleaf. Click on any template to view and start editing.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {templates.map((template) => (
            <Card key={template.name} className="flex flex-col overflow-hidden">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={template.imageUrl}
                  alt={`${template.name} template`}
                  layout="fill"
                  objectFit="cover"
                  className="bg-muted"
                  data-ai-hint={template.aiHint}
                />
              </div>
              <CardHeader>
                <CardTitle>{template.name}</CardTitle>
                <CardDescription className="line-clamp-3">{template.description}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button asChild className="w-full">
                  <a href={template.overleafUrl} target="_blank" rel="noopener noreferrer">
                    View on Overleaf
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
