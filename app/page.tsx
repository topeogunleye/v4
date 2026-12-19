import { Sidebar } from '@/components/Sidebar';
import { Spotlight } from '@/components/Spotlight';
import { Section } from '@/components/Section';
import { TagList } from '@/components/Tag';
import { ArrowUpRight } from '@/components/Icons';
import { site } from '@/lib/site';
import Link from 'next/link';
import Image from 'next/image';
import {
  stats, about, jobs, caseStudies, featuredProjects, process, posts, testimonials, faq,
} from '@/lib/content';

const linkCls =
  'font-medium text-slate-200 hover:text-accent focus-visible:text-accent';

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className={`inline-flex items-baseline gap-1 ${linkCls}`}>
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 translate-y-px" />
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="absolute left-0 top-0 -translate-x-full rounded bg-accent px-4 py-3 text-sm font-bold text-navy-900 focus:translate-x-0"
      >
        Skip to content
      </a>
      <Spotlight />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Sidebar />
          <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
            <Section id="about" title="About">
              <div className="space-y-4">
                {about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-slate-800 pt-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="text-3xl font-bold tracking-tight text-slate-200">{s.value}</dt>
                    <dd className="mt-1 text-sm leading-snug">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section id="experience" title="Experience">
              <ol className="group/list">
                {jobs.map((j) => (
                  <li key={j.title + j.company} className="mb-12">
                    <div className="group relative grid gap-2 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50" />
                      <p className="z-10 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                        {j.range}
                      </p>
                      <div className="z-10 sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          {j.url ? (
                            <ExtLink href={j.url}>
                              {j.title} · {j.company}
                            </ExtLink>
                          ) : (
                            <span>
                              {j.title} · {j.company}
                            </span>
                          )}
                        </h3>
                        <p className="mt-2 text-sm leading-normal">{j.summary}</p>
                        <TagList tags={j.tags} />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <a href={site.resume} className={`${linkCls} inline-flex items-center gap-1 group`}>
                View full résumé <ArrowUpRight />
              </a>
            </Section>

            <Section id="case-studies" title="Case studies">
              <div className="space-y-16">
                {caseStudies.map((c) => (
                  <article key={c.id} id={c.id} className="rounded-lg border border-slate-800 bg-slate-900/40 p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">{c.kicker}</p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug text-slate-200">{c.title}</h3>
                    <h4 className="mt-5 text-xs font-bold uppercase tracking-widest text-slate-500">The problem</h4>
                    <p className="mt-1 text-sm leading-relaxed">{c.problem}</p>
                    <h4 className="mt-5 text-xs font-bold uppercase tracking-widest text-slate-500">What I did</h4>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-accent">
                      {c.did.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <h4 className="mt-5 text-xs font-bold uppercase tracking-widest text-slate-500">Result</h4>
                    <p className="mt-1 text-sm leading-relaxed">{c.result}</p>
                    <TagList tags={c.tags} />
                    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      {c.links.map((l) => (
                        <li key={l.url}>
                          <ExtLink href={l.url}>{l.label}</ExtLink>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Section>

            <Section id="projects" title="Projects">
              <ul className="group/list">
                {featuredProjects.map((p) => (
                  <li key={p.title} className="mb-12">
                    <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50" />
                      {p.image && (
                        <Image
                          src={p.image}
                          alt={`Screenshot of ${p.title}`}
                          width={400}
                          height={225}
                          className="z-10 rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1"
                        />
                      )}
                      <div className="z-10 sm:order-2 sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          {p.live ? <ExtLink href={p.live}>{p.title}</ExtLink> : p.title}
                        </h3>
                        <p className="mt-2 text-sm leading-normal">{p.description}</p>
                        {p.github && (
                          <p className="mt-2 text-sm">
                            <ExtLink href={p.github}>Source code</ExtLink>
                          </p>
                        )}
                        <TagList tags={p.tags} />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/archive/" className={`${linkCls} inline-flex items-center gap-1`}>
                View full project archive <ArrowUpRight />
              </Link>
            </Section>

            <Section id="process" title="How I work">
              <ol className="grid gap-8 sm:grid-cols-2">
                {process.map((s) => (
                  <li key={s.step}>
                    <p className="text-sm font-bold text-accent">{s.step}</p>
                    <h3 className="mt-1 font-medium text-slate-200">{s.title}</h3>
                    <p className="mt-2 text-sm leading-normal">{s.text}</p>
                  </li>
                ))}
              </ol>
            </Section>

            {testimonials.length > 0 && (
              <Section id="kind-words" title="Kind words">
                <ul className="space-y-6">
                  {testimonials.map((t) => (
                    <li key={t.name}>
                      <blockquote className="text-sm leading-relaxed">“{t.quote}”</blockquote>
                      <p className="mt-2 text-sm font-medium text-slate-200">
                        {t.name}, <span className="font-normal">{t.role}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            <Section id="writing" title="Writing">
              {posts.length === 0 ? (
                <p className="text-sm">
                  Articles on building fintech backends in TypeScript are on the way. Follow along on{' '}
                  <ExtLink href="https://github.com/topeogunleye">GitHub</ExtLink>.
                </p>
              ) : (
                <ul className="space-y-4">
                  {posts.map((p) => (
                    <li key={p.url} className="grid gap-1 sm:grid-cols-8 sm:gap-8 md:gap-4">
                      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">{p.date}</span>
                      <span className="sm:col-span-6">
                        <ExtLink href={p.url}>{p.title}</ExtLink>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Section>

            <Section id="faq" title="FAQ">
              <div className="divide-y divide-slate-800 border-y border-slate-800">
                {faq.map((f) => (
                  <details key={f.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-200 [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span className="text-accent transition group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>

              <div className="mt-16 rounded-lg border border-slate-800 bg-slate-900/40 p-6">
                <h3 className="text-xl font-semibold text-slate-200">Have a role or project in mind?</h3>
                <p className="mt-2 text-sm leading-relaxed">
                  Tell me what you are building. I will reply with honest thoughts and a clear next step.
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-4 inline-block rounded-md bg-accent px-4 py-2 text-sm font-semibold text-navy-900 transition hover:brightness-110"
                >
                  {site.email}
                </a>
              </div>
            </Section>

            <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
              <p>
                Designed with inspiration from the portfolios of{' '}
                <ExtLink href="https://brittanychiang.com/">Brittany Chiang</ExtLink> and{' '}
                <ExtLink href="https://davidjohn.futurdevs.com/">David John</ExtLink>. Built with Next.js and Tailwind CSS,
                set in Inter, and deployed on Netlify. © {new Date().getFullYear()} {site.name}.
              </p>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
