import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SpaceCard } from "@/data/demo";
import {
  DEMO_REPOSITORIES,
  GIT_PROVIDERS,
  type GitProviderId,
  repoSlugForForm,
  suggestedSpaceName,
} from "@/data/newSpaceDemo";
import { cn } from "@/lib/utils";
import { Check, Lock } from "lucide-react";
import { type ReactNode, useEffect, useMemo, useState } from "react";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: (space: SpaceCard) => void;
};

const STEPS = 3;

export function NewSpaceDialog({ open, onOpenChange, onCreated }: Props) {
  const [step, setStep] = useState(1);
  const [provider, setProvider] = useState<GitProviderId>("azure-devops");
  const [repoQuery, setRepoQuery] = useState("");
  const [selectedRepoIds, setSelectedRepoIds] = useState<string[]>([]);
  const [spaceName, setSpaceName] = useState("");
  const [repoPath, setRepoPath] = useState("");
  const [confirmIdentity, setConfirmIdentity] = useState(false);
  const [workflow, setWorkflow] = useState("aidlc-v2");

  const filteredRepos = useMemo(
    () =>
      DEMO_REPOSITORIES.filter((r) => r.path.toLowerCase().includes(repoQuery.trim().toLowerCase())),
    [repoQuery],
  );

  const primaryRepo = useMemo(() => {
    const first = DEMO_REPOSITORIES.find((r) => selectedRepoIds.includes(r.id));
    return first?.path ?? "";
  }, [selectedRepoIds]);

  useEffect(() => {
    if (step !== 3 || !primaryRepo) return;
    setRepoPath(repoSlugForForm(primaryRepo));
    setSpaceName(suggestedSpaceName(primaryRepo));
    setConfirmIdentity(false);
  }, [step, primaryRepo]);

  const reset = () => {
    setStep(1);
    setProvider("azure-devops");
    setRepoQuery("");
    setSelectedRepoIds([]);
    setSpaceName("");
    setRepoPath("");
    setConfirmIdentity(false);
    setWorkflow("aidlc-v2");
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const toggleRepo = (id: string) => {
    setSelectedRepoIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const canNext =
    step === 1
      ? Boolean(provider)
      : step === 2
        ? selectedRepoIds.length > 0
        : spaceName.trim().length > 0 && repoPath.trim().length > 0 && confirmIdentity;

  const createSpace = () => {
    const id = `space-${Date.now()}`;
    const card: SpaceCard = {
      id,
      name: spaceName.trim(),
      role: "owner",
      repo: primaryRepo.replace(/\s*\/\s*/g, " / "),
      inProgress: 0,
      created: new Date().toLocaleDateString("en-US"),
      lastActivity: "just now",
    };
    onCreated?.(card);
    handleOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg gap-0 overflow-y-auto p-0 sm:max-w-xl">
        <DialogHeader className="border-b px-6 py-5 text-left">
          <DialogTitle className="text-xl">Create New Space</DialogTitle>
          <Stepper current={step} />
        </DialogHeader>

        <div className="space-y-5 px-6 py-5">
          {step === 1 ? (
            <>
              <div>
                <h3 className="text-base font-semibold">Choose Git Provider</h3>
                <p className="text-muted-foreground mt-1 text-sm">A space connects to a single git provider.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="git-provider">Provider</Label>
                <Select value={provider} onValueChange={(v) => setProvider(v as GitProviderId)}>
                  <SelectTrigger id="git-provider" className="w-full">
                    <SelectValue placeholder="Select provider" />
                  </SelectTrigger>
                  <SelectContent>
                    {GIT_PROVIDERS.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <ConnectionBanner>
                <span className="text-sm font-medium text-green-700">
                  ✓ {GIT_PROVIDERS.find((p) => p.id === provider)?.label} connected
                </span>
                <Button type="button" variant="outline" size="sm" className="ml-auto border-destructive/40 text-destructive">
                  Disconnect
                </Button>
              </ConnectionBanner>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <div>
                <h3 className="text-base font-semibold">Select Repositories</h3>
                <p className="text-muted-foreground mt-1 text-sm">
                  Choose one or more repositories. The primary repo drives issue integration and space naming.
                </p>
              </div>
              <Input
                placeholder="Search repositories…"
                value={repoQuery}
                onChange={(e) => setRepoQuery(e.target.value)}
              />
              <ul className="max-h-56 space-y-1 overflow-y-auto rounded-lg border p-1">
                {filteredRepos.map((repo) => {
                  const checked = selectedRepoIds.includes(repo.id);
                  return (
                    <li key={repo.id}>
                      <label
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm hover:bg-muted/50",
                          checked && "bg-primary/5",
                        )}
                      >
                        <Checkbox checked={checked} onCheckedChange={() => toggleRepo(repo.id)} />
                        <span className="flex-1">{repo.path}</span>
                        {repo.locked ? <Lock className="text-muted-foreground size-4 shrink-0" aria-hidden /> : null}
                      </label>
                    </li>
                  );
                })}
              </ul>
              <p className="text-muted-foreground text-sm">{selectedRepoIds.length} selected</p>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <div>
                <h3 className="text-base font-semibold">Space Details</h3>
              </div>
              <div className="space-y-2">
                <Label htmlFor="space-name">Space name</Label>
                <Input id="space-name" value={spaceName} onChange={(e) => setSpaceName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="space-repo">Repository</Label>
                <Input id="space-repo" value={repoPath} onChange={(e) => setRepoPath(e.target.value)} />
              </div>

              <section className="space-y-3 rounded-lg border bg-muted/20 p-4">
                <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">Project source control</p>
                <p className="text-sm">
                  Delegated Azure DevOps OAuth identity
                  <br />
                  <span className="text-muted-foreground">Chosen in step 1 — go back to change it.</span>
                </p>
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug">
                  <Checkbox
                    className="mt-0.5"
                    checked={confirmIdentity}
                    onCheckedChange={(v) => setConfirmIdentity(v === true)}
                  />
                  I confirm that this space may use my connected identity for all selected repositories.
                </label>
                <p className="text-muted-foreground text-xs">Every repository is verified before the space is available.</p>
              </section>

              <section className="space-y-2 rounded-lg border border-primary/20 bg-primary/5 p-4">
                <p className="text-primary text-xs font-semibold tracking-wide uppercase">AI-DLC v2 settings</p>
                <Label htmlFor="workflow">Workflow</Label>
                <Select value={workflow} onValueChange={setWorkflow}>
                  <SelectTrigger id="workflow">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="aidlc-v2">AI-DLC v2 (default)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-muted-foreground text-xs">
                  Scope is chosen per-intent. Park release and other runtime settings can be tuned later in space settings.
                </p>
              </section>
            </>
          ) : null}
        </div>

        <DialogFooter className="border-t px-6 py-4 sm:justify-end">
          {step === 1 ? (
            <Button type="button" variant="ghost" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
          ) : (
            <Button type="button" variant="ghost" onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          )}
          {step < STEPS ? (
            <Button type="button" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>
              Next
            </Button>
          ) : (
            <Button type="button" disabled={!canNext} onClick={createSpace}>
              Create Space
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Stepper({ current }: { current: number }) {
  return (
    <ol className="mt-4 flex items-center gap-0" aria-label={`Step ${current} of ${STEPS}`}>
      {[1, 2, 3].map((n, i) => (
        <li key={n} className="flex flex-1 items-center">
          <span
            className={cn(
              "flex size-8 items-center justify-center rounded-full text-sm font-semibold",
              n < current && "bg-green-600 text-white",
              n === current && "bg-primary text-primary-foreground",
              n > current && "bg-muted text-muted-foreground",
            )}
          >
            {n < current ? <Check className="size-4" aria-hidden /> : n}
          </span>
          {i < 2 ? <span className="bg-border mx-1 h-0.5 flex-1" aria-hidden /> : null}
        </li>
      ))}
    </ol>
  );
}

function ConnectionBanner({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2">
      {children}
    </div>
  );
}