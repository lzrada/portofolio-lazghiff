import { Sparkles, Zap, Palette, Code2 } from "lucide-react";
import { Section } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";

const values = [
  { icon: Code2, title: "Clean code", desc: "Readable code that is easy to change later." },
  { icon: Sparkles, title: "Keep learning", desc: "Picking up a new tool whenever a project needs it." },
  { icon: Zap, title: "Think in systems", desc: "Plan how the parts fit before writing code." },
  { icon: Palette, title: "Care for details", desc: "Spacing, speed and small touches matter to users." },
];

export function Values() {
  return (
    <Section eyebrow="Values">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {values.map(({ icon: Icon, title, desc }) => (
          <GlassCard key={title}>
            <Icon className="h-6 w-6 text-primary" />
            <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}
