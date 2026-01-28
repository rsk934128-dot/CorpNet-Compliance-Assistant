'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking, WithId } from "@/firebase";
import { collectionGroup, query, where, doc } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";

// This interface must match the structure of your ComplianceObligation entity in Firestore
interface ComplianceObligation {
    description: string;
    dueDate: { seconds: number, nanoseconds: number } | null; // Firestore timestamp
    source: string;
    status: 'To Do' | 'In Progress' | 'Completed';
    documentId: string;
    companyId: string;
    userId: string;
}

export function ComplianceClient() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const obligationsQuery = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return query(
            collectionGroup(firestore, 'complianceObligations'),
            where('userId', '==', user.uid)
        );
    }, [user, firestore]);

    const { data: obligations, isLoading: isLoadingObligations } = useCollection<ComplianceObligation>(obligationsQuery);

    const toggleObligationStatus = (obligation: WithId<ComplianceObligation>) => {
        if (!firestore) return;
        
        const newStatus = obligation.status === 'Completed' ? 'To Do' : 'Completed';
        const docRef = doc(firestore, 'users', obligation.userId, 'companies', obligation.companyId, 'documents', obligation.documentId, 'complianceObligations', obligation.id);
        
        updateDocumentNonBlocking(docRef, { status: newStatus });
    };

    const isLoading = isUserLoading || isLoadingObligations;

    return (
        <Card>
            <CardHeader>
                <CardTitle>All Compliance Tasks</CardTitle>
                <CardDescription>This is a centralized list of all compliance tasks identified across all your documents.</CardDescription>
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
                            ) : obligations && obligations.length > 0 ? (
                                obligations.map((obligation) => (
                                    <TableRow key={obligation.id} data-state={obligation.status === 'Completed' ? 'completed' : ''} className="data-[state=completed]:bg-green-100/50 dark:data-[state=completed]:bg-green-900/20">
                                        <TableCell>
                                            <Checkbox 
                                                checked={obligation.status === 'Completed'} 
                                                onCheckedChange={() => toggleObligationStatus(obligation)} 
                                            />
                                        </TableCell>
                                        <TableCell>{obligation.description}</TableCell>
                                        <TableCell>
                                            {obligation.dueDate ? (
                                                <Badge variant={new Date(obligation.dueDate.seconds * 1000) < new Date() ? 'destructive' : 'outline'}>
                                                    {new Date(obligation.dueDate.seconds * 1000).toLocaleDateString()}
                                                </Badge>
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
                                        No compliance tasks found. Analyze a document to get started.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
