import { PageTransition } from "@/components/PageTransition";
import { usePageTitle } from "@/hooks/UsePageTitle";
import { Skills } from "@/components/about/Skills";
import { Timeline } from "@/components/about/Timeline";
import { Values } from "@/components/about/Values";
import { AboutBento } from "@/components/about/AboutBento";

export default function About() {
  usePageTitle("About — Lazghiff", "About Muhammad Lazuardi Al Ghiffary, a full-stack web developer from Blitar, Indonesia.");

  return (
    <PageTransition>
      <AboutBento />
      <Skills />
      <Timeline />
      <Values />
    </PageTransition>
  );
}
