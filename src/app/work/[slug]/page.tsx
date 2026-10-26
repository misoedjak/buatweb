import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PROJECTS,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/projects";
import CaseStudyClient from "@/components/projects/CaseStudyClient";
import ContactSection from "@/components/sections/ContactSection";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.headline}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Misael Imanuel Soedjak`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { next, related } = getAdjacentProjects(slug);

  return (
    <>
      <CaseStudyClient
        project={project}
        nextProject={next}
        relatedProjects={related}
      />
      <ContactSection />
    </>
  );
}
