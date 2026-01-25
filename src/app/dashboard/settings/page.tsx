import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Your Account Settings</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-4 py-24 text-center">
            <Settings className="h-16 w-16 text-muted-foreground" />
            <p className="text-muted-foreground">This section is under construction.</p>
            <p className="text-sm text-muted-foreground max-w-md">Here you will be able to manage your profile, notification preferences, and other account settings.</p>
        </CardContent>
      </Card>
    </div>
  );
}
