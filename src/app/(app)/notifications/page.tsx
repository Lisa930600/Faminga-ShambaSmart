import { Bell } from "lucide-react";
import { PriorityBadge } from "@/components/farm/farm-status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { notifications } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <Badge variant="accent">Operational alerts</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal">Notifications</h1>
        <p className="mt-2 text-muted-foreground">Prioritize field action before operational drift appears.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {notifications.map((notification) => (
          <Card key={notification.id}>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <Bell className="h-5 w-5 text-primary" />
                <PriorityBadge priority={notification.severity} />
              </div>
              <CardTitle>{notification.title}</CardTitle>
              <CardDescription>{formatDate(notification.createdAt)}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{notification.body}</p>
              <Button className="mt-4" variant="outline" disabled>
                Mark read after persistence setup
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
