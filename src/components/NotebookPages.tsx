import React from 'react';
import { PortfolioData } from '../data/portfolioData';

const stopDrag = (e: React.PointerEvent | React.MouseEvent) => {
  e.stopPropagation();
};

interface ExperiencePageProps {
  data: PortfolioData;
}

/**
 * Page 01: Experience — written naturally on ruled lines with margin numbers.
 */
export const ExperiencePage: React.FC<ExperiencePageProps> = ({ data }) => {
  return (
    <div className="pt-2.5 pr-5 sm:pr-8 pb-4 space-y-4 sm:space-y-5">
      {data.experience.map((item, idx) => (
        <article key={item.id} className="relative pl-[48px] sm:pl-[68px]">
          {/* Handwritten margin number in left red margin */}
          <span
            aria-hidden="true"
            className="font-hand-title pencil-muted absolute top-0 left-[12px] sm:left-[20px] text-[1.2rem] sm:text-[1.35rem] leading-[28px]"
          >
            0{idx + 1}.
          </span>

          {/* Role & Period header line */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 leading-[28px]">
            <h3 className="font-hand-title pencil-text text-[1.45rem] sm:text-[1.68rem] font-bold leading-[28px]">
              {item.role}
            </h3>
            <span className="font-pencil pencil-muted text-[0.86rem] sm:text-[0.95rem] leading-[28px]">
              {item.period}
            </span>
          </div>

          {/* Company & location */}
          <div className="font-pencil pencil-muted -mt-0.5 text-[0.94rem] sm:text-[1.02rem] leading-[28px]">
            <span className="pencil-text underline decoration-[#3b3731]/40 decoration-wavy underline-offset-3">
              {item.company}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{item.location}</span>
          </div>

          {/* Handwritten bullet lines */}
          <ul className="mt-0.5 space-y-0.5">
            {item.bullets.map((bullet, bIdx) => (
              <li
                key={bIdx}
                className="font-pencil pencil-text relative pl-4 text-[0.9rem] sm:text-[0.99rem] leading-[28px]"
              >
                <span aria-hidden="true" className="absolute left-0 pencil-muted">
                  –
                </span>
                {bullet}
              </li>
            ))}
          </ul>

          {/* Inline unboxed stack note */}
          <p className="font-pencil pencil-muted mt-0.5 text-[0.82rem] sm:text-[0.9rem] leading-[28px] italic">
            tools: {item.stack}
          </p>
        </article>
      ))}
    </div>
  );
};

interface ProjectsPageProps {
  data: PortfolioData;
}

/**
 * Page 02: Projects — handwritten engineering entries with clickable pencil-written links.
 */
export const ProjectsPage: React.FC<ProjectsPageProps> = ({ data }) => {
  return (
    <div className="pt-2.5 pr-5 sm:pr-8 pb-4 space-y-4 sm:space-y-5">
      {data.projects.map((project, idx) => (
        <article key={project.id} className="relative pl-[48px] sm:pl-[68px]">
          {/* Handwritten index mark in left margin */}
          <span
            aria-hidden="true"
            className="font-hand-title pencil-muted absolute top-0 left-[12px] sm:left-[20px] text-[1.22rem] sm:text-[1.35rem] leading-[28px]"
          >
            #{idx + 1}
          </span>

          {/* Project title & year */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 leading-[28px]">
            <h3 className="font-hand-title pencil-text text-[1.45rem] sm:text-[1.68rem] font-bold leading-[28px]">
              {project.title}
            </h3>
            <span className="font-pencil pencil-muted text-[0.86rem] sm:text-[0.94rem] leading-[28px]">
              {project.year}
            </span>
          </div>

          {/* Handwritten summary */}
          <p className="font-pencil pencil-text text-[0.91rem] sm:text-[1rem] leading-[28px]">
            {project.summary}
          </p>

          {/* Key outcome note */}
          <p className="font-pencil pencil-text text-[0.88rem] sm:text-[0.96rem] leading-[28px]">
            <span className="pencil-muted">note: </span>
            {project.highlight}
          </p>

          {/* Inline stack */}
          <p className="font-pencil pencil-muted text-[0.83rem] sm:text-[0.9rem] leading-[28px]">
            built with: {project.stack}
          </p>

          {/* Clickable pencil-written links */}
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 text-[0.9rem] sm:text-[0.98rem] leading-[28px]">
            {project.liveUrl && project.liveLabel && (
              <span className="inline-flex items-baseline gap-1.5">
                <span className="font-pencil pencil-muted">live →</span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-no-drag="true"
                  onPointerDown={stopDrag}
                  onClick={stopDrag}
                  className="pencil-link font-pencil"
                >
                  {project.liveLabel}
                </a>
              </span>
            )}
            {project.repoUrl && project.repoLabel && (
              <span className="inline-flex items-baseline gap-1.5">
                <span className="font-pencil pencil-muted">code →</span>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-no-drag="true"
                  onPointerDown={stopDrag}
                  onClick={stopDrag}
                  className="pencil-link font-pencil"
                >
                  {project.repoLabel}
                </a>
              </span>
            )}
          </div>
        </article>
      ))}
    </div>
  );
};

interface AchievementsSkillsPageProps {
  data: PortfolioData;
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onCloseBook: () => void;
}

/**
 * Page 03: Achievements & Skills — handwritten stars in the left margin,
 * categorized skills with graphite tally marks, and clickable pencil contact.
 */
export const AchievementsSkillsPage: React.FC<AchievementsSkillsPageProps> = ({
  data,
  copiedEmail,
  onCopyEmail,
  onCloseBook,
}) => {
  return (
    <div className="pt-2 pr-5 sm:pr-8 pb-5 space-y-4">
      {/* Section A: Achievements */}
      <section className="space-y-2">
        <div className="pl-[48px] sm:pl-[68px]">
          <h3 className="font-hand-title pencil-text text-[1.45rem] sm:text-[1.65rem] font-bold leading-[28px]">
            Achievements & Milestones
          </h3>
        </div>

        <ul className="space-y-1.5">
          {data.achievements.map((ach) => (
            <li key={ach.id} className="relative pl-[48px] sm:pl-[68px]">
              {/* Hand-drawn star in left red margin */}
              <span
                aria-hidden="true"
                className="font-pencil pencil-muted absolute top-0 left-[14px] sm:left-[23px] text-[0.95rem] leading-[28px]"
              >
                ★
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 leading-[28px]">
                <span className="font-pencil pencil-text font-bold text-[0.94rem] sm:text-[1.03rem] leading-[28px]">
                  {ach.title}
                </span>
                <span className="font-pencil pencil-muted text-[0.84rem] sm:text-[0.92rem] leading-[28px]">
                  {ach.year}
                </span>
              </div>
              <p className="font-pencil pencil-muted -mt-0.5 text-[0.86rem] sm:text-[0.94rem] leading-[28px]">
                {ach.detail}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Hand-sketched graphite divider */}
      <div className="pl-[48px] sm:pl-[68px] py-0.5" aria-hidden="true">
        <svg viewBox="0 0 320 10" className="h-[8px] w-full opacity-45" preserveAspectRatio="none">
          <path
            d="M2 5 Q 78 2, 160 5.5 T 318 4.5"
            fill="none"
            stroke="#464038"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />
        </svg>
      </div>

      {/* Section B: Skills */}
      <section className="space-y-2">
        <div className="pl-[48px] sm:pl-[68px]">
          <h3 className="font-hand-title pencil-text text-[1.45rem] sm:text-[1.65rem] font-bold leading-[28px]">
            Technical Skills
          </h3>
        </div>

        <div className="space-y-1.5">
          {data.skills.map((group) => (
            <div key={group.id} className="relative pl-[48px] sm:pl-[68px]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 leading-[28px]">
                <span className="font-hand-title pencil-text text-[1.3rem] sm:text-[1.45rem] font-bold leading-[28px]">
                  {group.category}
                </span>
                {/* Subtle handwritten graphite tally strokes */}
                <span
                  aria-label={`Comfort level ${group.proficiencyMarks} of 5`}
                  className="font-pencil pencil-muted text-[0.82rem] tracking-[0.12em] leading-[28px]"
                >
                  {'/'.repeat(group.proficiencyMarks)}
                </span>
              </div>
              <p className="font-pencil pencil-text -mt-0.5 text-[0.9rem] sm:text-[0.98rem] leading-[28px]">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiet handwritten closing line & clickable pencil email + close action */}
      <div className="pl-[48px] sm:pl-[68px] pt-2 leading-[28px]">
        <p className="font-pencil pencil-muted text-[0.88rem] sm:text-[0.96rem] italic">
          {data.closingNote}
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[0.92rem] sm:text-[1rem]">
          <span className="inline-flex flex-wrap items-baseline gap-2">
            <button
              type="button"
              data-no-drag="true"
              onPointerDown={stopDrag}
              onClick={(e) => {
                e.stopPropagation();
                onCopyEmail();
              }}
              className="pencil-link font-pencil"
            >
              {data.cover.email}
            </button>
            {copiedEmail && (
              <span className="font-pencil text-[0.82rem] text-[#8c3c32]">copied ✓</span>
            )}
          </span>

          <button
            type="button"
            data-no-drag="true"
            onPointerDown={stopDrag}
            onClick={(e) => {
              e.stopPropagation();
              onCloseBook();
            }}
            className="pencil-link font-pencil text-[0.88rem] sm:text-[0.94rem]"
          >
            close notebook ↩
          </button>
        </div>
      </div>
    </div>
  );
};
