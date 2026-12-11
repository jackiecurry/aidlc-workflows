import { DEMO_DESIGN_SYSTEM } from "@/data/demo";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Props = {
  timelineCount?: number;
  defaultTab?: "agent" | "timeline" | "discuss" | "preview";
  preview?: ReactNode;
  className?: string;
};

export function RightDrawer({ timelineCount = 68, defaultTab = "timeline", preview, className }: Props) {
  return (
    <Card
      className={cn(
        "tw-side-panel sticky top-0 max-h-[calc(100vh-5.5rem)] gap-0 overflow-hidden bg-card py-0 shadow-none",
        className,
      )}
    >
      <Tabs defaultValue={defaultTab} className="flex h-full flex-col">
        <TabsList className="h-auto w-full justify-start rounded-none border-b bg-muted/30 p-1.5">
          <TabsTrigger value="agent" className="text-sm">
            Agent
          </TabsTrigger>
          <TabsTrigger value="timeline" className="gap-1 text-sm">
            Timeline
            <Badge variant="secondary" className="h-4 px-1 text-[10px]">
              {timelineCount}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="discuss" className="text-sm">
            Discuss
          </TabsTrigger>
          <TabsTrigger value="preview" className="text-sm">
            Preview
          </TabsTrigger>
        </TabsList>
        <TabsContent value="timeline" className="mt-0 flex-1 overflow-auto p-4">
          <ul className="tw-timeline space-y-3 text-sm">
            <li className="flex gap-2">
              <span className="tw-dot tw-dot--accent mt-2" />
              <div>
                <strong className="block font-semibold">reverse-engineering — review gate opened</strong>
                <span className="text-muted-foreground">10:33 AM</span>
              </div>
            </li>
            <li className="flex gap-2">
              <span className="tw-dot mt-2" />
              <div>
                <span className="block">collaborators set to on (workshop default: off)</span>
                <span className="text-muted-foreground">10:31 AM</span>
              </div>
            </li>
          </ul>
        </TabsContent>
        <TabsContent value="preview" className="mt-0 flex-1 overflow-auto p-4 text-sm leading-relaxed">
          {preview ?? <DependenciesPreview />}
        </TabsContent>
        <TabsContent value="agent" className="p-3 text-xs text-muted-foreground">
          Agent stream placeholder.
        </TabsContent>
        <TabsContent value="discuss" className="p-3 text-xs text-muted-foreground">
          Discuss placeholder.
        </TabsContent>
      </Tabs>
    </Card>
  );
}

export function DependenciesPreview() {
  return (
    <>
      <CardHeader className="flex-row items-center gap-2 space-y-0 p-0 pb-2 text-[10px] font-bold tracking-wide">
        <span className="bg-primary size-1.5 rounded-full" />
        DEPENDENCIES
      </CardHeader>
      <CardContent className="space-y-3 p-0 text-xs">
        <div>
          <strong>Declared dependencies</strong>
          <p className="text-muted-foreground">None. No manifests or lock files in the repository.</p>
        </div>
        <div>
          <strong>Planned external</strong>
          <table className="mt-1 w-full border-collapse text-[11px]">
            <thead>
              <tr className="border-b">
                <th className="p-1 text-left font-medium">Dependency</th>
                <th className="p-1 text-left font-medium">Type</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-1">{DEMO_DESIGN_SYSTEM}</td>
                <td className="p-1 text-muted-foreground">UI library + tokens</td>
              </tr>
            </tbody>
          </table>
        </div>
      </CardContent>
    </>
  );
}