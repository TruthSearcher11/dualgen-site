import { Generator } from "@/components/site/generator";
import { Page, Status } from "@/components/site/shell";
import type { ToolPreset } from "@/data/catalog";
import { SITE } from "@/lib/site";

export function ToolScreen({ tool }: { tool: ToolPreset }) {
  return (
    <Page eyebrow="AI tool" title={tool.title} lede={tool.description}>
      <Status>
        Production path preserved from the live site: {SITE.url}{tool.legacyPath}. Same formula engine. No model API.
      </Status>
      <div className="mt-6">
        <Generator presetPlatform={tool.platform} presetGoal={tool.goal} heading={tool.title} />
      </div>
    </Page>
  );
}
