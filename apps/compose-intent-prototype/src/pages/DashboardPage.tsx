import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PRIMARY_SPACE_ID, type SpaceCard } from "@/data/demo";
import { cn } from "@/lib/utils";
import { LayoutGrid, List } from "lucide-react";

type Props = {
  spaces: SpaceCard[];
  onOpenSpace: (space: SpaceCard) => void;
  onNewSpace?: () => void;
};

export function DashboardPage({ spaces, onOpenSpace, onNewSpace }: Props) {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");

  const filtered = spaces.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="tw-dashboard w-full space-y-4">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-semibold">
            <span className="text-primary">◆</span> Spaces
          </h1>
          <p className="text-muted-foreground text-base">Shared workspaces where people and AI agents build together.</p>
        </div>
        <Button type="button" onClick={onNewSpace}>
          + New Space
        </Button>
      </header>

      <div className="flex flex-wrap gap-2">
        <Input className="max-w-md flex-1" placeholder="Search spaces…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="border-input bg-background h-9 rounded-md border px-3 text-sm">
          <option>Last activity</option>
        </select>
        <div className="border-input flex overflow-hidden rounded-md border">
          <Button
            type="button"
            variant={view === "grid" ? "secondary" : "ghost"}
            size="icon"
            onClick={() => setView("grid")}
            aria-label="Grid view"
          >
            <LayoutGrid className="size-4" />
          </Button>
          <Button
            type="button"
            variant={view === "list" ? "secondary" : "ghost"}
            size="icon"
            onClick={() => setView("list")}
            aria-label="List view"
          >
            <List className="size-4" />
          </Button>
        </div>
      </div>

      <div className={cn(view === "grid" ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-2")}>
        {filtered.map((space) => (
          <Card
            key={space.id}
            className={cn(
              "cursor-pointer transition-colors hover:border-primary/40",
              space.id === PRIMARY_SPACE_ID && "border-primary/50",
            )}
            onClick={() => onOpenSpace(space)}
          >
            <CardContent className="space-y-2 p-4">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">▣</span>
                <span className="flex-1 font-semibold">{space.name}</span>
                <Badge variant={space.role === "owner" ? "default" : "secondary"} className="text-[10px] uppercase">
                  {space.role}
                </Badge>
              </div>
              <p className="text-muted-foreground text-xs">{space.repo}</p>
              <div className="flex flex-col gap-1 text-[11px]">
                <Badge variant="outline" className="w-fit border-green-200 bg-green-50 text-green-800">
                  {space.inProgress} in progress
                </Badge>
                <span className="text-muted-foreground">
                  Created {space.created} · Last activity {space.lastActivity}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}