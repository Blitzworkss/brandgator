"use client";

import { useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/data/projects";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { cn } from "@/lib/utils";

export function FeaturedWork() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const featuredProjects = PROJECTS.slice(0, 4);
  const visibleProjects =
    activeCategory === "all"
      ? featuredProjects
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section className="work-section" aria-label="Featured Projects">
      <Container>
        <div className="section-head">
          <SectionHeading eyebrow="Selected Work" title="Featured Projects" />

          <div
            className="filter-bar"
            role="tablist"
            aria-label="Filter Featured Projects"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={cn("filter-btn", isSelected && "active")}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <Reveal>
          <div className="work-grid">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Reveal>

        <div className="work-footer-cta">
          <span className="trusted-note">
            Showing verified client engagements. Campaign creatives pending
            upload.
          </span>
          <Button href="/work" variant="outline">
            View Full Portfolio &rarr;
          </Button>
        </div>
      </Container>
    </section>
  );
}
