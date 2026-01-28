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
import { Input } from '@/components/ui/input';
import { AlertCircle, FileText, GanttChartSquare, Sparkles } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection, addDoc, getDocs, query, where, limit, serverTimestamp, doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

type Obligation = IdentifyComplianceObligationsOutput['obligations'][0] & { completed?: boolean };

export function AnalysisClient() {
    const [documentTitle, setDocumentTitle] = useState('');
    const [documentText, setDocumentText] = useState('');
    const [companyPractices, setCompanyPractices] = useState('');
    
    const [summary, setSummary] = useState('');
    const [obligations, setObligations] = useState<Obligation[]>([]);
    const [gapReport, setGapReport] = useState('');
    
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();
    const router = useRouter();

    const handleAnalyze = async () => {
        if (!documentTitle) {
            toast({ title: 'Error', description: 'Please provide a document title.', variant: 'destructive' });
            return;
        }
        if (!documentText) {
            toast({ title: 'Error', description: 'Please paste a document to analyze.', variant: 'destructive' });
            return;
        }
        if (!user || !firestore) {
            toast({ title: 'Error', description: 'You must be logged in to analyze documents.', variant: 'destructive' });
            return;
        }

        setIsLoading(true);
        setSummary('');
        setObligations([]);
        setGapReport('');

        try {
            // Step 1: Run AI analysis
            const [summaryResult, obligationsResult, gapResult] = await Promise.all([
              summarizeTermsAndConditions({ documentText }),
              identifyComplianceObligations({ documentText }),
              companyPractices ? analyzeComplianceGaps({ termsAndConditions: documentText, companyPractices }) : Promise.resolve(null)
            ]);

            if (summaryResult) setSummary(summaryResult.summary);
            if (obligationsResult) setObligations(obligationsResult.obligations.map(o => ({...o, completed: false})));
            if (gapResult) setGapReport(gapResult.gapAnalysisReport);

            // Step 2: Get or Create Company
            const companiesRef = collection(firestore, 'users', user.uid, 'companies');
            const q = query(companiesRef, limit(1));
            const companySnapshot = await getDocs(q);
            
            let companyId: string;
            if (companySnapshot.empty) {
                const newCompany = await addDoc(companiesRef, {
                    name: user.displayName ? `${user.displayName}'s Company` : 'My First Company',
                    entityType: 'Sole Proprietorship',
                    stateOfFormation: 'N/A',
                    userId: user.uid,
                });
                companyId = newCompany.id;
            } else {
                companyId = companySnapshot.docs[0].id;
            }

            // Step 3: Save Document
            const documentsRef = collection(firestore, 'users', user.uid, 'companies', companyId, 'documents');
            const newDoc = await addDoc(documentsRef, {
                title: documentTitle,
                textContent: documentText,
                companyId: companyId,
                userId: user.uid,
                uploadDate: serverTimestamp(),
            });

            // Step 4: Save Obligations
            if (obligationsResult?.obligations) {
                const obligationsRef = collection(firestore, 'users', user.uid, 'companies', companyId, 'documents', newDoc.id, 'complianceObligations');
                for (const ob of obligationsResult.obligations) {
                    addDocumentNonBlocking(obligationsRef, {
                        description: ob.action,
                        dueDate: ob.deadline ? new Date(ob.deadline) : null,
                        source: ob.source,
                        status: 'To Do',
                        documentId: newDoc.id,
                        companyId: companyId,
                        userId: user.uid,
                    });
                }
            }

            toast({
                title: 'Analysis Complete & Saved',
                description: 'View your new compliance tasks in the Compliance Tracker.',
                action: (
                    <Button variant="outline" size="sm" onClick={() => router.push('/dashboard/compliance')}>
                        Go to Tracker
                    </Button>
                )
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
                Give your document a title, then paste the text below. Our AI will summarize it, identify obligations, and save them to your tracker.
            </p>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                    <div>
                        <Label htmlFor="document-title">Document Title</Label>
                        <Input 
                            id="document-title"
                            placeholder="e.g., Vendor Agreement Q3"
                            value={documentTitle}
                            onChange={(e) => setDocumentTitle(e.target.value)}
                            className="mt-1"
                        />
                    </div>
                    <div>
                        <Label htmlFor="document-text">Legal Document Text</Label>
                        <Textarea 
                            id="document-text"
                            placeholder="Paste your document text here..."
                            value={documentText}
                            onChange={(e) => setDocumentText(e.target.value)}
                            className="h-48 mt-1"
                        />
                    </div>
                </div>
                <div>
                     <Label htmlFor="company-practices">Current Company Practices (Optional for Gap Analysis)</Label>
                    <Textarea
                        id="company-practices"
                        placeholder="Describe your current company practices..."
                        value={companyPractices}
                        onChange={(e) => setCompanyPractices(e.target.value)}
                        className="h-full mt-1"
                    />
                </div>
            </div>
            
            <Button onClick={handleAnalyze} disabled={isLoading} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                {isLoading ? 'Analyzing & Saving...' : <><Sparkles className="mr-2 h-4 w-4" /> Analyze with AI</>}
            </Button>
            
            <Tabs defaultValue="summary" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="summary"><FileText className="mr-2"/>Summary</TabsTrigger>
                    <TabsTrigger value="obligations"><GanttChartSquare className="mr-2"/>Identified Tasks</TabsTrigger>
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
                            <CardTitle>Identified Compliance Tasks</CardTitle>
                            <CardDescription>These tasks have been automatically added to your Compliance Tracker.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[60vh] w-full">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Action Required</TableHead>
                                            <TableHead>Deadline</TableHead>
                                            <TableHead>Source</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {isLoading ? (
                                            Array.from({ length: 3 }).map((_, i) => (
                                                <TableRow key={i}>
                                                    <TableCell><Skeleton className="h-4 w-full" /></TableCell>
                                                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                                                    <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                                                </TableRow>
                                            ))
                                        ) : obligations.length > 0 ? (
                                            obligations.map((obligation, index) => (
                                                <TableRow key={index}>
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
                                                <TableCell colSpan={3} className="h-24 text-center">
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
