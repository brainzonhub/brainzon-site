"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpRight, 
  ShieldCheck,
  Pause,
  Play,
  TrendingUp,
  Sparkles,
  Zap,
  Maximize2,
  X
} from "lucide-react";
import { ProductIcon, type ProductSlug } from "@/components/ui/ProductIcon";
import { cn } from "@/lib/utils";

export interface ProjectSlide {
  id: ProductSlug;
  name: string;
  shortTag: string;
  workflowRole: string;
  badge: string;
  headline: string;
  metric: string;
  metricLabel: string;
  metricIcon: typeof TrendingUp;
  url: string;
  href: string;
  image: string;
  themeColor: string;
  glowColor: string;
  borderHover: string;
}

const SLIDE_ORDER: ProductSlug[] = ["brainmkt", "braincrm", "brainerp", "brainbooks"];

const RAW_PROJECT_SLIDES: ProjectSlide[] = [
  {
    id: "brainmkt",
    name: "BrainMKT",
    shortTag: "Marketing Hub",
    workflowRole: "Demand",
    badge: "Campaign Telemetry & Velocity",
    headline: "Omnichannel Publishing & Asset Studio",
    metric: "+45%",
    metricLabel: "Execution Speed",
    metricIcon: Sparkles,
    url: "app.brainzon.com/mkt/workspace",
    href: "/products/brainmkt",
    image: "/images/dashboards/brainmkt-dashboard-v2.jpg",
    themeColor: "#fac316",
    glowColor: "rgba(250, 195, 22, 0.25)",
    borderHover: "hover:border-[#fac316]/60",
  },
  {
    id: "braincrm",
    name: "BrainCRM",
    shortTag: "CRM Growth",
    workflowRole: "Pipeline",
    badge: "Customer Growth & Pipeline",
    headline: "Predictive Lead Scoring & Deal Velocity",
    metric: "3.4x",
    metricLabel: "Pipeline Velocity",
    metricIcon: Zap,
    url: "app.brainzon.com/crm/workspace",
    href: "/products/braincrm",
    image: "/images/dashboards/braincrm-dashboard-v2.jpg",
    themeColor: "#f1384a",
    glowColor: "rgba(241, 56, 74, 0.25)",
    borderHover: "hover:border-[#f1384a]/60",
  },
  {
    id: "brainerp",
    name: "BrainERP",
    shortTag: "ERP Core",
    workflowRole: "Operations",
    badge: "Operations & Supply Chain",
    headline: "Multi-Warehouse Logistics & Real-Time Ledgers",
    metric: "99.98%",
    metricLabel: "Inventory Accuracy",
    metricIcon: TrendingUp,
    url: "app.brainzon.com/erp/dashboard",
    href: "/products/brainerp",
    image: "/images/dashboards/brainerp-dashboard-v2.jpg",
    themeColor: "#009cb4",
    glowColor: "rgba(0, 156, 180, 0.25)",
    borderHover: "hover:border-[#009cb4]/60",
  },
  {
    id: "brainbooks",
    name: "BrainBooks",
    shortTag: "Books & Tax",
    workflowRole: "Finance",
    badge: "Financial Ledger & Compliance",
    headline: "Audit-Ready Double-Entry Ledgers & VAT",
    metric: "-18 Days",
    metricLabel: "DSO Collection",
    metricIcon: TrendingUp,
    url: "app.brainzon.com/books/dashboard",
    href: "/products/brainbooks",
    image: "/images/dashboards/brainbooks-dashboard-v2.png",
    themeColor: "#0065bd",
    glowColor: "rgba(0, 101, 189, 0.25)",
    borderHover: "hover:border-[#0065bd]/60",
  },
];

export const PROJECT_SLIDES: ProjectSlide[] = [...RAW_PROJECT_SLIDES].sort(
  (a, b) => SLIDE_ORDER.indexOf(a.id) - SLIDE_ORDER.indexOf(b.id)
);

const SLIDE_DURATION = 5500; // 5.5 seconds

interface HeroProjectsSliderProps {
  className?: string;
  activeIndex?: number;
  onSelectIndex?: (index: number) => void;
}

export function HeroProjectsSlider({
  className,
  activeIndex: controlledIndex,
  onSelectIndex,
}: HeroProjectsSliderProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentIndex = controlledIndex !== undefined ? controlledIndex : internalIndex;
  const activeProject = PROJECT_SLIDES[currentIndex] ?? PROJECT_SLIDES[0]!;
  const MetricIcon = activeProject.metricIcon;

  const setIndex = useCallback(
    (next: number) => {
      if (onSelectIndex) {
        onSelectIndex(next);
      } else {
        setInternalIndex(next);
      }
    },
    [onSelectIndex]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setIndex((currentIndex + 1) % PROJECT_SLIDES.length);
  }, [currentIndex, setIndex]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setIndex((currentIndex - 1 + PROJECT_SLIDES.length) % PROJECT_SLIDES.length);
  }, [currentIndex, setIndex]);

  const handleSelect = (index: number) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setIndex(index);
  };

  // Autoplay management (paused on hover or while inspecting lightbox)
  useEffect(() => {
    if (isPaused || lightboxOpen) return;

    timerRef.current = setInterval(() => {
      handleNext();
    }, SLIDE_DURATION);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isPaused, lightboxOpen, handleNext]);

  // Escape key closes lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, handleNext, handlePrev]);

  return (
    <>
      <div 
        className={cn("relative w-full flex flex-col gap-3 group/slider select-none", className)}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Ambient Dynamic Glow tied to active project color */}
        <div 
          className="absolute -inset-4 sm:-inset-6 -z-10 rounded-3xl opacity-35 blur-3xl pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 60% 40%, ${activeProject.glowColor}, transparent 70%)`
          }}
        />

        {/* Top Interactive Tabs Bar */}
        <div className="flex items-center justify-between gap-1.5 p-1.5 rounded-2xl bg-card/90 backdrop-blur-md border border-border/80 shadow-sm">
          {/* 4 Segmented Interactive Tabs */}
          <div className="grid grid-cols-4 gap-1 w-full">
            {PROJECT_SLIDES.map((project, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={cn(
                    "relative flex items-center justify-center gap-1.5 sm:gap-2 px-2 py-2 rounded-xl text-left transition-colors duration-200 cursor-pointer overflow-hidden group/tab",
                    isActive ? "text-foreground font-bold" : "text-muted-foreground hover:text-foreground"
                  )}
                  aria-label={`Switch to ${project.name} dashboard`}
                >
                  {/* Active Sliding Pill Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="active-hero-tab"
                      className="absolute inset-0 bg-background rounded-xl border border-border/80 shadow-xs"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}

                  {/* Tab Content */}
                  <div className="relative z-10 flex items-center gap-1.5 sm:gap-2 truncate">
                    <ProductIcon 
                      product={project.id} 
                      size={16} 
                      className="shrink-0 transition-transform duration-200 group-hover/tab:scale-110" 
                    />
                    <span className="text-[11px] sm:text-xs font-mono tracking-tight truncate">
                      {project.name}
                    </span>
                  </div>

                  {/* Animated progress underline */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-muted/60 overflow-hidden z-10">
                      <motion.div
                        key={`progress-${idx}-${currentIndex}`}
                        initial={{ width: "0%" }}
                        animate={{ width: isPaused || lightboxOpen ? undefined : "100%" }}
                        transition={{ 
                          duration: isPaused || lightboxOpen ? 0 : SLIDE_DURATION / 1000, 
                          ease: "linear" 
                        }}
                        className="h-full"
                        style={{ backgroundColor: project.themeColor }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Controls: Pause & Arrow Navigation */}
          <div className="hidden sm:flex items-center gap-1 pl-1.5 border-l border-border/60 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="flex size-7 items-center justify-center rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors cursor-pointer"
              title={isPaused ? "Resume auto-play" : "Pause auto-play"}
              aria-label={isPaused ? "Resume auto-play" : "Pause auto-play"}
            >
              {isPaused ? <Play size={11} /> : <Pause size={11} />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              className="flex size-7 items-center justify-center rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors cursor-pointer"
              aria-label="Previous project"
            >
              <ChevronLeft size={13} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex size-7 items-center justify-center rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors cursor-pointer"
              aria-label="Next project"
            >
              <ChevronRight size={13} />
            </button>
          </div>
        </div>

        {/* Main Showcase Dark-Bezel Browser Frame Card */}
        <div className="relative rounded-2xl border border-slate-800/90 bg-[#0b1120] text-slate-200 shadow-elevated overflow-hidden transition-all duration-300">
          
          {/* Dark Browser Window Header Chrome */}
          <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-800/90 bg-[#0f172a]">
            {/* macOS traffic light window dots */}
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="size-2.5 rounded-full bg-[#ff5f56] shadow-xs" />
              <span className="size-2.5 rounded-full bg-[#ffbd2e] shadow-xs" />
              <span className="size-2.5 rounded-full bg-[#27c93f] shadow-xs" />
            </div>

            {/* Centered SSL URL Bar */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-950/90 border border-slate-800 text-[10px] sm:text-[11px] font-mono text-slate-400 max-w-[210px] sm:max-w-xs truncate mx-2">
              <ShieldCheck size={11} className="text-emerald-400 shrink-0" />
              <span className="text-slate-200 truncate">{activeProject.url}</span>
            </div>

            {/* Right Actions: Live Status + Fullscreen Inspect */}
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-wider uppercase text-slate-300">
                <span className="relative flex size-1.5">
                  <span 
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ backgroundColor: activeProject.themeColor }}
                  />
                  <span 
                    className="relative inline-flex rounded-full size-1.5"
                    style={{ backgroundColor: activeProject.themeColor }}
                  />
                </span>
                LIVE
              </span>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/70 text-[10px] font-mono transition-colors cursor-pointer"
                title={`Inspect ${activeProject.name} full screen`}
                aria-label={`Inspect ${activeProject.name} full screen`}
              >
                <Maximize2 size={11} />
                <span className="hidden md:inline">Inspect</span>
              </button>
            </div>
          </div>

          {/* Unobstructed Dashboard Screenshot Preview Area (2:1 natural aspect ratio) */}
          <div className="relative aspect-[2/1] w-full bg-[#121316] overflow-hidden group/canvas">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.28, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                {/* Click anywhere on image to open high-res inspection modal */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="block relative w-full h-full cursor-zoom-in text-left focus:outline-none"
                  title={`Click to enlarge ${activeProject.name} screenshot`}
                >
                  <Image
                    src={activeProject.image}
                    alt={`${activeProject.name} Dashboard Interface`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    priority
                    unoptimized
                    className="object-cover object-left-top w-full h-full transition-transform duration-500 group-hover/canvas:scale-[1.012]"
                  />

                  {/* Subtle hover-only inspect hint — does not block UI at rest */}
                  <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover/canvas:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/90 text-white border border-slate-700 text-xs font-mono font-medium shadow-xl backdrop-blur-md">
                      <Maximize2 size={12} style={{ color: activeProject.themeColor }} />
                      <span>Click to inspect full dashboard</span>
                    </span>
                  </div>
                </button>

                {/* In-Image Hover Navigation Chevrons */}
                <div className="absolute inset-y-0 left-2.5 z-10 flex items-center opacity-0 group-hover/canvas:opacity-100 transition-opacity duration-200">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    className="flex size-8 items-center justify-center rounded-full bg-slate-950/85 backdrop-blur-md border border-slate-700 shadow-md text-slate-200 hover:text-white hover:scale-110 transition-all cursor-pointer"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={16} />
                  </button>
                </div>

                <div className="absolute inset-y-0 right-2.5 z-10 flex items-center opacity-0 group-hover/canvas:opacity-100 transition-opacity duration-200">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    className="flex size-8 items-center justify-center rounded-full bg-slate-950/85 backdrop-blur-md border border-slate-700 shadow-md text-slate-200 hover:text-white hover:scale-110 transition-all cursor-pointer"
                    aria-label="Next slide"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dedicated Telemetry Footer Bar (Metadata moved cleanly out of the screenshot) */}
          <div className="flex flex-nowrap items-center justify-between gap-3 px-4 py-3 border-t border-slate-800/90 bg-[#0f172a]/95">
            {/* Left: Active Module Headline */}
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span 
                className="size-2 rounded-full shrink-0"
                style={{ backgroundColor: activeProject.themeColor }}
              />
              <span className="text-xs font-bold font-mono text-white shrink-0">
                {activeProject.name}
              </span>
              <span className="text-slate-600 hidden sm:inline shrink-0">•</span>
              <span
                className="text-xs text-slate-300 truncate hidden sm:inline"
                title={activeProject.headline}
              >
                {activeProject.headline}
              </span>
            </div>

            {/* Right: KPI Chip + Direct Product Link */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/80 border border-slate-800 text-[11px] font-mono whitespace-nowrap">
                <MetricIcon size={11} style={{ color: activeProject.themeColor }} />
                <span className="text-slate-400">{activeProject.metricLabel}:</span>
                <span className="font-bold" style={{ color: activeProject.themeColor }}>
                  {activeProject.metric}
                </span>
              </div>

              <Link
                href={activeProject.href}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-mono font-semibold text-white transition-colors whitespace-nowrap"
              >
                <span>Explore</span>
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Slide Dots & Arrows */}
        <div className="flex sm:hidden items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            {PROJECT_SLIDES.map((_, idx) => (
              <button
                key={`dot-${idx}`}
                type="button"
                onClick={() => handleSelect(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                  idx === currentIndex ? "w-6 bg-primary" : "w-1.5 bg-border hover:bg-muted-foreground/60"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              className="p-1.5 rounded-lg border border-border/60 bg-card text-muted-foreground cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-1.5 rounded-lg border border-border/60 bg-card text-muted-foreground cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Dashboard Inspection Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.name} enlarged dashboard preview`}
        >
          <div
            className="relative max-w-6xl w-full flex flex-col rounded-2xl overflow-hidden bg-[#0b1120] border border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0f172a] border-b border-slate-800">
              <div className="flex items-center gap-2.5 text-xs font-mono text-slate-200 min-w-0">
                <ProductIcon product={activeProject.id} size={18} className="shrink-0" />
                <span className="font-bold text-white">{activeProject.name}</span>
                <span className="text-slate-500 hidden sm:inline">— {activeProject.headline}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="size-8 rounded-lg flex items-center justify-center border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Previous product preview"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="size-8 rounded-lg flex items-center justify-center border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Next product preview"
                >
                  <ChevronRight size={16} />
                </button>
                <Link
                  href={activeProject.href}
                  className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
                >
                  <span>Visit {activeProject.name}</span>
                  <ArrowUpRight size={13} />
                </Link>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="size-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Close dashboard inspection"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="relative aspect-[2/1] w-full bg-[#121316]">
              <Image
                src={activeProject.image}
                alt={`${activeProject.name} Full Interface`}
                fill
                sizes="100vw"
                unoptimized
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
