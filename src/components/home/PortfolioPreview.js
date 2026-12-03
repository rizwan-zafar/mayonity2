import Link from "next/link";
import { Reveal, SectionHeading } from "@/components/ui/Section";
import { SiteImage } from "@/components/ui/SiteImage";

export function PortfolioPreview({ projects }) {
  if (!projects?.length) return null;

  return (
    <section className="px-5 py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="A Look at What We've Built"
            copy="A selection of products and platforms we have designed and shipped for clients across web, commerce, and mobile."
          />
          <Link href="/portfolio" className="text-sm text-accent">
            View Our Work
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04} className={index === 0 ? "md:col-span-2" : ""}>
              <Link href={`/portfolio/${project.slug}`} className="group block overflow-hidden rounded-[1.75rem] border border-white/10">
                <div className="relative aspect-[16/9] overflow-hidden bg-white/5">
                  <SiteImage
                    src={project.image}
                    alt={`${project.name} project preview`}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/25" />
                  <div className="absolute bottom-0 p-6 md:p-8">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan drop-shadow">{project.category}</p>
                    <h3 className="display mt-2 text-3xl text-white drop-shadow-md md:text-5xl">{project.name}</h3>
                    <p className="mt-2 max-w-xl text-sm text-white/85 drop-shadow">{project.shortDesc}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
