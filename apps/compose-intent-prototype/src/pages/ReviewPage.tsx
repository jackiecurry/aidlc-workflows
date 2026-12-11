import { RightDrawer } from "@/components/RightDrawer";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DEMO_DESIGN_SYSTEM } from "@/data/demo";
import { REVIEW_ARTIFACTS } from "@/data/reviewArtifacts";
import { cn } from "@/lib/utils";
import { useState } from "react";

type Props = {
  onApprove?: () => void;
};

export function ReviewPage({ onApprove }: Props) {
  const [activeSlug, setActiveSlug] = useState(REVIEW_ARTIFACTS[0]?.slug ?? "");

  const active = REVIEW_ARTIFACTS.find((a) => a.slug === activeSlug) ?? REVIEW_ARTIFACTS[0];

  const previewPanel = (
    <div className="text-sm leading-relaxed">
      <div className="mb-3 flex items-center gap-2 font-medium">
        <span className="bg-primary size-2 rounded-full" />
        DEPENDENCIES
      </div>
      <h3 className="mb-2 font-semibold">Dependencies</h3>
      <p className="text-muted-foreground mb-3 text-sm">
        <strong className="text-foreground">Declared dependencies</strong>
        <br />
        None. There are no dependency manifests or lock files in the repository.
      </p>
      <p className="text-muted-foreground mb-3 text-sm">
        <strong className="text-foreground">Internal cross-package dependencies</strong>
        <br />
        None (single file, no packages).
      </p>
      <table className="mb-3 w-full border-collapse text-sm">
        <thead>
          <tr className="border-b text-left">
            <th className="py-1 pr-2">Dependency</th>
            <th className="py-1 pr-2">Type</th>
            <th>Relationship</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-1 pr-2">{DEMO_DESIGN_SYSTEM}</td>
            <td className="py-1 pr-2">UI library + tokens</td>
            <td>Read-only consumer</td>
          </tr>
        </tbody>
      </table>
      <p className="text-muted-foreground text-sm">
        Repo is read to learn the API; it does not join the intent unless a later stage requires changes.
      </p>
    </div>
  );

  return (
    <div className="tw-review-layout">
      <div className="tw-review-main">
        <p className="tw-review-gate">Reverse engineering · gate</p>
        <div className="tw-artifact-feed">
          {REVIEW_ARTIFACTS.map((a) => (
            <article
              key={a.slug}
              className={cn("tw-artifact", a.slug === activeSlug && "tw-artifact--on")}
              onClick={() => setActiveSlug(a.slug)}
              onKeyDown={(e) => e.key === "Enter" && setActiveSlug(a.slug)}
              role="button"
              tabIndex={0}
            >
              <header className="tw-artifact__head">
                <span className="tw-artifact__slug">{a.slug.toUpperCase()}</span>
                <span className="tw-artifact__time">{a.time}</span>
                <span className="tw-artifact__actions">✎ ↗ ⎇</span>
              </header>
              <h3>{a.title}</h3>
              <p>{a.preview}</p>
              {a.slug === "architecture" ? (
                <div className="tw-diagram" aria-label="Component diagram placeholder">
                  App Shell → Discovery → Catalog → Taxonomy · Preview · Reuse
                </div>
              ) : null}
            </article>
          ))}
        </div>

        <section className="tw-decision">
          <h2>Decision</h2>
          <div className="space-y-2">
            <Label htmlFor="review-feedback">Feedback for the agent</Label>
            <Textarea
              id="review-feedback"
              className="min-h-28"
              rows={4}
              placeholder="What should the agent change before this stage can continue?"
            />
          </div>
          <div className="mt-3 space-y-2">
            <Label htmlFor="review-learning">Anything to add for next time? (optional)</Label>
            <Textarea
              id="review-learning"
              className="min-h-24"
              rows={3}
              placeholder="A convention, constraint or gotcha that should steer future work in this project."
            />
          </div>
          <h3 className="tw-decision__preview-title">Preview: {active?.title}</h3>
          <div className="tw-decision__actions flex flex-wrap gap-2">
            <Button type="button" variant="outline">
              Back to intent
            </Button>
            <Button type="button" variant="outline">
              Request changes
            </Button>
            <Button type="button" onClick={onApprove}>
              Approve — continue to practices-discovery
            </Button>
          </div>
        </section>
      </div>

      <RightDrawer defaultTab="preview" timelineCount={68} preview={previewPanel} />
    </div>
  );
}