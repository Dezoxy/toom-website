import type React from "react"
import { cn } from "@/lib/utils"

export function Container({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return <div className={cn("mx-auto w-full max-w-5xl px-6 sm:px-8", className)}>{children}</div>
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  children,
  className,
  bordered = true,
}: {
  id?: string
  index?: string
  eyebrow?: string
  title?: string
  intro?: React.ReactNode
  children?: React.ReactNode
  className?: string
  bordered?: boolean
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-20 sm:py-28 md:py-32",
        bordered && "border-t border-border/60",
        className,
      )}
    >
      <Container>
        {(eyebrow || title) && (
          <header className="reveal max-w-3xl">
            {(index || eyebrow) && (
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
                {index && <span className="text-brand">{index}</span>}
                {index && eyebrow && <span className="h-px w-6 bg-border" aria-hidden="true" />}
                {eyebrow && <span className="text-muted-foreground">{eyebrow}</span>}
              </div>
            )}
            {title && (
              <h2 className="mt-6 text-balance font-display text-3xl leading-[1.06] sm:text-4xl md:text-[2.75rem]">
                {title}
              </h2>
            )}
            {intro && (
              <div className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {intro}
              </div>
            )}
          </header>
        )}
        {children}
      </Container>
    </section>
  )
}
