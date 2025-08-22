
'use client';

import { useState, useRef, type ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Flame, LayoutTemplate, Lightbulb, ScanLine, Upload, FileText } from 'lucide-react';
import { SuggestionTab } from '@/components/features/suggestion-tab';
import { AtsScoreTab } from '@/components/features/ats-score-tab';
import { TemplatesTab } from '@/components/features/templates-tab';
import { RoastTab } from '@/components/features/roast-tab';

export function MainPage() {
  const [resumeText, setResumeText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setResumeText(text);
      };
      reader.readAsText(file);
    }
    // Reset file input to allow re-uploading the same file
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <div className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold">ResumePilot</h1>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto grid max-w-6xl gap-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Supercharge Your Resume with AI
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Get instant feedback, ATS analysis, and even a roast of your resume to land your dream job.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Your Resume</CardTitle>
              <CardDescription>
                Paste your resume content below or upload a .txt file to get started.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <Textarea
                  placeholder="Paste your resume here..."
                  className="min-h-[300px] resize-y text-sm"
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                />
                <div className="flex justify-end">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".txt"
                  />
                  <Button onClick={handleUploadClick}>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload .txt File
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="suggestion" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
              <TabsTrigger value="suggestion">
                <Lightbulb className="mr-2 h-4 w-4" /> Suggestions
              </TabsTrigger>
              <TabsTrigger value="ats">
                <ScanLine className="mr-2 h-4 w-4" /> ATS Score
              </TabsTrigger>
              <TabsTrigger value="templates">
                <LayoutTemplate className="mr-2 h-4 w-4" /> Templates
              </TabsTrigger>
              <TabsTrigger value="roast">
                <Flame className="mr-2 h-4 w-4" /> Roast
              </TabsTrigger>
            </TabsList>
            <TabsContent value="suggestion" className="mt-6">
              <SuggestionTab resumeText={resumeText} />
            </TabsContent>
            <TabsContent value="ats" className="mt-6">
              <AtsScoreTab resumeText={resumeText} />
            </TabsContent>
            <TabsContent value="templates" className="mt-6">
              <TemplatesTab />
            </TabsContent>
            <TabsContent value="roast" className="mt-6">
              <RoastTab resumeText={resumeText} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <footer className="mt-auto border-t py-4">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>Built with ResumePilot | Your AI Co-pilot for Career Success</p>
        </div>
      </footer>
    </div>
  );
}
