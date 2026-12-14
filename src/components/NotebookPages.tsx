import React from 'react';
import { ExperienceItem, PortfolioData, ProjectItem } from '../data/portfolioData';

const stopDrag = (e: React.PointerEvent | React.MouseEvent) => {
  e.stopPropagation();
};

const HandDivider: React.FC = () => (
  <div className="pl-[42px] sm:pl-[64px]" aria-hidden="true">
    <svg viewBox="0 0 300 8" className="h-[6px] w-full opacity-45" preserveAspectRatio="none">
      <path
        d="M2 4 Q 76 1.5, 150 4.5 T 298 3.5"
        fill="none"
        stroke="#1b3b6f"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="6 4"
      />
    </svg>
  </div>
);

const ExperienceBlock: React.FC<{ item: ExperienceItem; index: number }> = ({
  item,
  index,
}) => (
  <article className="relative pl-[42px] sm:pl-[64px]">
    {/* Handwritten index in left crimson margin */}
    <span
      aria-hidden="true"
      className="font-hand-title pencil-muted absolute top-0 left-[9px] sm:left-[18px] text-[1rem] sm:text-[1.3rem] leading-[22px] sm:leading-[27px]"
    >
      0{index + 1}.
    </span>

    {/* Role & Period */}
    <div className="flex flex-wrap items-baseline justify-between gap-x-2 leading-[22px] sm:leading-[27px]">
      <h3 className="font-hand-title pencil-text text-[1.18rem] sm:text-[1.55rem] font-bold leading-[22px] sm:leading-[27px]">
        {item.role}
      </h3>
      <span className="font-pencil pencil-muted text-[0.7rem] sm:text-[0.86rem] leading-[22px] sm:leading-[27px]">
        {item.period}
      </span>
    </div>

    {/* Company & Location */}
    <div className="font-pencil pencil-muted text-[0.77rem] sm:text-[0.94rem] leading-[22px] sm:leading-[27px]">
      <span className="pencil-text underline decoration-[#1b3b6f]/45 decoration-wavy underline-offset-2">
        {item.company}
      </span>
      <span aria-hidden="true"> · </span>
      <span>{item.location}</span>
    </div>

    {/* Handwritten bullets */}
    <ul className="mt-0.5">
      {item.bullets.map((bullet, bIdx) => (
        <li
          key={bIdx}
          className="font-pencil pencil-text relative pl-3.5 text-[0.75rem] sm:text-[0.93rem] leading-[22px] sm:leading-[27px]"
        >
          <span aria-hidden="true" className="absolute left-0 pencil-muted">
            –
          </span>
          <span className="font-bold">{bullet.label}: </span>
          {bullet.text}
        </li>
      ))}
    </ul>

    {/* Inline stack note */}
    <p className="font-pencil pencil-muted text-[0.68rem] sm:text-[0.84rem] leading-[22px] sm:leading-[27px] italic">
      stack: {item.stack}
    </p>
  </article>
);

const ProjectSheet: React.FC<{ project: ProjectItem; index: number }> = ({
  project,
  index,
}) => (
  <div className="pt-1.5 sm:pt-2 pr-4 sm:pr-7">
    <article className="relative pl-[42px] sm:pl-[64px]">
      {/* Handwritten project index in left crimson margin */}
      <span
        aria-hidden="true"
        className="font-hand-title pencil-muted absolute top-0 left-[10px] sm:left-[18px] text-[1.05rem] sm:text-[1.35rem] leading-[22px] sm:leading-[27px]"
      >
        #{index + 1}
      </span>

      {/* Project Title */}
      <h3 className="font-hand-title pencil-text text-[1.28rem] sm:text-[1.68rem] font-bold leading-[22px] sm:leading-[27px]">
        {project.title}
      </h3>

      {/* Subtitle */}
      <p className="font-pencil pencil-muted text-[0.74rem] sm:text-[0.9rem] leading-[22px] sm:leading-[27px]">
        {project.subtitle}
      </p>

      {/* Stack */}
      <p className="font-pencil pencil-muted text-[0.69rem] sm:text-[0.84rem] leading-[22px] sm:leading-[27px] italic">
        {project.stack}
      </p>

      {/* Clickable blue-ink repository link */}
      <div className="mb-1 sm:mb-2 text-[0.74rem] sm:text-[0.92rem] leading-[22px] sm:leading-[27px]">
        <span className="font-pencil pencil-muted mr-1.5">repo →</span>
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
      </div>

      {/* Architectural points */}
      <ul className="space-y-0.5 sm:space-y-1">
        {project.points.map((pt, pIdx) => (
          <li
            key={pIdx}
            className="font-pencil pencil-text relative pl-3.5 text-[0.74rem] sm:text-[0.92rem] leading-[22px] sm:leading-[27px]"
          >
            <span aria-hidden="true" className="absolute left-0 pencil-muted">
              –
            </span>
            <span className="font-bold">{pt.label}: </span>
            {pt.text}
          </li>
        ))}
      </ul>
    </article>
  </div>
);

/** Page 01: Summary + Full-time Experience (Leucine Pvt Ltd) */
export const ExperiencePageOne: React.FC<{ data: PortfolioData }> = ({ data }) => (
  <div className="pt-1.5 sm:pt-2 pr-4 sm:pr-7 space-y-2.5 sm:space-y-3.5">
    {/* Handwritten summary note */}
    <section className="relative pl-[42px] sm:pl-[64px]">
      <span
        aria-hidden="true"
        className="font-pencil pencil-muted absolute top-0 left-[11px] sm:left-[20px] text-[0.8rem] sm:text-[0.95rem] leading-[22px] sm:leading-[27px]"
      >
        ★
      </span>
      <p className="font-pencil pencil-text text-[0.75rem] sm:text-[0.92rem] leading-[22px] sm:leading-[27px]">
        {data.summary}
      </p>
    </section>

    <HandDivider />

    {data.experience[0] && <ExperienceBlock item={data.experience[0]} index={0} />}
  </div>
);

/** Page 02: Internship Experience + Education */
export const ExperiencePageTwo: React.FC<{ data: PortfolioData }> = ({ data }) => (
  <div className="pt-1.5 sm:pt-2 pr-4 sm:pr-7 space-y-3 sm:space-y-4">
    {data.experience[1] && <ExperienceBlock item={data.experience[1]} index={1} />}

    <HandDivider />

    {/* Education */}
    <section className="relative pl-[42px] sm:pl-[64px]">
      <span
        aria-hidden="true"
        className="font-pencil pencil-muted absolute top-0 left-[11px] sm:left-[20px] text-[0.8rem] sm:text-[0.95rem] leading-[22px] sm:leading-[27px]"
      >
        ✦
      </span>
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 leading-[22px] sm:leading-[27px]">
        <h3 className="font-hand-title pencil-text text-[1.18rem] sm:text-[1.52rem] font-bold leading-[22px] sm:leading-[27px]">
          Education
        </h3>
        <span className="font-pencil pencil-muted text-[0.7rem] sm:text-[0.86rem] leading-[22px] sm:leading-[27px]">
          {data.education.period}
        </span>
      </div>
      <p className="font-pencil pencil-text text-[0.77rem] sm:text-[0.94rem] font-bold leading-[22px] sm:leading-[27px]">
        {data.education.school}
      </p>
      <p className="font-pencil pencil-muted text-[0.74rem] sm:text-[0.9rem] leading-[22px] sm:leading-[27px]">
        {data.education.degree} · {data.education.location}
      </p>
      <p className="font-pencil pencil-text text-[0.73rem] sm:text-[0.89rem] leading-[22px] sm:leading-[27px] italic">
        focus: {data.education.focus}
      </p>
    </section>
  </div>
);

/** Page 03: Project 1 — Thought Network */
export const ProjectsPageOne: React.FC<{ data: PortfolioData }> = ({ data }) =>
  data.projects[0] ? <ProjectSheet project={data.projects[0]} index={0} /> : null;

/** Page 04: Project 2 — E-Commerce Microservices Platform */
export const ProjectsPageTwo: React.FC<{ data: PortfolioData }> = ({ data }) =>
  data.projects[1] ? <ProjectSheet project={data.projects[1]} index={1} /> : null;

interface SkillsPageProps {
  data: PortfolioData;
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onCloseBook: () => void;
}

/** Page 05: Skills Summary & Closing Contact */
export const SkillsPage: React.FC<SkillsPageProps> = ({
  data,
  copiedEmail,
  onCopyEmail,
  onCloseBook,
}) => (
  <div className="pt-1.5 sm:pt-2 pr-4 sm:pr-7 space-y-1.5 sm:space-y-2.5">
    {data.skills.map((group) => (
      <section key={group.id} className="relative pl-[42px] sm:pl-[64px]">
        <p className="font-pencil pencil-text text-[0.74rem] sm:text-[0.92rem] leading-[22px] sm:leading-[27px]">
          <span className="font-hand-title text-[1.08rem] sm:text-[1.35rem] font-bold">
            {group.category}:{' '}
          </span>
          {group.items.join(' · ')}
        </p>
      </section>
    ))}

    <div className="pt-1">
      <HandDivider />
    </div>

    {/* Handwritten closing note + clickable blue-ink contact links */}
    <div className="pl-[42px] sm:pl-[64px] leading-[22px] sm:leading-[27px]">
      <p className="font-pencil pencil-muted text-[0.72rem] sm:text-[0.88rem] italic">
        {data.closingNote}
      </p>
      <div className="flex flex-wrap items-baseline gap-x-3 text-[0.74rem] sm:text-[0.92rem] leading-[22px] sm:leading-[27px]">
        <span className="inline-flex flex-wrap items-baseline gap-1.5">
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
            <span className="font-pencil text-[0.7rem] sm:text-[0.8rem] text-[#8c3c32]">
              copied ✓
            </span>
          )}
        </span>

        <a
          href={data.cover.phoneHref}
          data-no-drag="true"
          onPointerDown={stopDrag}
          onClick={stopDrag}
          className="pencil-link font-pencil"
        >
          {data.cover.phoneLabel}
        </a>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-[0.74rem] sm:text-[0.9rem] leading-[22px] sm:leading-[27px]">
        <span className="inline-flex items-baseline gap-3">
          <a
            href={data.cover.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-no-drag="true"
            onPointerDown={stopDrag}
            onClick={stopDrag}
            className="pencil-link font-pencil"
          >
            GitHub
          </a>
          <a
            href={data.cover.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-no-drag="true"
            onPointerDown={stopDrag}
            onClick={stopDrag}
            className="pencil-link font-pencil"
          >
            LinkedIn
          </a>
        </span>

        <button
          type="button"
          data-no-drag="true"
          onPointerDown={stopDrag}
          onClick={(e) => {
            e.stopPropagation();
            onCloseBook();
          }}
          className="pencil-link font-pencil"
        >
          close notebook ↩
        </button>
      </div>
    </div>
  </div>
);
