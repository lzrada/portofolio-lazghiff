import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { AnimatedTitle } from "@/components/AnimatedTitle";
import { skillGroups } from "@/data/site";

export function Skills() {
  return (
    <Section eyebrow="Skills">
      <AnimatedTitle as="h2" text="What I work with." className="font-display text-4xl font-semibold md:text-5xl" />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <motion.div key={group.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-2xl glass p-6">
            <h3 className="font-display text-lg font-semibold">{group.name}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
