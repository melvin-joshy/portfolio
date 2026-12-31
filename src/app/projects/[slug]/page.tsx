import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { SHARE_IMAGE, SITE_URL } from "@/lib/site";
import { ProjectTemplate } from "@/components/projects/ProjectTemplate";

export function generateStaticParams() {
  // Projects with an externalUrl (e.g. Tempo) live off-site — no internal page.
  return projects.filter((p) => !p.externalUrl).map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.name} · ${project.tag}`;
  const description = project.metaDescription ?? project.description;
  const url = `${SITE_URL}/projects/${project.id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", siteName: "Melvin Joshy", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  // External-only projects never render a case study — bounce to the live site.
  if (project.externalUrl) redirect(project.externalUrl);
  return <ProjectTemplate project={project} />;
}
