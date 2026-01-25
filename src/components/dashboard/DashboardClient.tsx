'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building, PlusCircle, AlertTriangle, UploadCloud, CheckCircle } from "lucide-react"

const companies = [
  { 
    name: 'CorpNet Inc', 
    service: 'Registered Agent Service', 
    details: 'Order #2026-001: Annual Report Filing - Due: Jan 31, 2026',
    icon: <Building className="h-6 w-6 text-muted-foreground" />
  },
  { 
    name: 'Sheiik & Sons LLC', 
    service: 'Formation Service', 
    details: 'Order #2026-001: New LLC Forran (TX) Status: Pending State Approval',
    icon: <Building className="h-6 w-6 text-muted-foreground" />
  },
  { 
    name: 'Sheiik & Sons LLC', 
    service: 'Formation Service', 
    detailsLine1: 'Order: Approved,',
    detailsLine2: 'Status: Next step: Operating Agreement',
    icon: <Building className="h-6 w-6 text-muted-foreground" />
  },
];

const alerts = [
  { text: 'Annual Report due for CorpNet Inc on Jan 31st', icon: <AlertTriangle className="h-5 w-5 text-destructive" />, complete: true },
  { text: 'Payroll Tax Registration pending for 2', icon: <AlertTriangle className="h-5 w-5 text-yellow-500" />, complete: false },
  { text: 'New Terms of Service updated - Review required', icon: <PlusCircle className="h-5 w-5 text-primary" />, complete: false },
];

export function DashboardClient() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold font-headline">Welcome to your CorpNet dashboard!</h1>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold">Total Companies: 2</CardTitle>
                        <CardDescription>Manage your entities</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Button className="w-full"><PlusCircle className="mr-2 h-4 w-4"/>Add Company</Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="text-lg font-semibold">Total Orders: 3</CardTitle>
                        <CardDescription>3 orders in progress</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-5xl font-bold">3</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="text-lg font-semibold">Total Alerts: 5</CardTitle>
                        <CardDescription>5 alerts need attention</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-5xl font-bold">5</p>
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
                            <div key={index} className="flex items-start gap-4">
                                {company.icon}
                                <div className="flex-1">
                                    <p className="font-semibold">{company.name}</p>
                                    <p className="text-sm text-muted-foreground">{company.service}</p>
                                </div>
                                <div className="text-sm text-muted-foreground text-right max-w-[50%]">
                                    {company.details && <p>{company.details}</p>}
                                    {company.detailsLine1 && <p>{company.detailsLine1}</p>}
                                    {company.detailsLine2 && <p>{company.detailsLine2}</p>}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Active Alerts</CardTitle>
                    </CardHeader>
                    <CardContent className="flex h-full flex-col justify-between">
                        <div className="space-y-4">
                            {alerts.map((alert, index) => (
                               <div key={index} className="flex items-center gap-4">
                                   {alert.icon}
                                   <p className="flex-1 text-sm">{alert.text}</p>
                                   {alert.complete && <CheckCircle className="h-5 w-5 text-green-500" />}
                               </div>
                            ))}
                        </div>
                        <Button className="mt-4 w-full">View Details</Button>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardContent className="flex items-center gap-6 p-6">
                    <UploadCloud className="h-10 w-10 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="font-semibold">Upload New Document</p>
                      <p className="text-sm text-muted-foreground">(PDF, DOCX)</p>
                    </div>
                    <Button variant="outline">Browse Files</Button>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="flex items-center gap-4 p-6">
                    <CheckCircle className="h-8 w-8 text-primary" />
                    <CardTitle className="text-base font-medium text-foreground/80">100% satisfaction guaranteed</CardTitle>
                </CardContent>
            </Card>
        </div>
    )
}
