import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { InkRays } from "../components/paper-details";
import { ProjectIndex } from "../components/project-index";
import { ProjectLibrary } from "../components/project-library";
import { SiteFrame } from "../components/site-shell";
import { archiveProjects } from "../lib/project-archive";

export const metadata: Metadata = {
  title: "Projects · Soh Hong Yu",
  description:
    "A searchable catalogue of software, AI systems, games, event builds and experiments by Soh Hong Yu.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Project Index · Soh Hong Yu",
    url: "/projects",
    type: "website",
  },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function single(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  return (
    <SiteFrame>
      <main
        className="site-main catalogue-page secondary-page"
        id="main"
        tabIndex={-1}
      >
        <ProjectLibrary projects={archiveProjects} />
        <header className="catalogue-intro">
          <Link className="back-link" href="/#work">
            <ArrowLeft aria-hidden="true" /> Selected work
          </Link>
          <div className="catalogue-heading">
            <div>
              <div className="catalogue-title paper-note">
                <h1>Project Archive</h1>
                <InkRays />
              </div>
              <p className="catalogue-intro-copy">
                A collection of projects, experiments and ongoing ideas.
              </p>
            </div>
            <Link className="archive-highlight" href="/#hackathons">
              Events and awards <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </header>
        <ProjectIndex
          projects={archiveProjects}
          initialSearch={{
            q: single(params.q),
            category: single(params.category),
            year: single(params.year),
          }}
        />
      </main>
    </SiteFrame>
  );
}
