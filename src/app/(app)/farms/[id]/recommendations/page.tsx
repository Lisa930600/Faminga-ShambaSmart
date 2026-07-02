import { notFound } from "next/navigation";
import { Brain, CheckCircle2 } from "lucide-react";
import { PriorityBadge } from "@/components/farm/farm-status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getFarmBundle } from "@/lib/mock-data";

export default async function RecommendationsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bundle = getFarmBundle(id);
  if (!bundle.farm) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="accent">Explainable AI mock</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal">AI recommendations</h1>
        <p className="mt-2 text-muted-foreground">OpenAI live wiring is deferred; deterministic local recommendations power this pass.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {bundle.recommendations.map((recommendation) => (
          <Card key={recommendation.id}>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <Brain className="h-5 w-5 text-primary" />
                <PriorityBadge priority={recommendation.priority} />
              </div>
              <CardTitle>{recommendation.category.replaceAll("_", " ")}</CardTitle>
              <CardDescription>Confidence {(recommendation.confidence * 100).toFixed(0)}%</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{recommendation.explanation}</p>
              <div className="rounded-md border bg-background p-3 font-medium">{recommendation.suggestedAction}</div>
              <div className="flex flex-wrap gap-2">
                {recommendation.evidenceSources.map((source) => (
                  <Badge key={source} variant="outline">{source}</Badge>
                ))}
              </div>
              <Button disabled>
                <CheckCircle2 className="h-4 w-4" />
                Mark complete after persistence setup
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
