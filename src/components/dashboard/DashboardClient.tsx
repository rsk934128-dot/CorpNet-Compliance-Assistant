'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building, ShoppingCart, Bell, PlusCircle } from "lucide-react"

export function DashboardClient() {
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold font-headline tracking-tight">Welcome To Your CorpNet Dashboard!</h1>
                <p className="text-muted-foreground">Your central hub for corporate compliance.</p>
            </header>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Companies</CardTitle>
                        <Building className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0</div>
                        <p className="text-xs text-muted-foreground">No companies added yet</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                        <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0</div>
                        <p className="text-xs text-muted-foreground">No orders placed yet</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
                        <Bell className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0</div>
                        <p className="text-xs text-muted-foreground">No upcoming compliance alerts</p>
                    </CardContent>
                </Card>
            </div>
            
            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Companies</CardTitle>
                        <CardDescription>Manage your business entities.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center space-y-4 py-16">
                        <p className="text-muted-foreground">No data available</p>
                        <Button variant="outline">
                            <PlusCircle className="mr-2 h-4 w-4" /> Click here to add Companies
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Orders</CardTitle>
                        <CardDescription>Track your service orders.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center space-y-4 py-16">
                        <p className="text-muted-foreground">No data available</p>
                        <Button variant="outline">
                            <PlusCircle className="mr-2 h-4 w-4" /> Click here to add Orders
                        </Button>
                    </CardContent>
                </Card>
            </div>

            <Card className="bg-primary/90 text-primary-foreground">
                <CardHeader>
                    <CardTitle>100% Satisfaction Guaranteed</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Or we will refund 100% of our service fees, no questions asked!</p>
                </CardContent>
            </Card>
        </div>
    )
}
