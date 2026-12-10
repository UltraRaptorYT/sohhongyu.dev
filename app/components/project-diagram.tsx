import {
  AudioLines,
  Clapperboard,
  Cloud,
  FileCode,
  FileText,
  GitFork,
  PanelsTopLeft,
  PenLine,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Step = { label: string; Icon: LucideIcon };
type Diagram = { steps: Step[]; clipping?: number[] };

const diagrams: Partial<Record<string, Diagram>> = {
  housecut: {
    steps: [
      { label: "Brief", Icon: FileText },
      { label: "Script", Icon: PenLine },
      { label: "Storyboard", Icon: Clapperboard },
      { label: "Composition", Icon: PanelsTopLeft },
      { label: "Narration", Icon: AudioLines },
      { label: "Render", Icon: Workflow },
    ],
    clipping: [0, 2, 5],
  },
  larp: {
    steps: [
      { label: "Amendment", Icon: FileText },
      { label: "Dependencies", Icon: GitFork },
      { label: "Review", Icon: ScanLine },
    ],
  },
  cloudscape: {
    steps: [
      { label: "Resources", Icon: Cloud },
      { label: "Terraform", Icon: FileCode },
      { label: "Policy scan", Icon: ShieldCheck },
    ],
  },
  notebook: {
    steps: [
      { label: "Handwriting", Icon: PenLine },
      { label: "AI reply", Icon: Sparkles },
      { label: "Ink on canvas", Icon: PanelsTopLeft },
    ],
  },
};

export function hasProjectDiagram(id: string) {
  return Object.hasOwn(diagrams, id);
}

export function ProjectDiagram({
  id,
  variant,
}: {
  id: string;
  variant: "clipping" | "case";
}) {
  const diagram = diagrams[id];
  if (!diagram) return null;

  const steps =
    variant === "clipping" && diagram.clipping
      ? diagram.clipping.map((index) => diagram.steps[index])
      : diagram.steps;
  const className = variant === "clipping" ? "clipping-visual" : "case-diagram";

  return (
    <figure className={`${className} clipping-diagram diagram-${id}`}>
      <ol aria-label="Workflow">
        {steps.map(({ label, Icon }) => (
          <li key={label}>
            <Icon aria-hidden="true" strokeWidth={1.65} />
            <span>{label}</span>
          </li>
        ))}
      </ol>
      <figcaption>Concept diagram</figcaption>
    </figure>
  );
}
