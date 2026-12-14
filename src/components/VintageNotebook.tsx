import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { notebookSounds } from '../audio/notebookSounds';
import { PortfolioData } from '../data/portfolioData';
import { NotebookCoverFront, NotebookCoverInside } from './NotebookCover';
import {
  AchievementsSkillsPage,
  ExperiencePage,
  ProjectsPage,
} from './NotebookPages';
import { BlankPaperBack, RuledPageFrame } from './RuledPageFrame';

const DESK_TEXTURE = '/src/assets/images/warm_oak_desk_1797255480985.jpg';

const MAX_PAGE = 3; // 0 = Cover, 1 = Experience, 2 = Projects, 3 = Achievements & Skills

interface DragState {
  sheetIndex: number; // 0, 1, or 2
  progress: number; // 0 (flat right) -> 1 (turned flat left)
  direction: 'next' | 'prev';
}

interface SectionTab {
  page: number;
  label: string;
  topPercent: number;
  paperTint: string;
  activeTint: string;
}

const SECTION_TABS: SectionTab[] = [
  {
    page: 0,
    label: 'Cover',
    topPercent: 14,
    paperTint: '#dfd2b6',
    activeTint: '#efe4cc',
  },
  {
    page: 1,
    label: 'Experience',
    topPercent: 32,
    paperTint: '#e7dac0',
    activeTint: '#f5ebd6',
  },
  {
    page: 2,
    label: 'Projects',
    topPercent: 52,
    paperTint: '#e3d5b7',
    activeTint: '#f4e8cf',
  },
  {
    page: 3,
    label: 'Skills',
    topPercent: 70,
    paperTint: '#ded0b2',
    activeTint: '#f2e6cb',
  },
];

interface VintageNotebookProps {
  data: PortfolioData;
}

export const VintageNotebook: React.FC<VintageNotebookProps> = ({ data }) => {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [animatingSheet, setAnimatingSheet] = useState<number | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [viewport, setViewport] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  const currentPageRef = useRef(currentPage);
  currentPageRef.current = currentPage;

  const isCascadingRef = useRef(false);
  const cascadeTimersRef = useRef<number[]>([]);
  const animTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  // Pointer gesture tracking
  const pointerRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    startTime: number;
    intent: 'undecided' | 'horizontal' | 'vertical';
    drag: DragState | null;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startTime: 0,
    intent: 'undecided',
    drag: null,
  });

  // Track viewport size for precise right-page-focused framing
  useEffect(() => {
    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      cascadeTimersRef.current.forEach((id) => window.clearTimeout(id));
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Compute generous single-page dimensions so closed & open pages stay equally crisp
  const { pageWidth, pageHeight, isMobile } = useMemo(() => {
    const mobile = viewport.w < 768;
    if (mobile) {
      // Leave slim spine margin on left + protruding tabs space on right
      const maxH = Math.min(viewport.h * 0.9, 710);
      const maxW = Math.min(viewport.w - 54, 430);
      const w = Math.max(270, Math.min(maxW, maxH * 0.72));
      const h = Math.max(440, Math.min(maxH, w / 0.66));
      return { pageWidth: Math.round(w), pageHeight: Math.round(h), isMobile: true };
    }

    // Laptop / Desktop: large, zoomed-in right-page hero (~540-630px wide)
    const maxH = Math.min(viewport.h * 0.9, 835);
    const idealW = maxH * 0.74;
    const maxW = Math.min(viewport.w * 0.6, 630);
    const w = Math.max(440, Math.min(idealW, maxW));
    const h = Math.min(maxH, w / 0.72);
    return { pageWidth: Math.round(w), pageHeight: Math.round(h), isMobile: false };
  }, [viewport]);

  // Trigger brief top-layer elevation while a sheet animates to its resting angle
  const markSheetAnimating = useCallback((sheetIndex: number) => {
    setAnimatingSheet(sheetIndex);
    if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    animTimerRef.current = window.setTimeout(() => {
      setAnimatingSheet(null);
    }, 640);
  }, []);

  const clearCascade = useCallback(() => {
    cascadeTimersRef.current.forEach((id) => window.clearTimeout(id));
    cascadeTimersRef.current = [];
    isCascadingRef.current = false;
  }, []);

  const stepToPage = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(MAX_PAGE, target));
      const start = currentPageRef.current;
      if (clamped === start) return;

      clearCascade();
      const direction: 'next' | 'prev' = clamped > start ? 'next' : 'prev';
      const steps = Math.abs(clamped - start);

      if (steps === 1) {
        const turningIndex = direction === 'next' ? start : start - 1;
        markSheetAnimating(turningIndex);
        setCurrentPage(clamped);
        if (clamped === 0) {
          notebookSounds.playBookClose();
        } else {
          notebookSounds.playPageFlip(direction);
        }
        return;
      }

      // Multi-page jump via protruding tabs or "close notebook": crisp staggered cascade
      isCascadingRef.current = true;
      for (let s = 1; s <= steps; s++) {
        const nextPageValue = direction === 'next' ? start + s : start - s;
        const turningIndex = direction === 'next' ? start + s - 1 : start - s;
        const delay = (s - 1) * 155;

        const timerId = window.setTimeout(() => {
          markSheetAnimating(turningIndex);
          setCurrentPage(nextPageValue);
          if (nextPageValue === 0) {
            notebookSounds.playBookClose();
          } else {
            notebookSounds.playPageFlip(direction, 0.85);
          }
          if (s === steps) {
            isCascadingRef.current = false;
          }
        }, delay);

        cascadeTimersRef.current.push(timerId);
      }
    },
    [clearCascade, markSheetAnimating],
  );

  // Keyboard navigation (← / → to flip pages, M to toggle sound quietly)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepToPage(currentPageRef.current + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepToPage(currentPageRef.current - 1);
      } else if (e.key === 'm' || e.key === 'M') {
        notebookSounds.toggle();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepToPage]);

  const handleCopyEmail = useCallback(() => {
    notebookSounds.playPageTouch();
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(data.cover.email).catch(() => {});
    }
    setCopiedEmail(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
  }, [data.cover.email]);

  // Smooth open-factor (0 when closed, 1 when open, live-tracked while dragging cover)
  const openFactor = useMemo(() => {
    if (dragState && dragState.sheetIndex === 0) {
      return dragState.progress;
    }
    return currentPage > 0 ? 1 : 0;
  }, [currentPage, dragState]);

  /**
   * Right-Page-Focused Responsive Framing:
   * - Mobile: Closed notebook sits zoomed-in across the viewport with tabs
   *   fitting cleanly on the right; once opened, the spine hugs the left edge
   *   so the active RIGHT page fills the phone screen while turned left pages
   *   sweep completely off-screen to the left.
   * - Laptop / Desktop: Closed cover sits large and zoomed-in; once opened,
   *   the active RIGHT page remains the large hero focus near center-right
   *   while only a tasteful ~22-26% glimpse of the blank LEFT page peeks in
   *   along the left edge of the screen.
   */
  const stageTranslateX = useMemo(() => {
    if (isMobile) {
      const centeredLeft = (viewport.w - pageWidth) / 2;
      const closedSpineX = Math.max(10, Math.round(centeredLeft - 14));
      const openSpineX = 10;
      const currentSpineX = closedSpineX + (openSpineX - closedSpineX) * openFactor;
      return Math.round(currentSpineX - centeredLeft);
    }

    const centeredLeft = (viewport.w - pageWidth) / 2;
    const closedSpineX = centeredLeft;
    // Target ~23-26% of viewport width for the subtle left-page glimpse,
    // ensuring the right page + tabs always stay comfortably inside the viewport.
    const maxSpineX = Math.max(120, viewport.w - pageWidth - 64);
    const openSpineX = Math.min(maxSpineX, Math.round(viewport.w * 0.25));
    const currentSpineX = closedSpineX + (openSpineX - closedSpineX) * openFactor;
    return Math.round(currentSpineX - centeredLeft);
  }, [isMobile, openFactor, pageWidth, viewport.w]);

  const spineClientX = useMemo(() => {
    return (viewport.w - pageWidth) / 2 + stageTranslateX;
  }, [viewport.w, pageWidth, stageTranslateX]);

  // Pointer/Touch swipe handlers across the notebook stage
  const handleStagePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-no-drag="true"], a, button')) {
        return;
      }

      clearCascade();

      // Tactile touch sound whenever user physically touches the cover or paper
      if (currentPageRef.current === 0) {
        notebookSounds.playCoverTouch();
      } else {
        notebookSounds.playPageTouch();
      }

      pointerRef.current = {
        active: true,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now(),
        intent: 'undecided',
        drag: null,
      };
    },
    [clearCascade],
  );

  const handleStagePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const state = pointerRef.current;
      if (!state.active || state.pointerId !== e.pointerId) return;

      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;

      if (state.intent === 'undecided') {
        const dist = Math.hypot(dx, dy);
        if (dist < 10) return;

        if (Math.abs(dx) > Math.abs(dy) * 1.15) {
          state.intent = 'horizontal';
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Pointer capture optional
          }
        } else {
          // User is scrolling vertically inside a page
          state.intent = 'vertical';
          state.active = false;
          return;
        }
      }

      if (state.intent !== 'horizontal') return;

      const dragSpan = Math.max(200, pageWidth * 0.72);
      const page = currentPageRef.current;

      if (dx < 0 && page < MAX_PAGE) {
        // Left swipe -> opening cover or flipping to next right page
        const progress = Math.min(1, Math.max(0, -dx / dragSpan));
        const nextDrag: DragState = {
          sheetIndex: page,
          progress,
          direction: 'next',
        };
        state.drag = nextDrag;
        setDragState(nextDrag);
      } else if (dx > 0 && page > 0) {
        // Right swipe -> flipping previous sheet back from the left stack
        const progress = Math.min(1, Math.max(0, 1 - dx / dragSpan));
        const prevDrag: DragState = {
          sheetIndex: page - 1,
          progress,
          direction: 'prev',
        };
        state.drag = prevDrag;
        setDragState(prevDrag);
      }
    },
    [pageWidth],
  );

  const finishPointerDrag = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const state = pointerRef.current;
      if (!state.active || state.pointerId !== e.pointerId) return;

      const drag = state.drag;
      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;
      const elapsed = Math.max(1, performance.now() - state.startTime);
      const velocityX = dx / elapsed; // px/ms

      state.active = false;
      state.pointerId = null;
      state.intent = 'undecided';
      state.drag = null;

      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore if not captured
      }

      setDragState(null);

      // Gentle tap on the visible turned left page on desktop flips back cleanly
      if (!drag) {
        const isTap = Math.hypot(dx, dy) < 10 && elapsed < 320;
        if (isTap && !isMobile && currentPageRef.current > 0 && e.clientX < spineClientX - 8) {
          stepToPage(currentPageRef.current - 1);
        }
        return;
      }

      const page = currentPageRef.current;
      if (drag.direction === 'next') {
        const shouldCommit = drag.progress > 0.27 || (velocityX < -0.35 && drag.progress > 0.08);
        markSheetAnimating(drag.sheetIndex);
        if (shouldCommit && page < MAX_PAGE) {
          setCurrentPage(page + 1);
          notebookSounds.playPageFlip('next', Math.min(1.2, 0.8 + Math.abs(velocityX) * 0.4));
        } else {
          // Subtle settle back down
          notebookSounds.playPageTouch();
        }
      } else {
        const shouldCommit = drag.progress < 0.73 || (velocityX > 0.35 && drag.progress < 0.92);
        markSheetAnimating(drag.sheetIndex);
        if (shouldCommit && page > 0) {
          const target = page - 1;
          setCurrentPage(target);
          if (target === 0) {
            notebookSounds.playBookClose();
          } else {
            notebookSounds.playPageFlip('prev', Math.min(1.2, 0.8 + Math.abs(velocityX) * 0.4));
          }
        } else {
          notebookSounds.playPageTouch();
        }
      }
    },
    [isMobile, markSheetAnimating, spineClientX, stepToPage],
  );

  // Helper to compute angle, z-index, and dynamic curl shadow for movable sheets 0, 1, 2
  const getSheetGeometry = (sheetIndex: number) => {
    const isDraggingThis = dragState?.sheetIndex === sheetIndex;
    const isAnimatingThis = animatingSheet === sheetIndex;
    const progress = isDraggingThis
      ? dragState.progress
      : sheetIndex < currentPage
        ? 1
        : 0;
    const angle = -180 * progress;

    let zIndex: number;
    if (isDraggingThis) {
      zIndex = 60;
    } else if (isAnimatingThis) {
      zIndex = 55;
    } else if (sheetIndex < currentPage) {
      zIndex = 10 + sheetIndex;
    } else {
      zIndex = 40 - sheetIndex;
    }

    // Specular & fold shadow intensity peaks at 90 degrees mid-turn
    const curlPeak = Math.sin(progress * Math.PI);
    const isInMotion = isDraggingThis || isAnimatingThis;
    const showFront = isInMotion || progress < 0.5;
    const showBack = isInMotion || progress >= 0.5;
    const isActiveRightPage = currentPage === sheetIndex && !dragState;

    return {
      progress,
      angle,
      zIndex,
      isDraggingThis,
      isInMotion,
      curlPeak,
      showFront,
      showBack,
      isActiveRightPage,
    };
  };

  // Compute cast shadow falling onto the underlying right page during an active drag
  const getCastShadowOpacity = (targetSheetIndex: number): number => {
    if (!dragState) return 0;
    if (dragState.sheetIndex === targetSheetIndex - 1) {
      return Math.max(0, (1 - dragState.progress) * 0.34);
    }
    return 0;
  };

  const sheet0 = getSheetGeometry(0);
  const sheet1 = getSheetGeometry(1);
  const sheet2 = getSheetGeometry(2);

  return (
    <main
      onPointerDown={handleStagePointerDown}
      onPointerMove={handleStagePointerMove}
      onPointerUp={finishPointerDrag}
      onPointerCancel={finishPointerDrag}
      className="relative flex h-dvh w-screen items-center justify-center overflow-hidden bg-[#261b13] touch-pan-y select-none"
      aria-label="Vintage cloth-bound notebook portfolio"
    >
      {/* Overhead Warm Oak Wooden Desk Backdrop (scaled cleanly to crop outer edge) */}
      <img
        src={DESK_TEXTURE}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.09] object-cover object-center"
      />

      {/* Soft afternoon window vignette & ambient desk depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 20%, rgba(255,235,198,0.12) 0%, rgba(28,18,11,0.18) 58%, rgba(16,10,6,0.52) 100%)',
        }}
      />

      {/* 3D Notebook Perspective Stage */}
      <div className="relative flex h-full w-full items-center justify-center">
        <div
          className="book-stage-shift relative"
          style={{
            width: `${pageWidth}px`,
            height: `${pageHeight}px`,
            transform: `translate3d(${stageTranslateX}px, 0, 0)`,
            transition: dragState
              ? 'none'
              : 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Ambient Desk Contact Shadow beneath the physical notebook */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-y-2 right-[-10px] rounded-r-[18px] rounded-l-[8px]"
            style={{
              left: `${Math.round(-pageWidth * openFactor * 0.94)}px`,
              background: 'rgba(12, 7, 4, 0.56)',
              filter: 'blur(18px)',
              transform: 'translate3d(6px, 14px, 0)',
              transition: dragState
                ? 'none'
                : 'left 620ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />

          {/* Protruding Vintage Cardstock Paper Tabs along the right page edge */}
          <nav
            aria-label="Notebook section tabs"
            className="pointer-events-none absolute inset-y-0 -right-[29px] sm:-right-[36px] z-[4] w-[34px] sm:w-[42px]"
          >
            {SECTION_TABS.map((tab) => {
              const isActive = currentPage === tab.page;
              return (
                <button
                  key={tab.page}
                  type="button"
                  data-no-drag="true"
                  aria-current={isActive ? 'page' : undefined}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    notebookSounds.playPageTouch();
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    stepToPage(tab.page);
                  }}
                  style={{
                    top: `${tab.topPercent}%`,
                    backgroundColor: isActive ? tab.activeTint : tab.paperTint,
                    transform: isActive ? 'translateX(4px)' : 'translateX(0px)',
                  }}
                  className="pointer-events-auto absolute left-0 flex h-[78px] sm:h-[94px] w-[31px] sm:w-[37px] cursor-pointer items-center justify-center rounded-r-[6px] border border-l-0 border-[#8f7b5b]/55 shadow-[3px_3px_7px_rgba(18,11,6,0.34),inset_2px_0_4px_rgba(80,58,34,0.16)] transition-transform duration-150 hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#f2e8d2]"
                >
                  <span
                    className={`font-hand-title [writing-mode:vertical-rl] rotate-180 whitespace-nowrap text-[0.95rem] sm:text-[1.12rem] font-semibold tracking-wide ${
                      isActive ? 'text-[#8c3c32]' : 'text-[#4a4339]'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Back Hardcover Board Rim & Stacked Vintage Paper Edge Thickness */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[4px] -bottom-[5px] -left-[4px] -right-[9px] z-[1] rounded-r-[15px] rounded-l-[5px] bg-[#223027] shadow-[4px_8px_18px_rgba(12,7,4,0.52)]"
          />
          {/* Layered paper block right edge thickness (right rim strip only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[3px] bottom-[3px] -right-[6px] z-[2] w-[10px] rounded-r-[9px] border-r border-[#c8b594]"
            style={{
              background:
                'repeating-linear-gradient(to right, #e5d7bb 0px, #e5d7bb 1px, #ccb996 1px, #ccb996 2px)',
              boxShadow: 'inset -1px 0 3px rgba(66,46,24,0.22)',
            }}
          />

          {/* Left Spine Cloth Edge (always visible so mobile & desktop feel anchored to a physical binding) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[4px] -bottom-[5px] -left-[7px] z-[20] w-[10px] rounded-l-[5px]"
            style={{
              background:
                'linear-gradient(to right, #18231c 0%, #2b3c31 55%, #16201a 100%)',
              boxShadow: 'inset 1px 0 1px rgba(255,255,255,0.12)',
              opacity: 1 - openFactor * 0.72,
              transition: dragState ? 'none' : 'opacity 400ms ease',
            }}
          />

          {/* 3D Book Leaf Container (direct perspective owner, explicit z-[10] above back board & edges) */}
          <div className="book-body relative z-[10] h-full w-full">
            {/* ============================================================== */}
            {/* BASE SHEET (Page 03: Achievements & Skills) — Rests on Right   */}
            {/* ============================================================== */}
            <div
              className={`absolute inset-0 z-[5] ${
                currentPage === 3 && !dragState ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <RuledPageFrame
                heading="Achievements & Skills"
                pageNumber="03"
                year={data.cover.year}
                canFlipPrev
                onPrevEdgeClick={() => stepToPage(2)}
              >
                <AchievementsSkillsPage
                  data={data}
                  copiedEmail={copiedEmail}
                  onCopyEmail={handleCopyEmail}
                  onCloseBook={() => stepToPage(0)}
                />
              </RuledPageFrame>

              {/* Dynamic shadow cast by Sheet 2 while turning */}
              {getCastShadowOpacity(3) > 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-40 rounded-r-[8px]"
                  style={{
                    background:
                      'linear-gradient(to right, rgba(22,14,8,0.62) 0%, rgba(22,14,8,0.22) 38%, transparent 78%)',
                    opacity: getCastShadowOpacity(3),
                  }}
                />
              )}
            </div>

            {/* ============================================================== */}
            {/* SHEET 2 (Front: Page 02 Projects / Back: Blank Ruled Paper)    */}
            {/* ============================================================== */}
            <div
              className="book-sheet absolute inset-0"
              style={{
                zIndex: sheet2.zIndex,
                transform: `rotateY(${sheet2.angle}deg)`,
                transition: sheet2.isDraggingThis
                  ? 'none'
                  : 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                pointerEvents: sheet2.isActiveRightPage ? 'auto' : 'none',
              }}
            >
              {/* Front Face (Right Page: Projects) */}
              <div
                className={`sheet-face sheet-face-front absolute inset-0 ${
                  sheet2.showFront ? 'visible' : 'invisible'
                }`}
              >
                <RuledPageFrame
                  heading="Projects"
                  pageNumber="02"
                  year={data.cover.year}
                  canFlipNext
                  canFlipPrev
                  onNextCornerClick={() => stepToPage(3)}
                  onPrevEdgeClick={() => stepToPage(1)}
                >
                  <ProjectsPage data={data} />
                </RuledPageFrame>

                {/* Dynamic curl shading on turning front face */}
                {sheet2.curlPeak > 0.01 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-40 rounded-r-[8px]"
                    style={{
                      background:
                        'linear-gradient(to left, rgba(255,250,235,0.24) 0%, rgba(30,20,12,0.12) 48%, rgba(20,12,6,0.34) 100%)',
                      opacity: sheet2.curlPeak * 0.72,
                    }}
                  />
                )}

                {/* Shadow cast by Sheet 1 above */}
                {getCastShadowOpacity(2) > 0 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-40 rounded-r-[8px]"
                    style={{
                      background:
                        'linear-gradient(to right, rgba(22,14,8,0.62) 0%, rgba(22,14,8,0.22) 38%, transparent 78%)',
                      opacity: getCastShadowOpacity(2),
                    }}
                  />
                )}
              </div>

              {/* Back Face (Turned Left Blank Paper) */}
              <div
                className={`sheet-face sheet-face-back absolute inset-0 ${
                  sheet2.showBack ? 'visible' : 'invisible'
                }`}
              >
                <BlankPaperBack pageHint="swipe right for projects →" />
                {sheet2.curlPeak > 0.01 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-40 rounded-l-[8px]"
                    style={{
                      background:
                        'linear-gradient(to right, rgba(255,248,232,0.2) 0%, rgba(28,18,10,0.24) 100%)',
                      opacity: sheet2.curlPeak * 0.65,
                    }}
                  />
                )}
              </div>
            </div>

            {/* ============================================================== */}
            {/* SHEET 1 (Front: Page 01 Experience / Back: Blank Ruled Paper)  */}
            {/* ============================================================== */}
            <div
              className="book-sheet absolute inset-0"
              style={{
                zIndex: sheet1.zIndex,
                transform: `rotateY(${sheet1.angle}deg)`,
                transition: sheet1.isDraggingThis
                  ? 'none'
                  : 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                pointerEvents: sheet1.isActiveRightPage ? 'auto' : 'none',
              }}
            >
              {/* Front Face (Right Page: Experience) */}
              <div
                className={`sheet-face sheet-face-front absolute inset-0 ${
                  sheet1.showFront ? 'visible' : 'invisible'
                }`}
              >
                <RuledPageFrame
                  heading="Experience"
                  pageNumber="01"
                  year={data.cover.year}
                  canFlipNext
                  canFlipPrev
                  onNextCornerClick={() => stepToPage(2)}
                  onPrevEdgeClick={() => stepToPage(0)}
                >
                  <ExperiencePage data={data} />
                </RuledPageFrame>

                {sheet1.curlPeak > 0.01 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-40 rounded-r-[8px]"
                    style={{
                      background:
                        'linear-gradient(to left, rgba(255,250,235,0.24) 0%, rgba(30,20,12,0.12) 48%, rgba(20,12,6,0.34) 100%)',
                      opacity: sheet1.curlPeak * 0.72,
                    }}
                  />
                )}

                {/* Shadow cast by Cloth Cover above as it opens */}
                {getCastShadowOpacity(1) > 0 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-40 rounded-r-[8px]"
                    style={{
                      background:
                        'linear-gradient(to right, rgba(16,10,6,0.72) 0%, rgba(16,10,6,0.28) 42%, transparent 82%)',
                      opacity: getCastShadowOpacity(1),
                    }}
                  />
                )}
              </div>

              {/* Back Face (Turned Left Blank Paper) */}
              <div
                className={`sheet-face sheet-face-back absolute inset-0 ${
                  sheet1.showBack ? 'visible' : 'invisible'
                }`}
              >
                <BlankPaperBack pageHint="swipe right for experience →" />
                {sheet1.curlPeak > 0.01 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-40 rounded-l-[8px]"
                    style={{
                      background:
                        'linear-gradient(to right, rgba(255,248,232,0.2) 0%, rgba(28,18,10,0.24) 100%)',
                      opacity: sheet1.curlPeak * 0.65,
                    }}
                  />
                )}
              </div>
            </div>

            {/* ============================================================== */}
            {/* SHEET 0 (Front: Cloth Cover + Stickers / Back: Inside Cover)   */}
            {/* ============================================================== */}
            <div
              className="book-sheet absolute -top-[4px] -bottom-[5px] -left-[3px] -right-[6px]"
              style={{
                zIndex: sheet0.zIndex,
                transform: `rotateY(${sheet0.angle}deg)`,
                transition: sheet0.isDraggingThis
                  ? 'none'
                  : 'transform 640ms cubic-bezier(0.22, 1, 0.36, 1)',
                pointerEvents: sheet0.isActiveRightPage ? 'auto' : 'none',
              }}
            >
              {/* Front Face: Vintage Cloth Cover with Name & Contact Stickers */}
              <div
                className={`sheet-face sheet-face-front absolute inset-0 ${
                  sheet0.showFront ? 'visible' : 'invisible'
                }`}
              >
                <NotebookCoverFront
                  cover={data.cover}
                  copiedEmail={copiedEmail}
                  onCopyEmail={handleCopyEmail}
                  onOpenClick={() => stepToPage(1)}
                />

                {sheet0.curlPeak > 0.01 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-40 rounded-r-[14px]"
                    style={{
                      background:
                        'linear-gradient(to left, rgba(255,248,230,0.16) 0%, rgba(12,18,14,0.22) 55%, rgba(8,12,10,0.42) 100%)',
                      opacity: sheet0.curlPeak * 0.78,
                    }}
                  />
                )}
              </div>

              {/* Back Face: Inside Cloth Cover Endpaper */}
              <div
                className={`sheet-face sheet-face-back absolute inset-0 ${
                  sheet0.showBack ? 'visible' : 'invisible'
                }`}
              >
                <NotebookCoverInside cover={data.cover} />
                {sheet0.curlPeak > 0.01 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-40 rounded-l-[14px]"
                    style={{
                      background:
                        'linear-gradient(to right, rgba(255,248,232,0.18) 0%, rgba(20,14,8,0.28) 100%)',
                      opacity: sheet0.curlPeak * 0.7,
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
