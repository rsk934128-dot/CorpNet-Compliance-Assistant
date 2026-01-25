import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Orders</h1>
      <Card>
        <CardHeader>
          <CardTitle>Track Your Service Orders</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-4 py-24 text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground" />
            <p className="text-muted-foreground">This section is under construction.</p>
            <p className="text-sm text-muted-foreground max-w-md">A history of all your purchased services and their statuses will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
