
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getResumeSuggestions, type ResumeSuggestionOutput } from '@/ai/flows/resume-suggestion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Lightbulb } from 'lucide-react';

interface SuggestionTabProps {
  resumeText: string;
}

export function SuggestionTab({ resumeText }: SuggestionTabProps) {
  const [suggestions, setSuggestions] = useState<ResumeSuggestionOutput['suggestions'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    if (!resumeText.trim()) {
      toast({
        title: 'Resume is empty',
        description: 'Please paste your resume content before getting suggestions.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setSuggestions(null);
    try {
      const result = await getResumeSuggestions({ resumeContent: resumeText });
      setSuggestions(result.suggestions);
    } catch (error) {
      console.error('Error getting resume suggestions:', error);
      toast({
        title: 'An error occurred',
        description: 'Failed to get resume suggestions. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Resume Suggestions</CardTitle>
        <CardDescription>
          Get AI-powered suggestions to improve each section of your resume. Click the button below to start.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleGetSuggestions} disabled={isLoading}>
          {isLoading ? 'Generating...' : 'Get Suggestions'}
        </Button>

        {isLoading && (
          <div className="space-y-4 pt-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        )}

        {suggestions && (
          <div className="pt-4">
            <h3 className="mb-4 text-xl font-semibold">Improvement Areas</h3>
            <Accordion type="single" collapsible className="w-full">
              {Object.entries(suggestions).map(([section, suggestion]) => (
                <AccordionItem value={section} key={section}>
                  <AccordionTrigger className="text-lg font-medium hover:no-underline">{section}</AccordionTrigger>
                  <AccordionContent className="prose prose-sm max-w-none text-muted-foreground">
                    <div className="flex items-start gap-3 rounded-lg border bg-muted/50 p-4">
                      <Lightbulb className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                      <p className="m-0">{suggestion}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
