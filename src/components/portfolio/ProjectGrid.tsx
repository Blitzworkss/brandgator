"use client";

import { useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";

export function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <>
      <div className="section-head">
        <div>
          <span className="eyebrow">Client Portfolio</span>
          <h2
            className="display"
            style={{
              fontSize: "clamp(2.4rem, 4.4vw, 3.8rem)",
              marginTop: "12px",
              color: "var(--ink-light)",
            }}
          >
            Verified Engagements
          </h2>
        </div>

        <div
          className="filter-bar"
          role="tablist"
          aria-label="Filter Portfolio by Service"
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

      <div className="work-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
