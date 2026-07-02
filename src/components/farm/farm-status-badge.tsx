import { Badge } from "@/components/ui/badge";
import type { FarmStatus, RecommendationPriority } from "@/lib/types";

export function FarmStatusBadge({ status }: { status: FarmStatus }) {
  const variant = status === "attention" ? "destructive" : status === "active" ? "default" : "secondary";
  return <Badge variant={variant}>{status}</Badge>;
}

export function PriorityBadge({ priority }: { priority: RecommendationPriority }) {
  const variant = priority === "critical" || priority === "high" ? "destructive" : priority === "medium" ? "accent" : "secondary";
  return <Badge variant={variant}>{priority}</Badge>;
}
