"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  ArrowUpRight,
  ShieldCheck, 
  Database, 
  Users,
  Cpu, 
  GitBranch,
  Zap,
  Layers,
  CheckCircle2,
  type LucideIcon
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { HeroProjectsSlider, PROJECT_SLIDES } from "@/components/sections/HeroProjectsSlider";
import { cn } from "@/lib/utils";

interface PillarWorkflow {
  id: string;
  label: string;
  trigger: string;
  engine: string;
  output: string;
}

interface ArchitecturePillar {
  id: string;
  step: string;
  slideId: string | null;
  title: string;
  layerTag: string;
  description: string;
  icon: LucideIcon;
  accentHex: string;
  iconBoxClass: string;
  href: string;
  ctaLabel: string;
  metric: string;
  workflows: PillarWorkflow[];
}

const architecturePillars: ArchitecturePillar[] = [
  {
    id: "erp",
    step: "01",
    slideId: "brainerp",
    title: "ERP & Operations",
    layerTag: "BrainERP Core",
    description: "Finance, multi-warehouse inventory, and supply chain synchronized on a real-time ledger.",
    icon: Database,
    accentHex: "#009cb4",
    iconBoxClass: "bg-[#009cb4]/10 border-[#009cb4]/25 text-[#009cb4]",
    href: "/products/brainerp",
    ctaLabel: "Explore BrainERP",
    metric: "99.99% Availability",
    workflows: [
      {
        id: "order-fulfillment",
        label: "Order-to-Fulfillment",
        trigger: "Deal Closed-Won in BrainCRM",
        engine: "Reserves multi-warehouse inventory & generates dispatch order",
        output: "Posts invoice & revenue entries directly to BrainBooks",
      },
      {
        id: "auto-procurement",
        label: "Automated Procurement",
        trigger: "SKU drops below warehouse reorder threshold",
        engine: "Drafts supplier RFQ with approval routing & budget check",
        output: "Syncs Goods Receipt Note & payable aging in real time",
      },
      {
        id: "live-costing",
        label: "Real-Time Margin Ledger",
        trigger: "Warehouse transfer or landed cost entry",
        engine: "Recalculates weighted average COGS across locations",
        output: "Updates executive P&L and valuation dashboards",
      },
    ],
  },
  {
    id: "crm",
    step: "02",
    slideId: "braincrm",
    title: "CRM & Growth",
    layerTag: "BrainCRM Engine",
    description: "Omnichannel pipelines, server-authoritative quotations, and 1-step lead conversion.",
    icon: Users,
    accentHex: "#f1384a",
    iconBoxClass: "bg-[#f1384a]/10 border-[#f1384a]/25 text-[#f1384a]",
    href: "/products/braincrm",
    ctaLabel: "Explore BrainCRM",
    metric: "Real-Time Pipeline Sync",
    workflows: [
      {
        id: "lead-conversion",
        label: "1-Step Lead Conversion",
        trigger: "Qualified campaign lead synced from BrainMKT",
        engine: "Commits Contact, Account & Opportunity in one DB transaction",
        output: "Assigns territory owner & schedules next follow-up SLA",
      },
      {
        id: "server-quotes",
        label: "Server-Authoritative Quotes",
        trigger: "Rep configures catalog items & discount rules",
        engine: "Server calculates exact decimal discounts, VAT & totals",
        output: "Generates locked revision PDF & updates weighted forecast",
      },
      {
        id: "customer-360",
        label: "Unified Customer 360",
        trigger: "Calls, meetings, files, or service escalations",
        engine: "Correlates all activity onto one tenant-isolated timeline",
        output: "Triggers overdue alerts before deals go cold",
      },
    ],
  },
  {
    id: "ai",
    step: "03",
    slideId: null,
    title: "AI & Intelligence",
    layerTag: "Private Agent Mesh",
    description: "Autonomous task agents, enterprise document reasoning, and private tenant-safe LLMs.",
    icon: Cpu,
    accentHex: "#d97706",
    iconBoxClass: "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400",
    href: "/solutions/ai",
    ctaLabel: "Explore AI Solutions",
    metric: "Private Agent Workflows",
    workflows: [
      {
        id: "doc-reasoning",
        label: "Invoice & Doc Reasoning",
        trigger: "Supplier PDF invoice or purchase contract uploaded",
        engine: "Private OCR & LLM extracts line items, tax ID & anomalies",
        output: "Pre-populates verified voucher draft for human approval",
      },
      {
        id: "deal-copilot",
        label: "Pipeline Risk Copilot",
        trigger: "High-value deal stalls for 7+ days without touchpoint",
        engine: "Synthesizes call history, quotes & stakeholder context",
        output: "Suggests next action & drafts tailored follow-up",
      },
      {
        id: "ops-triage",
        label: "Autonomous Ops Triage",
        trigger: "Cross-module inventory alert or compliance deadline",
        engine: "Evaluates role permissions & company policy guardrails",
        output: "Executes bounded workflow with immutable audit log",
      },
    ],
  },
  {
    id: "modernization",
    step: "04",
    slideId: null,
    title: "Legacy Modernization",
    layerTag: "Cloud & API Bridge",
    description: "Refactor monolithic systems into containerized Clean Architecture microservices.",
    icon: GitBranch,
    accentHex: "#0065bd",
    iconBoxClass: "bg-[#0065bd]/10 border-[#0065bd]/25 text-[#0065bd] dark:text-sky-400",
    href: "/services/modernization",
    ctaLabel: "Explore Modernization",
    metric: "Zero-Downtime Migration",
    workflows: [
      {
        id: "api-bridge",
        label: "Strangler-Fig API Bridge",
        trigger: "Legacy desktop ERP or siloed SQL database",
        engine: "Exposes versioned /api/v1 REST contracts & webhook bus",
        output: "Connects modern Brainzon modules without halting ops",
      },
      {
        id: "cdc-sync",
        label: "Zero-Downtime Cutover",
        trigger: "Continuous Change Data Capture stream enabled",
        engine: "Validates schemas & reconciles parity shadow-reads",
        output: "Migrates live enterprise workloads with zero data loss",
      },
      {
        id: "clean-arch",
        label: "Containerized Scale",
        trigger: "Tightly coupled legacy codebase",
        engine: "Decomposes into modular Clean Architecture services",
        output: "Delivers multi-tenant isolation & automated CI/CD",
      },
    ],
  },
];

export function Hero() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState(0);

  const activePillar = architecturePillars[activePillarIndex] ?? architecturePillars[0]!;
  const activeWorkflow =
    activePillar.workflows[activeWorkflowIndex] ?? activePillar.workflows[0]!;

  const handleSelectPillar = (index: number) => {
    setActivePillarIndex(index);
    setActiveWorkflowIndex(0);
    const pillar = architecturePillars[index];
    if (pillar?.slideId) {
      const slideIdx = PROJECT_SLIDES.findIndex((s) => s.id === pillar.slideId);
      if (slideIdx !== -1) {
        setActiveSlideIndex(slideIdx);
      }
    }
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-12 md:pb-20 border-b border-border/40 bg-background transition-colors duration-300">
      {/* Dynamic background glows */}
      <div className="absolute top-[-10%] left-[-10%] -z-10 h-[60%] w-[60%] rounded-full bg-radial-gradient from-primary/10 via-transparent to-transparent opacity-60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] -z-10 h-[60%] w-[60%] rounded-full bg-radial-gradient from-secondary/5 via-transparent to-transparent opacity-40 blur-3xl pointer-events-none" />

      {/* Decorative tech grid backdrop */}
      <div 
        className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(30,51,77,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,51,77,0.06)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" 
        aria-hidden="true"
      />

      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-center">
          {/* Left Column: Heading, copy, CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-foreground leading-[1.1]">
              Architecting{" "}
              <span className="bg-[linear-gradient(to_right,#f1384a,#fac316,#009cb4,#fac316,#f1384a)] bg-[size:200%_auto] bg-clip-text text-transparent animate-gradient-flow drop-shadow-[0_0_15px_rgba(0,156,180,0.18)] dark:drop-shadow-[0_0_20px_rgba(0,156,180,0.3)]">
                Connected Enterprises
              </span>{" "}
              for an AI-Driven Future
            </h1>

            <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              Connecting operations, customer relationships, marketing, and accounting through proprietary applications and dedicated AI agents, alongside enterprise platforms and legacy modernization.
            </p>

            {/* Action buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <Link
                href="/solutions"
                className={cn(
                  "inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 text-sm font-semibold rounded-lg text-primary-foreground bg-primary hover:bg-primary/90 shadow-glow-primary transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                )}
              >
                <span>Explore Ecosystem</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="https://calendly.com/brainzon/new-meeting" target="_blank" rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 text-sm font-semibold rounded-lg border border-border bg-card/60 backdrop-blur-sm text-foreground hover:bg-muted/50 transition-colors duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                )}
              >
                <span>Consult an Expert</span>
                <ArrowRight size={16} className="text-primary" />
              </Link>
            </div>

            {/* High-Contrast Enterprise Trust Line */}
            <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck size={15} className="text-primary shrink-0" />
              <span>Multi-tenant isolation · Clean architecture · Private AI agents</span>
            </div>
          </div>

          {/* Right Column: Interactive Browser Slider */}
          <div className="lg:col-span-6 w-full flex justify-center">
            <HeroProjectsSlider
              activeIndex={activeSlideIndex}
              onSelectIndex={setActiveSlideIndex}
            />
          </div>
        </div>

        {/* Hero Architecture Section: Interactive One Intelligent Foundation */}
        <div className="mt-10 md:mt-14 pt-8 md:pt-10 border-t border-border/40">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 text-left">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-bold text-primary uppercase tracking-widest font-mono">
                  Core Architecture
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                One Intelligent Foundation
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl">
                Click any pillar below to inspect how applications, AI agents, and legacy systems share one real-time data bus.
              </p>
            </div>

            {/* Live Operational Status */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/60 bg-card/60 backdrop-blur-sm text-xs font-mono text-muted-foreground shrink-0 self-start sm:self-auto">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              <span>All Systems Operational</span>
              <span className="text-border">|</span>
              <span className="text-foreground/90 font-semibold">99.99% SLA</span>
            </div>
          </div>

          {/* 4 Interactive Pillar Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
            {architecturePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isSelected = idx === activePillarIndex;
              const matchedSlideIdx = pillar.slideId
                ? PROJECT_SLIDES.findIndex((s) => s.id === pillar.slideId)
                : -1;
              const isInSlider = matchedSlideIdx !== -1 && matchedSlideIdx === activeSlideIndex;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handleSelectPillar(idx)}
                  aria-pressed={isSelected}
                  className={cn(
                    "group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer overflow-hidden",
                    isSelected
                      ? "border-border bg-card shadow-md"
                      : "border-border/60 bg-card/45 hover:bg-card/85 hover:border-border"
                  )}
                  style={
                    isSelected
                      ? {
                          borderColor: pillar.accentHex,
                          boxShadow: `0 10px 28px -12px ${pillar.accentHex}45`,
                        }
                      : undefined
                  }
                >
                  {/* Top Active Accent Bar */}
                  {isSelected && (
                    <motion.div
                      layoutId="active-foundation-bar"
                      className="absolute top-0 left-0 right-0 h-[3px]"
                      style={{ backgroundColor: pillar.accentHex }}
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}

                  <div>
                    {/* Step + Icon + Status */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className={cn("flex size-9 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105", pillar.iconBoxClass)}>
                          <Icon size={17} />
                        </div>
                        <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-muted-foreground">
                          {pillar.step} · {pillar.layerTag}
                        </span>
                      </div>

                      {isInSlider && (
                        <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                          In Preview
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-sm sm:text-base font-bold text-foreground">
                      {pillar.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Footer row: Metric + Inspect prompt */}
                  <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground truncate">
                      <span
                        className="size-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: pillar.accentHex }}
                      />
                      <span className="truncate">{pillar.metric}</span>
                    </span>
                    <span
                      className={cn(
                        "text-[10px] font-bold shrink-0 transition-opacity",
                        isSelected ? "opacity-100" : "opacity-60 group-hover:opacity-100"
                      )}
                      style={isSelected ? { color: pillar.accentHex } : undefined}
                    >
                      {isSelected ? "Active ↓" : "Inspect →"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Architecture Flow Inspector Panel */}
          <div className="mt-4 rounded-2xl border border-border/80 bg-card/90 backdrop-blur-md p-4 sm:p-5 shadow-sm">
            {/* Top Bar: Active Pillar Info + Interactive Scenario Switcher + Direct Page CTA */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-border/50">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold text-white"
                  style={{ backgroundColor: activePillar.accentHex }}
                >
                  <Layers size={11} />
                  <span>{activePillar.title}</span>
                </span>

                {/* 3 Selectable Workflow Pills */}
                <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={`${activePillar.title} workflows`}>
                  {activePillar.workflows.map((wf, wfIdx) => {
                    const isWfActive = wfIdx === activeWorkflowIndex;
                    return (
                      <button
                        key={wf.id}
                        type="button"
                        role="tab"
                        aria-selected={isWfActive}
                        onClick={() => setActiveWorkflowIndex(wfIdx)}
                        className={cn(
                          "px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer border",
                          isWfActive
                            ? "bg-background text-foreground font-semibold border-border shadow-xs"
                            : "bg-surface/60 border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        )}
                      >
                        {wf.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Link
                href={activePillar.href}
                className="inline-flex items-center gap-1.5 self-start lg:self-auto px-3.5 py-1.5 rounded-lg bg-surface hover:bg-muted border border-border/80 text-xs font-mono font-semibold text-foreground hover:text-primary transition-colors shrink-0"
              >
                <span>{activePillar.ctaLabel}</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>

            {/* Bottom 3-Stage Connected Data-Flow Pipeline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activePillar.id}-${activeWorkflow.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-4 grid grid-cols-1 md:grid-cols-11 gap-3 items-stretch"
              >
                {/* Step 1: Event Trigger */}
                <div className="md:col-span-3 rounded-xl border border-border/60 bg-surface/60 p-3.5 flex flex-col justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                    <Zap size={11} style={{ color: activePillar.accentHex }} />
                    <span>01 · Event Trigger</span>
                  </div>
                  <p className="text-xs sm:text-[13px] font-semibold text-foreground leading-snug">
                    {activeWorkflow.trigger}
                  </p>
                </div>

                {/* Flow Arrow 1 */}
                <div className="hidden md:flex md:col-span-1 items-center justify-center text-muted-foreground/60">
                  <div className="flex items-center w-full">
                    <div className="h-[1.5px] flex-1 bg-border/80" />
                    <ArrowRight size={14} className="shrink-0 mx-0.5" style={{ color: activePillar.accentHex }} />
                    <div className="h-[1.5px] flex-1 bg-border/80" />
                  </div>
                </div>

                {/* Step 2: Unified Engine Processing */}
                <div className="md:col-span-3 rounded-xl border border-border/60 bg-surface/60 p-3.5 flex flex-col justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                    <Cpu size={11} style={{ color: activePillar.accentHex }} />
                    <span>02 · Unified Engine</span>
                  </div>
                  <p className="text-xs sm:text-[13px] font-semibold text-foreground leading-snug">
                    {activeWorkflow.engine}
                  </p>
                </div>

                {/* Flow Arrow 2 */}
                <div className="hidden md:flex md:col-span-1 items-center justify-center text-muted-foreground/60">
                  <div className="flex items-center w-full">
                    <div className="h-[1.5px] flex-1 bg-border/80" />
                    <ArrowRight size={14} className="shrink-0 mx-0.5" style={{ color: activePillar.accentHex }} />
                    <div className="h-[1.5px] flex-1 bg-border/80" />
                  </div>
                </div>

                {/* Step 3: Connected Enterprise Outcome */}
                <div className="md:col-span-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5 flex flex-col justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                    <CheckCircle2 size={11} />
                    <span>03 · Synced Outcome</span>
                  </div>
                  <p className="text-xs sm:text-[13px] font-semibold text-foreground leading-snug">
                    {activeWorkflow.output}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
