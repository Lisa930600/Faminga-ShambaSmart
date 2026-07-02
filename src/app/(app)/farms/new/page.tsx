import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function NewFarmPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-normal">Create farm</h1>
        <p className="mt-2 text-muted-foreground">Register the operational record before drawing the boundary.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Farm information</CardTitle>
          <CardDescription>The demo form is validation-ready; persistence activates with Supabase credentials.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Farm name</Label>
              <Input id="name" placeholder="Kigali Maize Demonstration Plot" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="crop">Crop</Label>
              <Input id="crop" placeholder="Maize" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="Kicukiro, Kigali" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="plantingDate">Planting date</Label>
              <Input id="plantingDate" type="date" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Soil type, management notes, or cooperative context" />
          </div>
          <Button disabled>
            <Save className="h-4 w-4" />
            Save after Supabase setup
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
