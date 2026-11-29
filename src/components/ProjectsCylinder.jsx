import { Code2 } from 'lucide-react';
import { profile } from '../data/profile';

export function ProjectsCylinder() {
  const { projectsCylinder } = profile;

  return (
    <section
      id="projects"
      className="border-b border-[#27272A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-10 flex items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
            {projectsCylinder.index} // {projectsCylinder.label}
          </span>
          <span className="h-px flex-1 bg-[#27272A]" aria-hidden="true" />
        </div>

        <div className="mb-14 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
            {projectsCylinder.title}
          </h2>
          <p className="mt-3 font-mono text-sm text-[#A1A1AA]">
            {projectsCylinder.subtitle}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {projectsCylinder.items.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between border border-[#27272A] bg-[#121215] p-6 transition-colors hover:border-[#B91C1C]"
            >
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-[#27272A] pb-3 font-mono text-xs text-[#A1A1AA]">
                  <span>{project.id}</span>
                  <span>{project.category}</span>
                </div>

                <div className="mb-3 flex items-center gap-2 text-[#B91C1C]">
                  <Code2 className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase tracking-widest">
                    {project.year}
                  </span>
                </div>

                <h3 className="font-display text-xl font-medium tracking-tight text-[#F4F4F5]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {project.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export { ProjectsCylinder as ProjectsCylinderSection };
