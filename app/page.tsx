import BlurText from '@/components/BlurText'
import CountUp from '@/components/CountUp'
import { ArrowRight, ArrowUpRight, Download, Mail, Phone } from '@/components/Icons'
import Reveal from '@/components/Reveal'
import ScrollProgress from '@/components/ScrollProgress'
import ScrollVelocity from '@/components/ScrollVelocity'
import SpotlightCard from '@/components/SpotlightCard'
import { currentRole, education, experience, profile, projects, skills, stats } from '@/data/cv'
import { EASE_OUT } from '@/lib/motion'

const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>

function SectionHead({ id, kicker, title }: { id: string; kicker: string; title: string }) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="text-sm font-semibold text-muted">
        <span className="mr-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-accent align-middle" aria-hidden="true" />
        {kicker}
      </p>
      <h2 id={id} className="mt-3 max-w-[18ch] text-[clamp(2rem,1.2rem+3.4vw,3.5rem)] leading-[1] tracking-[-0.045em]">
        {title}
      </h2>
    </Reveal>
  )
}

export default function Home() {
  const year = new Date().getFullYear()
  const marquee = skills.flatMap((g) => g.items)

  return (
    <>
      <ScrollProgress />
      <a
        href="#main"
        className="btn btn-dark sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
      >
        Skip to content
      </a>

      {/* ---------- Nav ---------- */}
      <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-[min(100%-2rem,90rem)] items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 text-[1.0625rem] font-semibold tracking-[-0.02em]">
            <span className="grid size-8 place-items-center rounded-full bg-ink text-[0.75rem] font-bold text-paper" aria-hidden="true">
              PF
            </span>
            {profile.name}
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-7 text-[0.9375rem] md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="ulink-draw text-muted hover:text-ink">
                {n.label}
              </a>
            ))}
          </nav>
          <a href={`mailto:${profile.email}`} className="btn btn-dark !min-h-10 !px-4 text-sm">
            Email me
            <ArrowRight className="arrow" />
          </a>
        </div>
      </header>

      <main id="main">
      <div id="top" className="mx-auto flex w-[min(100%-2rem,90rem)] flex-col lg:grid lg:grid-cols-[19rem_1fr] lg:gap-16 xl:gap-24">
        {/* ---------- Side panel (sticky on desktop; after the hero on small screens) ---------- */}
        <aside aria-label="About Petros" className="order-2 pb-12 lg:order-none lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)] lg:py-12">
          <Reveal className="flex h-full flex-col gap-6 rounded-3xl border border-line bg-card p-6 lg:p-7">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-sized */}
              <img
                src={profile.photo}
                alt={profile.name}
                width={310}
                height={311}
                fetchPriority="high"
                className="size-16 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="text-lg font-semibold leading-tight tracking-[-0.02em]">{profile.name}</p>
                <p className="text-sm text-muted">{profile.title}</p>
              </div>
            </div>
            <p className="text-[0.9375rem] leading-relaxed text-muted">
              Web developer in {profile.location}. Now also solar park SCADA integration at{' '}
              {currentRole.company}.
            </p>
            <p className="inline-flex items-center gap-2 self-start rounded-full bg-paper px-3 py-1.5 text-[0.8125rem]">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </p>
            <div className="mt-auto flex flex-col gap-2">
              <a href={`mailto:${profile.email}`} className="btn btn-dark justify-between">
                <span className="inline-flex items-center gap-2">
                  <Mail /> Email me
                </span>
                <ArrowRight className="arrow" />
              </a>
              <a href={profile.cv} download className="btn btn-light justify-between">
                <span className="inline-flex items-center gap-2">
                  <Download /> Download CV<span className="sr-only"> (PDF)</span>
                </span>
              </a>
              <ul className="mt-2 flex gap-4 text-sm">
                {profile.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener" className="ulink-draw text-muted hover:text-ink">
                      {l.label}
                      {NEW_TAB}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </aside>

        <div className="order-1 min-w-0 lg:order-none">
          {/* ---------- Hero ---------- */}
          <section aria-labelledby="hero-title" className="pb-16 pt-14 md:pb-24 md:pt-24">
            <h1 id="hero-title" className="text-[clamp(2.6rem,1.1rem+6.2vw,6.25rem)] leading-[0.95] tracking-[-0.055em]">
              {profile.headline.map((line, i) => (
                <BlurText
                  key={line}
                  as="span"
                  text={line}
                  trigger="load"
                  animateBy="words"
                  delay={60}
                  stepDuration={0.8}
                  animationFrom={{ opacity: 0, y: 36 }}
                  animationTo={[{ opacity: 1, y: 0 }]}
                  easing={[...EASE_OUT]}
                  className={i === 1 ? 'text-accent' : undefined}
                />
              ))}
            </h1>
            <Reveal delay={0.35}>
              <p className="mt-8 max-w-[60ch] text-[1.0625rem] leading-relaxed text-muted md:text-lg">{profile.summary}</p>
            </Reveal>
            <dl className="mt-12 grid grid-cols-1 divide-y divide-line overflow-hidden rounded-3xl border border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {stats.map((s, i) => (
                <Reveal key={s.label} index={i} delay={0.45} className="p-6">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-[clamp(2.5rem,2rem+2vw,3.5rem)] leading-none tracking-[-0.05em]">
                      <CountUp from={s.from} to={s.value} suffix={s.suffix} duration={1.4} />
                    </span>
                    <span aria-hidden="true" className="mt-2 block text-sm text-muted">
                      {s.label}
                    </span>
                  </dd>
                </Reveal>
              ))}
            </dl>
          </section>

          {/* ---------- Now ---------- */}
          <section aria-labelledby="now-title" className="border-t border-line py-16 md:py-24">
            <SectionHead id="now-title" kicker={`Now · ${currentRole.period}`} title={currentRole.role} />
            <div className="grid gap-10 md:grid-cols-[1fr_16rem]">
              <ul className="space-y-4 text-lg leading-relaxed">
                {currentRole.points.map((p, i) => (
                  <Reveal as="li" key={p} index={i} className="flex gap-4">
                    <span className="mt-[0.7em] h-px w-6 shrink-0 bg-ink" aria-hidden="true" />
                    {p}
                  </Reveal>
                ))}
              </ul>
              <Reveal className="text-sm">
                <p className="font-semibold">
                  {currentRole.company}, {currentRole.place}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools in this role">
                  {currentRole.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1">
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        </div>
      </div>

      {/* ---------- Skills marquee (full bleed) ---------- */}
      <div aria-hidden="true" className="overflow-hidden border-y border-line bg-ink py-6 text-paper md:py-8">
        <ScrollVelocity
          texts={[marquee.join('  ·  ')]}
          velocity={40}
          numCopies={3}
          fontSize="clamp(1.75rem, 1rem + 3vw, 3.5rem)"
          fontWeight={400}
          scrollerStyle={{ letterSpacing: '-0.04em' }}
        />
      </div>

      <div className="mx-auto w-[min(100%-2rem,90rem)] lg:grid lg:grid-cols-[19rem_1fr] lg:gap-16 xl:gap-24">
        <div className="hidden lg:block" />
        <div className="min-w-0">
          {/* ---------- Work ---------- */}
          <section aria-labelledby="work" className="py-16 md:py-24">
            <SectionHead id="work" kicker="Selected websites · 2019 to now" title="Shops and company sites that run every day." />
            <ul className="grid gap-5 sm:grid-cols-2">
              {projects.map((p, i) => (
                <Reveal as="li" key={p.name} index={i} className="min-w-0">
                  <SpotlightCard
                    theme="light"
                    spotlightColor="#ff5a1f"
                    intensity={0.5}
                    flare={false}
                    className="card flex h-full flex-col !p-0"
                  >
                    <div className="overflow-hidden rounded-t-3xl border-b border-line">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-sized */}
                      <img
                        src={p.image}
                        alt={`Screenshot of the ${p.name} website`}
                        width={960}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="shot aspect-[16/10] w-full object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-4 p-6">
                      <div>
                        <h3 className="text-2xl tracking-[-0.03em]">{p.name}</h3>
                        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{p.description}</p>
                      </div>
                      <ul className="flex flex-wrap gap-1.5" aria-label={`${p.name} stack`}>
                        {p.stack.map((s) => (
                          <li key={s} className="rounded-full bg-paper px-2.5 py-0.5 text-[0.8125rem] text-muted">
                            {s}
                          </li>
                        ))}
                      </ul>
                      {p.href ? (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener"
                          className="btn btn-light relative z-[2] mt-auto self-start !min-h-10 !px-4 text-sm"
                        >
                          Visit {p.name}
                          <ArrowUpRight className="arrow arrow-up" />
                          {NEW_TAB}
                        </a>
                      ) : (
                        <p className="mt-auto text-[0.8125rem] text-muted">{p.note}</p>
                      )}
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </ul>
          </section>

          {/* ---------- Experience ---------- */}
          <section aria-labelledby="experience" className="border-t border-line py-16 md:py-24">
            <SectionHead id="experience" kicker="Experience" title="Web work since 2019." />
            <ol className="border-t border-line">
              {experience.map((job, i) => (
                <Reveal
                  as="li"
                  key={job.company}
                  index={i}
                  className="grid gap-3 border-b border-line py-8 md:grid-cols-[11rem_1fr] md:gap-10"
                >
                  <p className="text-sm text-muted md:pt-1.5">{job.period}</p>
                  <div>
                    <h3 className="text-2xl tracking-[-0.03em] md:text-[1.75rem]">{job.role}</h3>
                    <p className="mt-1 text-[0.9375rem] text-muted">
                      {job.href ? (
                        <a href={job.href} target="_blank" rel="noopener" className="ulink text-ink">
                          {job.company}
                          {NEW_TAB}
                        </a>
                      ) : (
                        job.company
                      )}
                      {job.place ? `, ${job.place}` : ''}
                    </p>
                    <ul className="mt-4 space-y-2 text-[0.9375rem] leading-relaxed">
                      {job.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </ol>
          </section>

          {/* ---------- Skills & education ---------- */}
          <section aria-labelledby="skills" className="border-t border-line py-16 md:py-24">
            <SectionHead id="skills" kicker="Skills" title="From shop front-ends to field devices." />
            <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {skills.map((g, i) => (
                <Reveal key={g.group} index={i} className="min-w-0">
                  <dt className="border-b border-line pb-3 text-sm font-semibold">{g.group}</dt>
                  <dd className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-full border border-line bg-card px-3 py-1 text-sm">
                        {s}
                      </span>
                    ))}
                  </dd>
                </Reveal>
              ))}
            </dl>
            <Reveal className="mt-14 grid gap-8 rounded-3xl border border-line bg-card p-6 sm:grid-cols-2 md:p-8">
              <div>
                <h3 className="text-sm font-semibold text-muted">Education</h3>
                <p className="mt-3 text-xl tracking-[-0.02em]">{education.title}</p>
                <p className="mt-1 text-[0.9375rem] text-muted">
                  {education.school}, {education.place}
                </p>
                <p className="mt-1 text-[0.9375rem] text-muted">{education.detail}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-muted">Languages</h3>
                <ul className="mt-3 space-y-1 text-xl tracking-[-0.02em]">
                  {education.languages.map((l) => (
                    <li key={l.name}>
                      {l.name} <span className="text-[0.9375rem] tracking-normal text-muted">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </section>
        </div>
      </div>

      {/* ---------- Contact ---------- */}
      <section aria-labelledby="contact" className="bg-ink text-paper">
        <div className="mx-auto w-[min(100%-2rem,90rem)] py-20 md:py-32">
          <Reveal>
            <p className="text-sm font-semibold text-white/60">
              <span className="mr-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-accent align-middle" aria-hidden="true" />
              Contact
            </p>
            <h2 id="contact" className="mt-4 max-w-[16ch] text-[clamp(2.4rem,1.2rem+5vw,5.5rem)] leading-[0.95] tracking-[-0.055em]">
              Have a website or an integration in mind?
            </h2>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-white/70">
              Write to me in English or Greek. Freelance projects, full-time roles and integration work are all welcome.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={`mailto:${profile.email}`}
              className="ulink-draw mt-12 inline-block max-w-full break-all text-[clamp(1.25rem,0.7rem+2.6vw,2.75rem)] tracking-[-0.04em] sm:break-normal"
            >
              {profile.email}
            </a>
          </Reveal>
          <Reveal delay={0.16}>
            <ul className="mt-10 flex flex-wrap gap-2">
              <li>
                <a href={profile.phoneHref} className="btn btn-on-dark">
                  <Phone /> {profile.phone}
                </a>
              </li>
              {profile.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener" className="btn btn-on-dark">
                    {l.label}
                    <ArrowUpRight className="arrow arrow-up" />
                    {NEW_TAB}
                  </a>
                </li>
              ))}
              <li>
                <a href={profile.cv} download className="btn bg-paper text-ink">
                  <Download /> Download CV<span className="sr-only"> (PDF)</span>
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
      </main>

      <footer className="bg-ink">
        <div className="mx-auto flex w-[min(100%-2rem,90rem)] flex-wrap items-center justify-between gap-3 border-t border-white/15 py-6 text-sm text-white/60">
          <p>
            © {year} {profile.name}
          </p>
          <p>{profile.location}</p>
          <a href="#top" className="ulink-draw text-white/80">
            Back to top
          </a>
        </div>
      </footer>
    </>
  )
}
