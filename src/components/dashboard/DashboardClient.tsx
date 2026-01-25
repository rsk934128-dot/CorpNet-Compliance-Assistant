'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building, PlusCircle, AlertTriangle, UploadCloud, BellRing, CheckCircle2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

const companies = [
  { 
    name: 'CorpNet Inc', 
    service: 'Registered Agent Service', 
    details: 'Order #2026-001: Annual Report Filing - Due: Jan 31, 2026',
    icon: <Building className="h-8 w-8 text-muted-foreground" />
  },
  { 
    name: 'Sheiik & Sons LLC', 
    service: 'Formation Service', 
    details: 'Order #2026-001: New LLC Forran (TX) Status: Pending State Approval',
    icon: <Building className="h-8 w-8 text-muted-foreground" />
  },
  { 
    name: 'Sheiik & Sons LLC', 
    service: 'Formation Service', 
    details: 'Order: Approved, Status: Next step: Operating Agreement',
    icon: <Building className="h-8 w-8 text-muted-foreground" />
  },
];

const alerts = [
  { text: 'Annual Report due for CorpNet on Jan 31st - 5 Days Left!', icon: <BellRing className="h-5 w-5 text-destructive" /> },
  { text: 'Payroll Tax Registration pending for 2', icon: <AlertTriangle className="h-5 w-5 text-yellow-500" /> },
  { text: 'New Terms of Service updated - Review required', icon: <PlusCircle className="h-5 w-5 text-primary" /> },
];

export function DashboardClient() {
    return (
        <div className="space-y-6">
            <Alert variant="destructive" className="bg-destructive text-destructive-foreground">
                <AlertTriangle className="h-6 w-6 text-destructive-foreground" />
                <div>
                    <AlertTitle className="font-bold">HIGH PRIORITY: Annual Report for is due in 5 days.</AlertTitle>
                    <AlertDescription className="text-destructive-foreground/90">
                        Take action now.
                    </AlertDescription>
                </div>
            </Alert>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="shadow-md">
                    <CardHeader>
                        <CardTitle className="text-lg">Total Companies: 2</CardTitle>
                        <CardDescription>dashboard!</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Button className="w-full"><PlusCircle className="mr-2 h-4 w-4"/>Add Company</Button>
                    </CardContent>
                </Card>
                <Card className="shadow-md">
                    <CardHeader>
                        <CardTitle className="text-lg">Total Orders: 3</CardTitle>
                        <CardDescription>Open orders</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-5xl font-bold">3</p>
                    </CardContent>
                </Card>
                <Card className="shadow-md">
                    <CardHeader>
                        <CardTitle className="text-lg">Total Alerts: 5</CardTitle>
                        <CardDescription>Action required</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-5xl font-bold">5</p>
                    </CardContent>
                </Card>
            </div>
            
            <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                <Card className="xl:col-span-2 shadow-md">
                    <CardHeader>
                        <CardTitle>Companies</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {companies.map((company, index) => (
                            <div key={index} className="flex items-start gap-4">
                                {company.icon}
                                <div className="flex-1">
                                    <p className="font-semibold">{company.name}</p>
                                    <p className="text-sm text-muted-foreground">{company.service}</p>
                                </div>
                                <div className="text-sm text-right text-muted-foreground">
                                    <p>{company.details}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <Card className="shadow-md">
                    <CardHeader>
                        <CardTitle>Active Alerts</CardTitle>
                    </CardHeader>
                    <CardContent className="flex h-full flex-col justify-between">
                        <div className="space-y-4">
                            {alerts.map((alert, index) => (
                               <div key={index} className="flex items-center gap-4">
                                   {alert.icon}
                                   <p className="flex-1 text-sm">{alert.text}</p>
                               </div>
                            ))}
                        </div>
                        <Button className="mt-6 w-full">View Details</Button>
                    </CardContent>
                </Card>
            </div>

            <Card className="shadow-md">
                <CardHeader>
                    <CardTitle>Document Management</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row items-center gap-6 p-6">
                    <UploadCloud className="h-10 w-10 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="font-semibold">Upload New Document</p>
                      <p className="text-sm text-muted-foreground">(PDF, DOCX)</p>
                    </div>
                    <Button variant="outline" className="w-full sm:w-auto">Browse Files</Button>
                </CardContent>
            </Card>

            <Card className="shadow-md">
                <CardContent className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                    <div className="p-2 bg-green-100 rounded-full">
                        <CheckCircle2 className="h-6 w-6 text-green-600" />
                    </div>
                    <CardTitle className="text-base font-medium text-foreground/80">100% satisfaction guaranteed</CardTitle>
                </CardContent>
            </Card>
        </div>
    )
}
