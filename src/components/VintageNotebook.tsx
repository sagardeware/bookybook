import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { notebookSounds } from '../audio/notebookSounds';
import { PortfolioData } from '../data/portfolioData';
import { NotebookCoverFront, NotebookCoverInside } from './NotebookCover';
import {
  ExperiencePageOne,
  ExperiencePageTwo,
  ProjectsPageOne,
  ProjectsPageTwo,
  SkillsPage,
} from './NotebookPages';
import { BlankPaperBack, RuledPageFrame } from './RuledPageFrame';

const DESK_TEXTURE = '/src/assets/images/warm_oak_desk_props_1797258342394.jpg';

// 0 = Cover, 1 = Experience (Full-time & Summary), 2 = Experience (Intern) & Education,
// 3 = Projects (Thought Network), 4 = Projects (E-Commerce Microservices), 5 = Skills Summary
const MAX_PAGE = 5;

interface DragState {
  sheetIndex: number; // 0..5
  progress: number; // 0 (flat right) -> 1 (turned flat left)
  direction: 'next' | 'prev';
}

interface PageDefinition {
  heading: string;
  pageNumber: string;
  backHint: string;
  render: () => React.ReactNode;
}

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

  const cascadeTimersRef = useRef<number[]>([]);
  const animTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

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

  useEffect(() => {
    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    return () => {
      cascadeTimersRef.current.forEach((id) => window.clearTimeout(id));
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Generous single-page proportions (even wider on mobile now that side tabs are removed)
  const { pageWidth, pageHeight, isMobile } = useMemo(() => {
    const mobile = viewport.w < 768;
    if (mobile) {
      const maxH = Math.min(viewport.h * 0.92, 720);
      const maxW = Math.min(viewport.w - 24, 450);
      const w = Math.max(280, Math.min(maxW, maxH * 0.72));
      const h = Math.max(460, Math.min(maxH, w / 0.65));
      return { pageWidth: Math.round(w), pageHeight: Math.round(h), isMobile: true };
    }

    const maxH = Math.min(viewport.h * 0.9, 835);
    const idealW = maxH * 0.74;
    const maxW = Math.min(viewport.w * 0.62, 635);
    const w = Math.max(440, Math.min(idealW, maxW));
    const h = Math.min(maxH, w / 0.72);
    return { pageWidth: Math.round(w), pageHeight: Math.round(h), isMobile: false };
  }, [viewport]);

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

      // Multi-page closing flutter back to cover
      for (let s = 1; s <= steps; s++) {
        const nextPageValue = direction === 'next' ? start + s : start - s;
        const turningIndex = direction === 'next' ? start + s - 1 : start - s;
        const delay = (s - 1) * 115;

        const timerId = window.setTimeout(() => {
          markSheetAnimating(turningIndex);
          setCurrentPage(nextPageValue);
          if (nextPageValue === 0) {
            notebookSounds.playBookClose();
          } else {
            notebookSounds.playPageFlip(direction, 0.75);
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

  const openFactor = useMemo(() => {
    if (dragState && dragState.sheetIndex === 0) {
      return dragState.progress;
    }
    return currentPage > 0 ? 1 : 0;
  }, [currentPage, dragState]);

  /**
   * Right-Page-Focused Responsive Framing:
   * - Mobile: Closed notebook sits centered; once opened, the spine sits right
   *   at the left edge so the active RIGHT page fills the phone viewport while
   *   turned left pages sweep off-screen to the left.
   * - Laptop / Desktop: Closed cover sits large and zoomed-in; once opened,
   *   the active RIGHT page stays dominant near center-right while only a
   *   tasteful ~24% glimpse of the blank LEFT page peeks in from the left.
   */
  const stageTranslateX = useMemo(() => {
    const centeredLeft = (viewport.w - pageWidth) / 2;
    if (isMobile) {
      const closedSpineX = Math.max(10, Math.round(centeredLeft));
      const openSpineX = 10;
      const currentSpineX = closedSpineX + (openSpineX - closedSpineX) * openFactor;
      return Math.round(currentSpineX - centeredLeft);
    }

    const closedSpineX = centeredLeft;
    const maxSpineX = Math.max(110, viewport.w - pageWidth - 36);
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
        if (dist < 8) return;

        if (Math.abs(dx) >= Math.abs(dy) * 0.9) {
          state.intent = 'horizontal';
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Optional capture
          }
        } else {
          state.intent = 'vertical';
          state.active = false;
          return;
        }
      }

      if (state.intent !== 'horizontal') return;

      const dragSpan = Math.max(185, pageWidth * 0.7);
      const page = currentPageRef.current;

      if (dx < 0 && page < MAX_PAGE) {
        const progress = Math.min(1, Math.max(0, -dx / dragSpan));
        const nextDrag: DragState = {
          sheetIndex: page,
          progress,
          direction: 'next',
        };
        state.drag = nextDrag;
        setDragState(nextDrag);
      } else if (dx > 0 && page > 0) {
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
      const velocityX = dx / elapsed;

      state.active = false;
      state.pointerId = null;
      state.intent = 'undecided';
      state.drag = null;

      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }

      setDragState(null);

      // Tap on the visible turned left page on desktop flips back cleanly
      if (!drag) {
        const isTap = Math.hypot(dx, dy) < 10 && elapsed < 320;
        if (isTap && !isMobile && currentPageRef.current > 0 && e.clientX < spineClientX - 8) {
          stepToPage(currentPageRef.current - 1);
        }
        return;
      }

      const page = currentPageRef.current;
      if (drag.direction === 'next') {
        const shouldCommit = drag.progress > 0.26 || (velocityX < -0.32 && drag.progress > 0.08);
        markSheetAnimating(drag.sheetIndex);
        if (shouldCommit && page < MAX_PAGE) {
          setCurrentPage(page + 1);
          notebookSounds.playPageFlip('next', Math.min(1.2, 0.8 + Math.abs(velocityX) * 0.4));
        } else {
          notebookSounds.playPageTouch();
        }
      } else {
        const shouldCommit = drag.progress < 0.74 || (velocityX > 0.32 && drag.progress < 0.92);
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

  // Ordered physical right-hand content pages (Pages 01..05)
  const contentPages: PageDefinition[] = useMemo(
    () => [
      {
        heading: 'Experience',
        pageNumber: '01',
        backHint: 'swipe right for page 01 →',
        render: () => <ExperiencePageOne data={data} />,
      },
      {
        heading: 'Experience & Education',
        pageNumber: '02',
        backHint: 'swipe right for page 02 →',
        render: () => <ExperiencePageTwo data={data} />,
      },
      {
        heading: 'Projects',
        pageNumber: '03',
        backHint: 'swipe right for projects →',
        render: () => <ProjectsPageOne data={data} />,
      },
      {
        heading: 'Projects (cont.)',
        pageNumber: '04',
        backHint: 'swipe right for page 04 →',
        render: () => <ProjectsPageTwo data={data} />,
      },
      {
        heading: 'Skills Summary',
        pageNumber: '05',
        backHint: '',
        render: () => (
          <SkillsPage
            data={data}
            copiedEmail={copiedEmail}
            onCopyEmail={handleCopyEmail}
            onCloseBook={() => stepToPage(0)}
          />
        ),
      },
    ],
    [copiedEmail, data, handleCopyEmail, stepToPage],
  );

  // Compute angle, z-index, and dynamic curl shadow for movable sheets 0..4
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
      zIndex = 80;
    } else if (isAnimatingThis) {
      zIndex = 70;
    } else if (sheetIndex < currentPage) {
      zIndex = 10 + sheetIndex;
    } else {
      zIndex = 50 - sheetIndex;
    }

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
      curlPeak,
      showFront,
      showBack,
      isActiveRightPage,
    };
  };

  const getCastShadowOpacity = (targetSheetIndex: number): number => {
    if (!dragState) return 0;
    if (dragState.sheetIndex === targetSheetIndex - 1) {
      return Math.max(0, (1 - dragState.progress) * 0.34);
    }
    return 0;
  };

  const sheet0 = getSheetGeometry(0);
  // Movable inner paper sheets (pages 1..4, rendered from bottom 4 up to top 1)
  const movablePaperIndices = [4, 3, 2, 1];
  const basePage = contentPages[4]; // Page 05 (Skills Summary) rests on right base

  return (
    <main
      onPointerDown={handleStagePointerDown}
      onPointerMove={handleStagePointerMove}
      onPointerUp={finishPointerDrag}
      onPointerCancel={finishPointerDrag}
      className="relative flex h-dvh w-screen items-center justify-center overflow-hidden bg-[#261b13] touch-none select-none"
      aria-label="Vintage cloth-bound notebook portfolio"
    >
      {/* Overhead Warm Oak Wooden Desk Backdrop with natural corner props */}
      <img
        src={DESK_TEXTURE}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.01] object-cover object-center"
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

      {/* Notebook Stage */}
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

          {/* Back Hardcover Board Rim */}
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

          {/* Left Spine Cloth Edge */}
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

          {/* 3D Book Leaf Container (direct perspective owner, explicit z-[10] above back board & rim) */}
          <div className="book-body relative z-[10] h-full w-full">
            {/* BASE SHEET (Page 06: Skills & Tools) */}
            <div
              className={`absolute inset-0 z-[5] ${
                currentPage === MAX_PAGE && !dragState
                  ? 'pointer-events-auto'
                  : 'pointer-events-none'
              }`}
            >
              <RuledPageFrame
                heading={basePage.heading}
                pageNumber={basePage.pageNumber}
                year={data.cover.year}
                canFlipPrev
                onPrevEdgeClick={() => stepToPage(MAX_PAGE - 1)}
              >
                {basePage.render()}
              </RuledPageFrame>

              {getCastShadowOpacity(MAX_PAGE) > 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-40 rounded-r-[8px]"
                  style={{
                    background:
                      'linear-gradient(to right, rgba(22,14,8,0.62) 0%, rgba(22,14,8,0.22) 38%, transparent 78%)',
                    opacity: getCastShadowOpacity(MAX_PAGE),
                  }}
                />
              )}
            </div>

            {/* MOVABLE PAPER SHEETS (Pages 01..05) */}
            {movablePaperIndices.map((sheetIdx) => {
              const pageDef = contentPages[sheetIdx - 1];
              const geom = getSheetGeometry(sheetIdx);
              const castOpacity = getCastShadowOpacity(sheetIdx);

              return (
                <div
                  key={sheetIdx}
                  className="book-sheet absolute inset-0"
                  style={{
                    zIndex: geom.zIndex,
                    transform: `rotateY(${geom.angle}deg)`,
                    transition: geom.isDraggingThis
                      ? 'none'
                      : 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                    pointerEvents: geom.isActiveRightPage ? 'auto' : 'none',
                  }}
                >
                  {/* Front Face (Right Page) */}
                  <div
                    className={`sheet-face sheet-face-front absolute inset-0 ${
                      geom.showFront ? 'visible' : 'invisible'
                    }`}
                  >
                    <RuledPageFrame
                      heading={pageDef.heading}
                      pageNumber={pageDef.pageNumber}
                      year={data.cover.year}
                      canFlipNext
                      canFlipPrev
                      onNextCornerClick={() => stepToPage(sheetIdx + 1)}
                      onPrevEdgeClick={() => stepToPage(sheetIdx - 1)}
                    >
                      {pageDef.render()}
                    </RuledPageFrame>

                    {geom.curlPeak > 0.01 && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-40 rounded-r-[8px]"
                        style={{
                          background:
                            'linear-gradient(to left, rgba(255,250,235,0.24) 0%, rgba(30,20,12,0.12) 48%, rgba(20,12,6,0.34) 100%)',
                          opacity: geom.curlPeak * 0.72,
                        }}
                      />
                    )}

                    {castOpacity > 0 && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-40 rounded-r-[8px]"
                        style={{
                          background:
                            'linear-gradient(to right, rgba(22,14,8,0.62) 0%, rgba(22,14,8,0.22) 38%, transparent 78%)',
                          opacity: castOpacity,
                        }}
                      />
                    )}
                  </div>

                  {/* Back Face (Turned Left Blank Ruled Paper) */}
                  <div
                    className={`sheet-face sheet-face-back absolute inset-0 ${
                      geom.showBack ? 'visible' : 'invisible'
                    }`}
                  >
                    <BlankPaperBack pageHint={pageDef.backHint} />
                    {geom.curlPeak > 0.01 && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-40 rounded-l-[8px]"
                        style={{
                          background:
                            'linear-gradient(to right, rgba(255,248,232,0.2) 0%, rgba(28,18,10,0.24) 100%)',
                          opacity: geom.curlPeak * 0.65,
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}

            {/* SHEET 0: Vintage Cloth Front Cover + Inside Cover */}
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
