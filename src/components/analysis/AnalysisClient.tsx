'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { summarizeTermsAndConditions } from '@/ai/flows/summarize-terms-and-conditions';
import { identifyComplianceObligations, type IdentifyComplianceObligationsOutput } from '@/ai/flows/identify-compliance-obligations';
import { analyzeComplianceGaps } from '@/ai/flows/analyze-compliance-gaps';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Label } from '@/components/ui/label';
import { AlertCircle, Bot, FileText, GanttChartSquare, Sparkles } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

type Obligation = IdentifyComplianceObligationsOutput['obligations'][0] & { completed?: boolean };

export function AnalysisClient() {
    const [documentText, setDocumentText] = useState('');
    const [companyPractices, setCompanyPractices] = useState('');
    
    const [summary, setSummary] = useState('');
    const [obligations, setObligations] = useState<Obligation[]>([]);
    const [gapReport, setGapReport] = useState('');
    
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleAnalyze = async () => {
        if (!documentText) {
            toast({
                title: 'Error',
                description: 'Please paste a document to analyze.',
                variant: 'destructive',
            });
            return;
        }

        setIsLoading(true);
        setSummary('');
        setObligations([]);
        setGapReport('');

        try {
            const promises = [
              summarizeTermsAndConditions({ documentText }),
              identifyComplianceObligations({ documentText })
            ];

            if (companyPractices) {
                promises.push(analyzeComplianceGaps({ termsAndConditions: documentText, companyPractices }));
            }

            const [summaryResult, obligationsResult, gapResult] = await Promise.all(promises);

            if (summaryResult) setSummary(summaryResult.summary);
            if (obligationsResult) setObligations(obligationsResult.obligations.map(o => ({...o, completed: false})));
            if (gapResult) setGapReport(gapResult.gapAnalysisReport);

            toast({
                title: 'Analysis Complete',
                description: 'The document has been successfully analyzed.',
            });
        } catch (error) {
            console.error(error);
            toast({
                title: 'Analysis Failed',
                description: 'An error occurred during analysis. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };
    
    const toggleObligation = (index: number) => {
        setObligations(prev => {
            const newObligations = [...prev];
            newObligations[index].completed = !newObligations[index].completed;
            return newObligations;
        });
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">Compliance Document Analysis</h1>
            <p className="text-muted-foreground">
                Paste your legal document and company practices below. Our AI will summarize the content, identify compliance obligations, and perform a gap analysis.
            </p>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="document-text">Legal Document (e.g., Terms & Conditions)</Label>
                    <Textarea 
                        id="document-text"
                        placeholder="Paste your document text here..."
                        value={documentText}
                        onChange={(e) => setDocumentText(e.target.value)}
                        className="h-48"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="company-practices">Current Company Practices (Optional)</Label>
                    <Textarea
                        id="company-practices"
                        placeholder="Describe your current company practices for gap analysis..."
                        value={companyPractices}
                        onChange={(e) => setCompanyPractices(e.target.value)}
                        className="h-48"
                    />
                </div>
            </div>
            
            <Button onClick={handleAnalyze} disabled={isLoading} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                {isLoading ? 'Analyzing...' : <><Sparkles className="mr-2 h-4 w-4" /> Analyze with AI</>}
            </Button>
            
            <Tabs defaultValue="summary" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="summary"><FileText className="mr-2"/>Summary</TabsTrigger>
                    <TabsTrigger value="obligations"><GanttChartSquare className="mr-2"/>Obligations</TabsTrigger>
                    <TabsTrigger value="gap-analysis"><AlertCircle className="mr-2"/>Gap Analysis</TabsTrigger>
                </TabsList>
                
                <TabsContent value="summary">
                    <Card>
                        <CardHeader>
                            <CardTitle>Document Summary</CardTitle>
                            <CardDescription>A concise AI-generated summary of the key points.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-3/4" />
                                </div>
                            ) : summary ? (
                                <p className="text-sm leading-relaxed">{summary}</p>
                            ) : (
                                <p className="text-sm text-muted-foreground">Run analysis to generate a summary.</p>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="obligations">
                    <Card>
                        <CardHeader>
                            <CardTitle>Compliance Obligations</CardTitle>
                            <CardDescription>Actionable obligations extracted from the document. Mark them as complete as you address them.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[60vh] w-full">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[50px]">Status</TableHead>
                                            <TableHead>Action Required</TableHead>
                                            <TableHead>Deadline</TableHead>
                                            <TableHead>Source</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {isLoading ? (
                                            Array.from({ length: 5 }).map((_, i) => (
                                                <TableRow key={i}>
                                                    <TableCell><Skeleton className="h-6 w-6 rounded" /></TableCell>
                                                    <TableCell><Skeleton className="h-4 w-full" /></TableCell>
                                                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                                                    <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                                                </TableRow>
                                            ))
                                        ) : obligations.length > 0 ? (
                                            obligations.map((obligation, index) => (
                                                <TableRow key={index} data-state={obligation.completed ? 'completed' : ''} className="data-[state=completed]:bg-green-100/50 dark:data-[state=completed]:bg-green-900/20">
                                                    <TableCell>
                                                        <Checkbox checked={obligation.completed} onCheckedChange={() => toggleObligation(index)} />
                                                    </TableCell>
                                                    <TableCell>{obligation.action}</TableCell>
                                                    <TableCell>
                                                        {obligation.deadline ? (
                                                            <Badge variant="destructive">{new Date(obligation.deadline).toLocaleDateString()}</Badge>
                                                        ) : (
                                                            <span className="text-muted-foreground">N/A</span>
                                                        )}
                                                    </TableCell>
                                                    <TableCell><Badge variant="secondary">{obligation.source}</Badge></TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={4} className="h-24 text-center">
                                                    No obligations identified or analysis not run yet.
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </TabsContent>
                
                <TabsContent value="gap-analysis">
                    <Card>
                        <CardHeader>
                            <CardTitle>Compliance Gap Analysis</CardTitle>
                            <CardDescription>AI-powered analysis of gaps between your company practices and the document's terms.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-3/4" />
                                </div>
                            ) : gapReport ? (
                                <div className="prose prose-sm dark:prose-invert max-w-none">
                                    <p className="whitespace-pre-wrap">{gapReport}</p>
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    {companyPractices ? "Run analysis to generate a gap report." : "Describe your company practices and run analysis to generate a gap report."}
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
