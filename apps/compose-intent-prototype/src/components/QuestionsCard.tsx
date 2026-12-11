import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  onSubmit?: (choice: "approve" | "changes", note: string) => void;
};

export function QuestionsCard({ onSubmit }: Props) {
  const [choice, setChoice] = useState<string>("");
  const [note, setNote] = useState("");

  return (
    <Card className="border-amber-200/80 bg-amber-50/90 shadow-none">
      <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
        <CardTitle className="text-base">Questions for you</CardTitle>
        <Badge className="h-5 min-w-5 justify-center rounded-full px-1.5">1</Badge>
      </CardHeader>
      <CardContent className="space-y-4 text-base">
        <p>
          <strong>Lead DRAFT of Practices Discovery</strong> for Designer's Library — decisions I am about to
          commit:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Way of working:</strong> trunk-based, short-lived branches, PR to main.
          </li>
          <li>
            <strong>Walking skeleton:</strong> one searchable prototype entry end-to-end before breadth.
          </li>
          <li>
            <strong>Testing posture:</strong> minimal for workshop; axe on catalog UI when built.
          </li>
          <li>
            <strong>Discovered rules:</strong> UI must use <code className="rounded bg-background px-1">twl-</code>{" "}
            components; a11y baseline on every surface.
          </li>
        </ul>
        <p className="font-semibold">Does this all look correct before I generate the artifacts?</p>

        <RadioGroup value={choice} onValueChange={setChoice} className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="approve" id="q-approve" />
            <Label htmlFor="q-approve" className="font-normal">
              Looks correct
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="changes" id="q-changes" />
            <Label htmlFor="q-changes" className="font-normal">
              Request changes
            </Label>
          </div>
        </RadioGroup>

        <Button
          type="button"
          className="bg-teal-600 hover:bg-teal-700"
          disabled={!choice}
          onClick={() =>
            onSubmit?.(choice as "approve" | "changes", note)
          }
        >
          Submit Answer
        </Button>

        <div className="space-y-2">
          <Label htmlFor="agent-note">Add a note to the agent (optional)</Label>
          <Textarea
            id="agent-note"
            rows={2}
            placeholder="Redirect the agent if it is heading the wrong way…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
      </CardContent>
    </Card>
  );
}