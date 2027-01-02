import type { Metadata } from "next";
import Link from "next/link";
import HomeStage from "@/components/HomeStage";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

export default function Home() {
  return (
    <main>
      {/* The stage shows one project at a time and opens it from a button, so the
          HTML would otherwise hold no links to the case studies. Screen readers and
          crawlers get the full list here; keyboard users already have the stage. */}
      <nav aria-label="All pages" className="sr-only">
        <ul>
          {projects.map((p) => (
            <li key={p.id}>
              {p.externalUrl ? (
                <a href={p.externalUrl} tabIndex={-1}>{p.name}</a>
              ) : (
                <Link href={`/projects/${p.id}`} prefetch={false} tabIndex={-1}>{p.name}</Link>
              )}
              : {p.description}
            </li>
          ))}
          <li>
            <Link href="/about" prefetch={false} tabIndex={-1}>About Melvin Joshy</Link>
          </li>
        </ul>
      </nav>
      <HomeStage />
    </main>
  );
}
