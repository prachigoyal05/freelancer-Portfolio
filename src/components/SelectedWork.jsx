import { projects } from "../data/projects";
import SectionHeading from "./SectionHeading";
import ProjectShowcase from "./ProjectShowcase";

export default function SelectedWork() {
  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="container-px mx-auto">
        <SectionHeading eyebrow="Selected Work" title="A few things I've built." />

        <div className="mt-14 md:mt-20">
          {projects.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
