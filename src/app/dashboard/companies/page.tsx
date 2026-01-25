import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building } from "lucide-react";

export default function CompaniesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Companies</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Your Companies</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-4 py-24 text-center">
            <Building className="h-16 w-16 text-muted-foreground" />
            <p className="text-muted-foreground">This section is under construction.</p>
            <p className="text-sm text-muted-foreground max-w-md">Here you will be able to manage all your business entities, view their status, and access related documents.</p>
        </CardContent>
      </Card>
    </div>
  );
}
