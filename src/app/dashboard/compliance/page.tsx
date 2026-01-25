import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GanttChartSquare } from "lucide-react";

export default function CompliancePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Compliance Tracker</h1>
      <Card>
        <CardHeader>
          <CardTitle>Stay on Top of Your Obligations</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-4 py-24 text-center">
            <GanttChartSquare className="h-16 w-16 text-muted-foreground" />
            <p className="text-muted-foreground">This section is under construction.</p>
            <p className="text-sm text-muted-foreground max-w-md">Your compliance obligation tracker will appear here after analyzing a document. You will see all tasks, deadlines, and alerts in one place.</p>
        </CardContent>
      </Card>
    </div>
  );
}
