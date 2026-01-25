'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building, PlusCircle, User, AlertTriangle, UploadCloud, CheckCircle } from "lucide-react"
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

const companies = [
  { 
    name: 'CorpNet Inc', 
    service: 'Registered Agent Service', 
    details: 'Order #2026-001: Annual Report Filing - Due: Jan 31, 2026',
    icon: <Building className="h-8 w-8 text-red-500" />
  },
  { 
    name: 'Sheiik & Sons LLC', 
    service: 'Formation Service', 
    details: 'Order #2026-001: New LLC Formation (TX) Status: Pending State Approval',
    icon: <Building className="h-8 w-8 text-blue-500" />
  },
  { 
    name: 'Sheiik & Sons LLC', 
    service: 'Formation Service', 
    details: 'Order #2026-15: Registering Service (CA) Next Billing: Oct 1, 2026',
    icon: <Building className="h-8 w-8 text-yellow-500" />
  },
];

const alerts = [
  { text: 'Annual Report due for CorpNet Inc on Jan 31st', icon: <AlertTriangle className="h-5 w-5 text-destructive" /> },
  { text: 'Payroll Tax Registration pending for 3', icon: <AlertTriangle className="h-5 w-5 text-yellow-500" /> },
  { text: 'New Terms of Service updated - Review required', icon: <PlusCircle className="h-5 w-5 text-primary" /> },
];

export function DashboardClient() {
    const { user } = useUser();
    const auth = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        if (!auth) return;
        await signOut(auth);
        router.push('/login');
    };

    return (
        <div className="space-y-6">
            <header className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-headline tracking-tight">Welcome to your CorpNet dashboard!</h1>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" className="flex items-center gap-2" onClick={() => router.push('/dashboard/profile')}>
                        <User className="h-5 w-5" />
                        <span>{user?.displayName}</span>
                    </Button>
                    <Button variant="link" onClick={handleLogout}>Logout</Button>
                </div>
            </header>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <div className="space-y-1">
                            <CardTitle className="text-sm font-medium">Total Companies</CardTitle>
                            <p className="text-xs text-muted-foreground">2 currently active</p>
                        </div>
                        <Button size="sm"><PlusCircle className="mr-2 h-4 w-4"/>Add Company</Button>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-5xl font-bold">3</p>
                        <p className="text-xs text-muted-foreground">in progress</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-5xl font-bold">5</p>
                        <p className="text-xs text-muted-foreground">need attention</p>
                    </CardContent>
                </Card>
            </div>
            
            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Companies</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {companies.map((company, index) => (
                            <div key={index} className="flex items-center gap-4">
                                {company.icon}
                                <div className="flex-1">
                                    <p className="font-semibold">{company.name}</p>
                                    <p className="text-sm text-muted-foreground">{company.service}</p>
                                </div>
                                <p className="text-sm text-muted-foreground text-right flex-shrink-0 max-w-[50%]">{company.details}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Active Alerts</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col">
                        <div className="space-y-4 flex-grow">
                            {alerts.map((alert, index) => (
                               <div key={index} className="flex items-center gap-4">
                                   {alert.icon}
                                   <p className="flex-1 text-sm">{alert.text}</p>
                               </div>
                            ))}
                        </div>
                        <Button className="w-full mt-6">View Details</Button>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Document Management</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-6 rounded-lg border-2 border-dashed p-6">
                    <UploadCloud className="h-10 w-10 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="font-semibold">Upload New Document</p>
                      <p className="text-sm text-muted-foreground">(PDF, DOCX)</p>
                    </div>
                    <Button variant="outline">Browse Files</Button>
                </CardContent>
            </Card>

            <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                <CardContent className="flex items-center gap-4 p-6">
                    <CheckCircle className="h-8 w-8 text-green-500" />
                    <CardTitle className="text-base text-green-900 dark:text-green-200">100% satisfaction guaranteed</CardTitle>
                </CardContent>
            </Card>
        </div>
    )
}
