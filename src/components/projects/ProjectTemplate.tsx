"use client";

import type { Project } from "@/data/projects";
import { getNextProject } from "@/data/projects";
import { ProjectChrome } from "./ProjectChrome";
import { ClientBody } from "./ClientBody";
import { ClientStoryBody } from "./ClientStoryBody";
import { BuildBody } from "./BuildBody";
import { DirtviewBody } from "./DirtviewBody";
import { CaseStudyBody } from "./CaseStudyBody";
import { NextProjectLink } from "./NextProjectLink";

export function ProjectTemplate({ project }: { project: Project }) {
  const next = getNextProject(project.id);

  return (
    <ProjectChrome>
      {project.kind === "client" &&
        (project.id === "dirtview" ? (
          <DirtviewBody />
        ) : project.story ? (
          <ClientStoryBody project={{ ...project, story: project.story }} />
        ) : (
          <ClientBody project={project} />
        ))}
      {project.kind === "build" && <BuildBody project={project} />}
      {project.kind === "case-study" && <CaseStudyBody project={project} />}
      {/* Every project page runs on the same 1040px column, so the next-project link
          shares its edge. The gutter sits on the outer element so the column is a full
          1040 of content. */}
      <div className="px-6 md:px-10">
        <div className="mx-auto w-full max-w-[1040px]">
          {next && <NextProjectLink {...next} />}
        </div>
      </div>
    </ProjectChrome>
  );
}
