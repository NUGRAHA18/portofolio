import type { IconType } from "react-icons";
import {
  SiEspressif,
  SiGit,
  SiGo,
  SiLangchain,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { SITE_CONFIG, type SkillIconId } from "@/data/site";
import { SquiggleStroke } from "./DoodleAccents";

const SKILL_ICON_MAP: Record<SkillIconId, IconType> = {
  ts: SiTypescript,
  next: SiNextdotjs,
  react: SiReact,
  tw: SiTailwindcss,
  py: SiPython,
  ai: SiLangchain,
  go: SiGo,
  pg: SiPostgresql,
  iot: SiEspressif,
  git: SiGit,
};

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-10 sm:py-12">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Header row matching referensi.jpeg */}
        <div className="flex flex-col justify-between gap-3 pb-7 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <h2
                id="skills-heading"
                className="font-marker text-2xl tracking-wide text-ink sm:text-3xl"
              >
                MY SKILLS
              </h2>
              <SquiggleStroke className="h-4 w-20 text-purple" />
            </div>
            <div className="mt-1 h-1 w-28 rounded-full bg-lime" />
          </div>

          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Tools &amp; Technologies I build with
          </p>
        </div>

        {/* Official Brand Icon Tiles + Margin Note */}
        <div className="relative flex flex-col gap-6 xl:flex-row xl:items-center">
          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
            {SITE_CONFIG.skills.map((skill) => {
              const Icon = SKILL_ICON_MAP[skill.id];
              return (
                <div
                  key={skill.id}
                  className="group flex flex-col items-center justify-center rounded-2xl border border-subtle bg-panel p-4 text-center transition-all duration-150 hover:-translate-y-1 hover:border-lime"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-card/80 transition-transform duration-150 group-hover:scale-110">
                    <Icon
                      aria-hidden="true"
                      className="h-7 w-7 text-ink"
                      style={skill.colorHex ? { color: skill.colorHex } : undefined}
                    />
                  </div>
                  <span className="mt-2.5 text-xs font-medium text-ink-secondary group-hover:text-ink">
                    {skill.label}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="hidden shrink-0 rotate-3 font-hand text-lg leading-tight text-ink-muted xl:block">
            Build
            <br />
            Design
            <br />
            Document
            <br />
            Repeat
          </p>
        </div>
      </div>
    </section>
  );
}
