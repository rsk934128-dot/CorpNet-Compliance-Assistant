import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Your Profile</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-4 py-24 text-center">
            <User className="h-16 w-16 text-muted-foreground" />
            <p className="text-muted-foreground">This section is under construction.</p>
            <p className="text-sm text-muted-foreground max-w-md">Here you will be able to update your personal information.</p>
        </CardContent>
      </Card>
    </div>
  );
}
