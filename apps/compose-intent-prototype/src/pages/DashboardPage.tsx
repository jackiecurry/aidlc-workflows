import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PRIMARY_SPACE_ID, type SpaceCard } from "@/data/demo";
import { cn } from "@/lib/utils";
import {
  ArrowDownUp,
  Boxes,
  GitBranch,
  LayoutGrid,
  List,
  Loader2,
  Plus,
} from "lucide-react";

type Props = {
  spaces: SpaceCard[];
  onOpenSpace: (space: SpaceCard) => void;
  onNewSpace?: () => void;
};

type SortKey = "activity" | "name" | "created";

function sortSpaces(spaces: SpaceCard[], sort: SortKey): SpaceCard[] {
  const copy = [...spaces];
  if (sort === "name") {
    copy.sort((a, b) => a.name.localeCompare(b.name));
    return copy;
  }
  if (sort === "created") {
    copy.sort((a, b) => new Date(b.created).getTime() - new Date(a.created).getTime());
    return copy;
  }
  return copy;
}

function SpaceRoleBadge({ role }: { role: SpaceCard["role"] }) {
  return (
    <span className={cn("tw-role", role === "owner" ? "tw-role--owner" : "tw-role--member")}>{role}</span>
  );
}

function InProgressBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="tw-progress">
      <Loader2 className="tw-progress__spin" aria-hidden />
      {count} in progress
    </span>
  );
}

function SpaceCardGrid({
  space,
  onOpen,
}: {
  space: SpaceCard;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className={cn("tw-space-card", space.id === PRIMARY_SPACE_ID && "tw-space-card--focus")}
      onClick={onOpen}
    >
      <div className="tw-space-card__top">
        <Boxes className="tw-space-card__glyph" aria-hidden strokeWidth={1.5} />
        <span className="tw-space-card__name">{space.name}</span>
        <SpaceRoleBadge role={space.role} />
      </div>
      <p className="tw-space-card__repo">
        <GitBranch className="tw-space-card__repo-icon" aria-hidden strokeWidth={1.5} />
        {space.repo}
      </p>
      <div className="tw-space-card__foot">
        <InProgressBadge count={space.inProgress} />
        <div className="tw-space-card__meta">
          <span>Created on {space.created}</span>
          <span>Last activity {space.lastActivity}</span>
        </div>
      </div>
    </button>
  );
}

function SpaceCardListRow({
  space,
  onOpen,
}: {
  space: SpaceCard;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className={cn("tw-space-row", space.id === PRIMARY_SPACE_ID && "tw-space-row--focus")}
      onClick={onOpen}
    >
      <Boxes className="tw-space-row__glyph" aria-hidden strokeWidth={1.5} />
      <span className="tw-space-row__name">{space.name}</span>
      <InProgressBadge count={space.inProgress} />
      <span className="tw-space-row__repo">
        <GitBranch className="tw-space-row__repo-icon" aria-hidden strokeWidth={1.5} />
        {space.repo}
      </span>
      <SpaceRoleBadge role={space.role} />
      <span className="tw-space-row__activity">Last activity {space.lastActivity}</span>
      <span className="tw-space-row__created">Created on {space.created}</span>
    </button>
  );
}

export function DashboardPage({ spaces, onOpenSpace, onNewSpace }: Props) {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("activity");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? spaces.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.repo.toLowerCase().includes(q),
        )
      : spaces;
    return sortSpaces(matched, sort);
  }, [spaces, query, sort]);

  return (
    <div className="tw-dashboard">
      <header className="tw-dashboard__head">
        <div>
          <h1 className="tw-dashboard__title">
            <span className="tw-dashboard__icon" aria-hidden>
              ◆
            </span>
            Spaces
          </h1>
          <p className="tw-dashboard__subtitle">
            Shared workspaces where people and AI agents build together.
          </p>
        </div>
        <Button
          type="button"
          className="tw-dashboard__new bg-foreground text-background hover:bg-foreground/90"
          onClick={onNewSpace}
        >
          <Plus aria-hidden />
          New Space
        </Button>
      </header>

      <div className="tw-dashboard__toolbar">
        <Input
          className="tw-dashboard__search"
          placeholder="Search spaces…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
          <SelectTrigger className="tw-dashboard__sort h-9 w-[10.5rem]">
            <ArrowDownUp className="size-3.5 opacity-60" aria-hidden />
            <SelectValue placeholder="Last activity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="activity">Last activity</SelectItem>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="created">Created date</SelectItem>
          </SelectContent>
        </Select>
        <div className="tw-view-toggle" role="group" aria-label="View mode">
          <button
            type="button"
            className={view === "grid" ? "tw-view-toggle__on" : undefined}
            onClick={() => setView("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
          >
            <LayoutGrid className="size-4" />
          </button>
          <button
            type="button"
            className={view === "list" ? "tw-view-toggle__on" : undefined}
            onClick={() => setView("list")}
            aria-label="List view"
            aria-pressed={view === "list"}
          >
            <List className="size-4" />
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="tw-dashboard__empty tw-muted">No spaces match your search.</p>
      ) : view === "grid" ? (
        <div className="tw-space-grid">
          {filtered.map((space) => (
            <SpaceCardGrid key={space.id} space={space} onOpen={() => onOpenSpace(space)} />
          ))}
        </div>
      ) : (
        <div className="tw-space-list">
          {filtered.map((space) => (
            <SpaceCardListRow key={space.id} space={space} onOpen={() => onOpenSpace(space)} />
          ))}
        </div>
      )}
    </div>
  );
}