import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { PageHeader } from "@/components/ui";
import { projects } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects built at hackathons and through university coursework.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I've built."
        intro="Full-stack web and desktop applications from hackathons and university coursework. More coming soon."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <div key={p.slug} className="animate-rise" style={{ animationDelay: `${i * 90}ms` }}>
            <ProjectCard project={p} />
          </div>
        ))}
      </div>
    </>
  );
}
