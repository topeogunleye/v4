import type { Metadata } from 'next';
import Link from 'next/link';
import { archive } from '@/lib/content';
import { ArrowUpRight } from '@/components/Icons';
import { TagList } from '@/components/Tag';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Project archive' };

export default function Archive() {
  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24">
      <Link href="/" className="group mb-2 inline-flex items-center text-sm font-semibold text-accent">
        <span className="mr-1 transition group-hover:-translate-x-1">←</span> {site.name}
      </Link>
      <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">All projects</h1>

      <table className="mt-12 w-full border-collapse text-left">
        <thead className="sticky top-0 z-10 border-b border-slate-300/10 bg-navy-900/75 backdrop-blur">
          <tr className="text-sm text-slate-200">
            <th className="py-4 pr-8 font-semibold">Project</th>
            <th className="hidden py-4 pr-8 font-semibold md:table-cell">What it is</th>
            <th className="hidden py-4 pr-8 font-semibold lg:table-cell">Built with</th>
            <th className="py-4 font-semibold">Links</th>
          </tr>
        </thead>
        <tbody>
          {archive.map((p) => (
            <tr key={p.title} className="border-b border-slate-300/10 align-top transition hover:bg-slate-800/40">
              <td className="py-4 pr-8 font-semibold text-slate-200">{p.title}</td>
              <td className="hidden py-4 pr-8 text-sm md:table-cell">{p.description}</td>
              <td className="hidden py-4 pr-8 lg:table-cell">
                <TagList tags={p.tags} />
              </td>
              <td className="py-4 text-sm">
                <ul className="flex flex-col gap-1">
                  {p.live && (
                    <li>
                      <a href={p.live} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-slate-200 hover:text-accent">
                        Live <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </li>
                  )}
                  {p.github && (
                    <li>
                      <a href={p.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-slate-200 hover:text-accent">
                        Code <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </li>
                  )}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
