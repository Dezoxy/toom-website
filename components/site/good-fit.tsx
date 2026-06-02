import type { Dict } from "./i18n"
import { Section } from "./section"

export function GoodFit({ t }: { t: Dict["goodFit"] }) {
  return (
    <Section id="good-fit" index="04" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <ul className="reveal mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4">
        {t.needs.map((need) => (
          <li
            key={need}
            className="hover-lift rounded-md border border-border border-l-2 border-l-brand/60 bg-card px-5 py-4 sm:px-6 sm:py-5"
          >
            <p className="text-pretty text-base leading-relaxed text-foreground/95 sm:text-[1.0625rem]">
              &ldquo;{need}&rdquo;
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
