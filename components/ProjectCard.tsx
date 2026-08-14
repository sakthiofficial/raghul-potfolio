import { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card-bg" style={{ background: project.gradient }} />
      <div className="project-card-overlay" />
      <div className="project-card-content">
        <p className="project-card-category">{project.category}</p>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-year">{project.year}</p>
      </div>
    </article>
  );
}
