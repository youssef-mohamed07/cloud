import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { ButtonLink } from "@/components/ui/Button";
import { weeks, totalTopics } from "@/lib/content";
import { DifficultyBadge } from "@/components/ui/Badge";
import {
  BookIcon,
  SparkIcon,
  CardsIcon,
  FlameIcon,
  SearchIcon,
  NetworkIcon,
  ArrowRightIcon,
} from "@/components/icons";

const features = [
  {
    Icon: BookIcon,
    title: "Structured Lessons",
    desc: "Every topic with a simple Arabic explanation, English definition, and a real-world analogy.",
    color: "text-cyan-300",
  },
  {
    Icon: NetworkIcon,
    title: "Visual Diagrams",
    desc: "Animated CSS/SVG diagrams for Server→Hypervisor→VM, SAN, Clos networks, and more.",
    color: "text-blue-300",
  },
  {
    Icon: SparkIcon,
    title: "MCQ Practice",
    desc: "Exam-style questions with instant feedback animations and detailed explanations.",
    color: "text-purple-300",
  },
  {
    Icon: CardsIcon,
    title: "Flashcards",
    desc: "Flip cards generated from every key term — perfect for rapid active recall.",
    color: "text-cyan-300",
  },
  {
    Icon: FlameIcon,
    title: "Exam Night Mode",
    desc: "A focused page of must-memorize definitions, comparison tables, and key points.",
    color: "text-amber-300",
  },
  {
    Icon: SearchIcon,
    title: "Global Search",
    desc: "Press ⌘K to instantly find any concept, term, or topic across all 8 weeks.",
    color: "text-purple-300",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-20">
        <Reveal>
          <SectionHeading
            center
            eyebrow="Everything you need"
            title="Built for serious revision"
            description="A complete toolkit to understand, practice, and memorize the entire IT436 syllabus."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ Icon, title, desc, color }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <GlassCard glow="blue" className="h-full p-6">
                <span className={`mb-4 grid h-12 w-12 place-items-center rounded-xl bg-white/5 ${color}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow={`${weeks.length} weeks · ${totalTopics} topics`}
              title="The full syllabus"
              description="From cloud fundamentals to the control layer — organized week by week."
            />
            <ButtonLink href="/dashboard" variant="secondary">
              Open Dashboard
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {weeks.map((week, i) => (
            <Reveal key={week.slug} delay={i * 0.05}>
              <Link
                href={`/week/${week.slug}`}
                className="glass group flex h-full flex-col rounded-2xl p-5 transition-all hover:bg-white/[0.06] hover:shadow-[0_0_40px_-12px_rgba(56,189,248,0.5)]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
                    Week {week.number}
                  </span>
                  <DifficultyBadge level={week.difficulty} />
                </div>
                <h3 className="text-base font-semibold text-white">{week.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{week.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300">
                  {week.topics.length} lessons
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20">
        <Reveal>
          <GlassCard strong className="relative overflow-hidden p-10 text-center sm:p-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(56,189,248,0.2),transparent)]" />
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to ace your <span className="gradient-text">cloud exam?</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-400">
                Jump into the dashboard, track your progress, and revise smarter — not harder.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="/dashboard" size="lg">
                  Start Learning
                  <ArrowRightIcon className="h-5 w-5" />
                </ButtonLink>
                <ButtonLink href="/practice" size="lg" variant="secondary">
                  Try MCQ Practice
                </ButtonLink>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </section>
    </>
  );
}
