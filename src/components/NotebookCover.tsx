import React from 'react';
import { CoverInfo } from '../data/portfolioData';
import { DeveloperStickers } from './DeveloperStickers';

const CLOTH_TEXTURE = '/src/assets/images/vintage_cloth_cover_1797255481988.jpg';

interface NotebookCoverFrontProps {
  cover: CoverInfo;
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onOpenClick: () => void;
}

export const NotebookCoverFront: React.FC<NotebookCoverFrontProps> = ({
  cover,
  copiedEmail,
  onCopyEmail,
  onOpenClick,
}) => {
  const stopDragPropagation = (e: React.PointerEvent | React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div className="relative h-full w-full overflow-hidden rounded-r-[14px] rounded-l-[3px] bg-[#2a3a30] select-none shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_-2px_0_6px_rgba(0,0,0,0.45)]">
      {/* Generated woven linen bookcloth texture cropped cleanly inside the board */}
      <img
        src={CLOTH_TEXTURE}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.24] object-cover object-center opacity-95"
      />

      {/* Subtle warm lighting & edge wear patina over bookcloth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 32% 22%, rgba(255,244,218,0.10) 0%, rgba(18,26,20,0.18) 62%, rgba(10,16,12,0.44) 100%)',
        }}
      />

      {/* Classic stitched cloth spine hinge along left side */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-[22px] sm:w-[34px]"
        style={{
          background:
            'linear-gradient(to right, rgba(13,20,16,0.72) 0%, rgba(24,36,29,0.42) 55%, rgba(255,255,255,0.08) 76%, rgba(8,14,10,0.68) 84%, rgba(255,255,255,0.06) 92%, transparent 100%)',
        }}
      />

      {/* Blind-debossed vintage cloth frame */}
      <div className="pointer-events-none absolute inset-y-4 right-4 left-8 sm:inset-y-7 sm:right-7 sm:left-13 rounded-[5px] border border-[#17211b]/45 shadow-[inset_1px_1px_0_rgba(255,255,255,0.06)]" />

      {/* Die-cut IT / Developer Vinyl Stickers around the cover corners */}
      <DeveloperStickers />

      {/* Cover content: two authentic pasted notebook label stickers */}
      <div className="relative z-20 flex h-full flex-col justify-between py-7 pr-5 pl-10 sm:py-12 sm:pr-10 sm:pl-16">
        {/* Top subtle debossed volume stamp */}
        <div className="flex items-center justify-between text-[#d7ccb2]/45 font-label text-[9px] sm:text-[11px] tracking-[0.22em] uppercase">
          <span>FIELD NOTEBOOK</span>
          <span>{cover.notebookNo}</span>
        </div>

        {/* Center: Classic School-Notebook Nameplate & Contact Stickers */}
        <div className="my-auto flex flex-col gap-4 sm:gap-7">
          <div
            className="relative -rotate-[0.9deg] rounded-[3px] bg-[#f6efe0] px-3.5 py-3 sm:px-6 sm:py-5 shadow-[0_6px_16px_rgba(12,18,14,0.46),0_1px_2px_rgba(12,18,14,0.35)]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 85% 15%, rgba(210,185,140,0.22), transparent 55%), linear-gradient(180deg, rgba(255,252,245,0.65), rgba(235,221,194,0.45))',
            }}
          >
            {/* Classic crimson double-line printed sticker border */}
            <div className="pointer-events-none absolute inset-[4px] sm:inset-[5px] rounded-[2px] border border-[#8c3c32]/75" />
            <div className="pointer-events-none absolute inset-[7px] sm:inset-[8px] rounded-[1px] border border-[#8c3c32]/35" />

            <div className="relative space-y-2 sm:space-y-3 px-1 sm:px-1.5 py-0.5">
              {/* Name Row */}
              <div className="border-b border-[#8495a8]/45 pb-0.5 sm:pb-1">
                <div className="font-label text-[8px] sm:text-[10px] tracking-[0.18em] text-[#8c3c32]/85 uppercase">
                  Name
                </div>
                <h1 className="font-hand-title pencil-text -mt-0.5 text-[1.75rem] sm:text-[2.7rem] leading-[1.06] font-bold tracking-tight">
                  {cover.name}
                </h1>
              </div>

              {/* Role Row */}
              <div className="border-b border-[#8495a8]/45 pb-0.5 sm:pb-1">
                <div className="font-label text-[8px] sm:text-[10px] tracking-[0.18em] text-[#8c3c32]/85 uppercase">
                  Role / Subject
                </div>
                <p className="font-pencil pencil-text mt-0.5 text-[0.9rem] sm:text-[1.22rem] leading-snug">
                  {cover.role}
                </p>
              </div>

              {/* Location & Year Row */}
              <div className="flex items-baseline justify-between gap-2 pt-0.5">
                <div className="flex items-baseline gap-1.5 sm:gap-2">
                  <span className="font-label text-[8px] sm:text-[10px] tracking-[0.14em] text-[#8c3c32]/80 uppercase">
                    Base:
                  </span>
                  <span className="font-pencil pencil-muted text-[0.8rem] sm:text-[1.02rem]">
                    {cover.location}
                  </span>
                </div>
                <span className="font-pencil pencil-muted text-[0.8rem] sm:text-[0.98rem]">
                  {cover.year}
                </span>
              </div>
            </div>
          </div>

          {/* Lower: Smaller Adhesive Contact Details Sticker */}
          <div
            className="relative ml-1.5 sm:ml-4 rotate-[0.75deg] rounded-[3px] bg-[#f4ebd8] px-3.5 py-2.5 sm:px-5 sm:py-4 shadow-[0_5px_14px_rgba(12,18,14,0.42),0_1px_2px_rgba(12,18,14,0.3)]"
            style={{
              backgroundImage:
                'linear-gradient(175deg, rgba(255,251,242,0.6), rgba(232,216,186,0.45))',
            }}
          >
            {/* Subtle single ruled sticker frame */}
            <div className="pointer-events-none absolute inset-[4px] sm:inset-[5px] rounded-[1px] border border-[#5e564a]/40" />

            <div className="relative px-1 space-y-1 sm:space-y-2">
              <div className="flex items-center justify-between border-b border-[#8495a8]/40 pb-0.5 sm:pb-1">
                <span className="font-label text-[8px] sm:text-[10px] tracking-[0.18em] text-[#5c5347] uppercase">
                  Contact Details
                </span>
                <span className="font-pencil pencil-muted text-[0.7rem] sm:text-[0.84rem]">
                  if found, write to:
                </span>
              </div>

              {/* Email — click to copy */}
              <div className="flex flex-wrap items-baseline gap-x-1.5 sm:gap-x-2 border-b border-[#8495a8]/30 pb-0.5 sm:pb-1 text-[0.78rem] sm:text-[1.02rem]">
                <span className="font-label text-[8px] sm:text-[9px] text-[#73695b] uppercase">mail</span>
                <button
                  type="button"
                  data-no-drag="true"
                  onPointerDown={stopDragPropagation}
                  onClick={(e) => {
                    e.stopPropagation();
                    onCopyEmail();
                  }}
                  className="pencil-link font-pencil text-left"
                  title="Click to copy email address"
                >
                  {cover.email}
                </button>
                {copiedEmail && (
                  <span className="font-pencil text-[0.72rem] sm:text-[0.82rem] text-[#8c3c32]">
                    copied ✓
                  </span>
                )}
              </div>

              {/* Phone */}
              <div className="flex flex-wrap items-baseline gap-x-1.5 sm:gap-x-2 border-b border-[#8495a8]/30 pb-0.5 sm:pb-1 text-[0.78rem] sm:text-[1.02rem]">
                <span className="font-label text-[8px] sm:text-[9px] text-[#73695b] uppercase">call</span>
                <a
                  href={cover.phoneHref}
                  data-no-drag="true"
                  onPointerDown={stopDragPropagation}
                  onClick={stopDragPropagation}
                  className="pencil-link font-pencil"
                >
                  {cover.phoneLabel}
                </a>
              </div>

              {/* GitHub */}
              <div className="flex flex-wrap items-baseline gap-x-1.5 sm:gap-x-2 border-b border-[#8495a8]/30 pb-0.5 sm:pb-1 text-[0.78rem] sm:text-[1.02rem]">
                <span className="font-label text-[8px] sm:text-[9px] text-[#73695b] uppercase">code</span>
                <a
                  href={cover.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-no-drag="true"
                  onPointerDown={stopDragPropagation}
                  onClick={stopDragPropagation}
                  className="pencil-link font-pencil"
                >
                  {cover.githubLabel}
                </a>
              </div>

              {/* LinkedIn */}
              <div className="flex flex-wrap items-baseline gap-x-1.5 sm:gap-x-2 text-[0.78rem] sm:text-[1.02rem]">
                <span className="font-label text-[8px] sm:text-[9px] text-[#73695b] uppercase">link</span>
                <a
                  href={cover.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-no-drag="true"
                  onPointerDown={stopDragPropagation}
                  onClick={stopDragPropagation}
                  className="pencil-link font-pencil"
                >
                  {cover.linkedinLabel}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-right tactile open cue styled like a small hand-stuck paper slip */}
        <div className="flex items-end justify-end pt-1">
          <button
            type="button"
            data-no-drag="true"
            onPointerDown={stopDragPropagation}
            onClick={(e) => {
              e.stopPropagation();
              onOpenClick();
            }}
            className="group relative -rotate-[1.2deg] cursor-pointer rounded-[2px] bg-[#efe5ce]/92 px-2.5 py-0.5 sm:px-3 sm:py-1 shadow-[0_2px_6px_rgba(0,0,0,0.35)] transition-transform duration-150 hover:-translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2e8d2]"
          >
            <span className="font-pencil pencil-text text-[0.78rem] sm:text-[0.96rem]">
              ← swipe left to open
            </span>
          </button>
        </div>
      </div>

      {/* Subtle cloth rim bevel on right edge */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[3px] bg-gradient-to-l from-black/35 to-transparent" />
    </div>
  );
};

interface NotebookCoverInsideProps {
  cover: CoverInfo;
}

/**
 * Inside Front Cover (Left-hand face once opened).
 * Visible partially on laptops/desktops for physical open-book depth.
 */
export const NotebookCoverInside: React.FC<NotebookCoverInsideProps> = ({ cover }) => {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-l-[14px] rounded-r-[3px] bg-[#2a3a30] p-[10px] sm:p-[13px] select-none">
      {/* Cloth turn-in border */}
      <img
        src={CLOTH_TEXTURE}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.24] object-cover opacity-85"
      />

      {/* Pasted cream kraft endpaper inside cover */}
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[6px] bg-[#e9ddc2] p-6 sm:p-8 shadow-[inset_0_0_24px_rgba(70,52,32,0.16)]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(96,76,52,0.06) 1px, transparent 0), linear-gradient(to left, rgba(44,32,20,0.22) 0%, rgba(44,32,20,0.06) 10%, transparent 24%)',
          backgroundSize: '18px 18px, 100% 100%',
        }}
      >
        <div className="ml-auto max-w-[240px] pt-10 text-right opacity-85">
          <div className="inline-block border border-[#6b5c48]/45 px-4 py-3 text-center">
            <div className="font-label text-[9px] tracking-[0.22em] text-[#6b5c48] uppercase">
              Ex Libris
            </div>
            <div className="font-hand-title pencil-text mt-1 text-[1.4rem] leading-tight">
              {cover.name}
            </div>
            <div className="font-pencil pencil-muted mt-1 text-[0.82rem] leading-snug">
              {cover.availabilityNote}
            </div>
          </div>
        </div>

        <div className="ml-auto text-right font-pencil pencil-muted text-[0.84rem] opacity-75">
          swipe right to close cover →
        </div>
      </div>
    </div>
  );
};
