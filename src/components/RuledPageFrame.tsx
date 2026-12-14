import React from 'react';

const PAPER_TEXTURE = '/src/assets/images/aged_vintage_paper_1797255479203.jpg';

interface RuledPageFrameProps {
  heading: string;
  pageNumber: string;
  year: string;
  canFlipNext?: boolean;
  canFlipPrev?: boolean;
  onNextCornerClick?: () => void;
  onPrevEdgeClick?: () => void;
  children: React.ReactNode;
}

/**
 * Authentic vintage ruled notebook right-hand page.
 * Features:
 *  - High-resolution aged cotton paper grain
 *  - Top notebook header margin (handwritten heading + Page / Date block)
 *  - Classic vertical crimson left margin rule
 *  - Horizontal ruled lines aligned to the handwritten pencil baseline
 *  - Realistic curved binding crease shadow and subtle corner peel hint
 */
export const RuledPageFrame: React.FC<RuledPageFrameProps> = ({
  heading,
  pageNumber,
  year,
  canFlipNext = false,
  canFlipPrev = false,
  onNextCornerClick,
  onPrevEdgeClick,
  children,
}) => {
  const stopDrag = (e: React.PointerEvent | React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-r-[8px] rounded-l-[2px] bg-[#f3e9d2] select-none shadow-[inset_0_0_24px_rgba(128,96,54,0.14)]">
      {/* Aged vintage handmade cotton paper texture cropped cleanly (no blend-mode glitches in 3D) */}
      <img
        src={PAPER_TEXTURE}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full scale-[1.26] object-cover object-center opacity-45"
      />

      {/* Warm paper patina & binding gutter curve shadow */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(to right, rgba(44,32,20,0.20) 0%, rgba(44,32,20,0.06) 3.5%, rgba(255,250,238,0.18) 10%, rgba(243,233,210,0.15) 55%, rgba(164,132,88,0.14) 100%)',
        }}
      />

      {/* Classic vertical crimson left margin line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[38px] sm:left-[54px] z-[5] w-[1.5px] bg-[#b04a44]/38"
      />

      {/* Authentic Notebook Top Header Area (above the horizontal ruling lines) */}
      <div className="relative z-20 flex h-[62px] sm:h-[74px] shrink-0 items-end justify-between border-b-[1.5px] border-[#b04a44]/38 pl-[48px] sm:pl-[68px] pr-5 sm:pr-8 pb-1.5 sm:pb-2">
        {/* Double thin header underline like classic notebooks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[3px] h-[1px] bg-[#54708a]/28"
        />

        {/* Handwritten Page Heading sitting naturally on the page header */}
        <div className="relative flex items-baseline gap-2.5">
          <h2 className="font-hand-title pencil-text text-[1.95rem] sm:text-[2.4rem] leading-none font-bold tracking-tight">
            {heading}
          </h2>
          {/* Subtle hand-drawn pencil flourish underline under heading */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 10"
            className="pointer-events-none absolute -bottom-1 left-0 h-[7px] w-[108%] opacity-65"
            preserveAspectRatio="none"
          >
            <path
              d="M2 6.5 Q 35 2.5, 68 5.8 T 118 4.2"
              fill="none"
              stroke="#3b3731"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Printed Page & Date header prompt filled in with pencil */}
        <div className="flex flex-col items-end leading-tight pb-0.5">
          <div className="flex items-baseline gap-1.5">
            <span className="font-label text-[8px] sm:text-[9px] tracking-[0.14em] text-[#7a6f60]/85 uppercase">
              Page
            </span>
            <span className="font-pencil pencil-text text-[0.95rem] sm:text-[1.08rem] leading-none">
              {pageNumber}
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-label text-[8px] sm:text-[9px] tracking-[0.14em] text-[#7a6f60]/85 uppercase">
              Date
            </span>
            <span className="font-pencil pencil-muted text-[0.8rem] sm:text-[0.88rem] leading-none">
              {year}
            </span>
          </div>
        </div>
      </div>

      {/* Ruled Notebook Body */}
      <div className="ruled-paper-lines page-scroll relative z-20 min-h-0 flex-1 overflow-y-auto pb-8">
        {children}
      </div>

      {/* Subtle tactile left-edge zone to click back (no web button chrome) */}
      {canFlipPrev && onPrevEdgeClick && (
        <button
          type="button"
          aria-label="Turn to previous page"
          data-no-drag="true"
          onPointerDown={stopDrag}
          onClick={(e) => {
            e.stopPropagation();
            onPrevEdgeClick();
          }}
          className="absolute bottom-2 left-2 z-30 cursor-pointer px-1.5 py-1 font-pencil text-[0.82rem] text-[#625b51]/70 transition-colors hover:text-[#2a2723] focus-visible:outline-2 focus-visible:outline-[#8c3c32]"
        >
          ←
        </button>
      )}

      {/* Subtle dog-eared bottom-right corner curl hint for next page */}
      {canFlipNext && onNextCornerClick && (
        <button
          type="button"
          aria-label="Turn to next page"
          data-no-drag="true"
          onPointerDown={stopDrag}
          onClick={(e) => {
            e.stopPropagation();
            onNextCornerClick();
          }}
          className="corner-peel absolute right-0 bottom-0 z-30 h-11 w-11 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8c3c32]"
          title="Swipe left or click corner to turn page"
        >
          <span
            aria-hidden="true"
            className="block h-full w-full"
            style={{
              background:
                'linear-gradient(315deg, rgba(164,136,96,0.34) 0%, rgba(235,222,194,0.92) 44%, rgba(255,250,238,0.8) 50%, transparent 52%)',
              boxShadow: '-2px -2px 5px rgba(58,42,24,0.12)',
              borderTopLeftRadius: '4px',
            }}
          />
        </button>
      )}
    </div>
  );
};

interface BlankPaperBackProps {
  pageHint?: string;
}

/**
 * Reverse (left-hand) face of turned paper sheets.
 * Authentic blank vintage ruled paper so desktop users get rich physical
 * open-notebook depth on the left edge while zero vital info sits off-screen.
 */
export const BlankPaperBack: React.FC<BlankPaperBackProps> = ({ pageHint }) => {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-l-[8px] rounded-r-[2px] bg-[#eee3cb] select-none shadow-[inset_0_0_22px_rgba(120,90,50,0.14)]">
      <img
        src={PAPER_TEXTURE}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full -scale-x-[1.26] scale-y-[1.26] object-cover object-center opacity-40"
      />

      {/* Subtle spine crease shadow along the RIGHT edge (since this is the left page) */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(to left, rgba(44,32,20,0.24) 0%, rgba(44,32,20,0.08) 4%, rgba(255,250,238,0.1) 10%, transparent 22%)',
        }}
      />

      {/* Matching top header rule and ruled lines */}
      <div className="relative z-10 h-[62px] sm:h-[74px] border-b-[1.5px] border-[#b04a44]/25">
        <div className="absolute inset-x-0 bottom-[3px] h-[1px] bg-[#54708a]/20" />
      </div>
      <div className="ruled-paper-lines relative z-10 h-[calc(100%-62px)] sm:h-[calc(100%-74px)] opacity-75">
        {pageHint && (
          <div className="absolute right-6 bottom-6 font-pencil pencil-muted text-[0.88rem] opacity-55">
            {pageHint}
          </div>
        )}
      </div>
    </div>
  );
};
