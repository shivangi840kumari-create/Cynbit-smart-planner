import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Globe,
  Bot,
  Smartphone,
  LayoutGrid,
  Cloud,
  CheckCircle2,
  Sparkles,
  FileText,
  Clock,
  ShieldCheck,
  Quote,
} from "lucide-react";

const SERVICES = [
  {
    title: "Web Development",
    description:
      "High-performance web applications, enterprise portals, and conversion-focused platforms built with modern React and scalable APIs.",
    icon: Globe,
    tag: "Full-Stack Architecture",
  },
  {
    title: "AI & Automation",
    description:
      "Autonomous AI agents, LLM workflow orchestration, intelligent document pipelines, and predictive business automation.",
    icon: Bot,
    tag: "LLM & Agent Systems",
  },
  {
    title: "Mobile Application Development",
    description:
      "Cross-platform iOS and Android applications engineered for seamless offline sync, intuitive UX, and reliable scale.",
    icon: Smartphone,
    tag: "iOS & Android",
  },
  {
    title: "SaaS Development",
    description:
      "Multi-tenant SaaS products from MVP blueprinting to subscription billing, role-based access, and analytics dashboards.",
    icon: LayoutGrid,
    tag: "Multi-Tenant Platforms",
  },
  {
    title: "Cloud Solutions",
    description:
      "Zero-downtime cloud migrations, containerized deployments, CI/CD automation, and resilient AWS/Azure architectures.",
    icon: Cloud,
    tag: "AWS & Azure",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Share Company & Context",
    description:
      "Tell us who you are, your industry domain, and the operational context behind your initiative.",
  },
  {
    number: "02",
    title: "Define Scope & Capabilities",
    description:
      "Select your target service track, core functional modules, and technical integrations without guesswork.",
  },
  {
    number: "03",
    title: "Align Timeline & Investment",
    description:
      "Specify your preferred launch window and budget tier so our architects tailor a realistic roadmap.",
  },
  {
    number: "04",
    title: "Receive Your Project Brief",
    description:
      "Generate an instant, structured architectural brief ready for review with Cynbit's solution engineers.",
  },
];

const BENEFITS = [
  {
    icon: FileText,
    title: "Zero Blank-Page Friction",
    description:
      "Guided prompts translate high-level business goals into structured technical specifications in under 3 minutes.",
  },
  {
    icon: Clock,
    title: "Faster Discovery Calls",
    description:
      "Our engineering architects review your brief beforehand, turning initial calls into actionable solution sessions.",
  },
  {
    icon: ShieldCheck,
    title: "Accurate Scope & Estimates",
    description:
      "Clear module selection eliminates ambiguity, yielding transparent timelines and realistic budget alignment.",
  },
];

const TESTIMONIALS = [
  {
    badge: "Sample Client Feedback",
    quote:
      "Using Cynbit's structured project intake helped our leadership team clarify our SaaS MVP modules before our very first engineering call.",
    author: "Aarav Mehta",
    role: "Product Lead, FinEdge Solutions (Sample)",
  },
  {
    badge: "Sample Client Feedback",
    quote:
      "Instead of back-and-forth emails trying to explain our AI workflow requirements, the Smart Planner generated a clean brief our stakeholders approved immediately.",
    author: "Neha Kulkarni",
    role: "Operations Director, MedFlow Systems (Sample)",
  },
  {
    badge: "Sample Client Feedback",
    quote:
      "The clarity of the architectural scoping process mirrors the quality of Cynbit's production engineering. Truly seamless from day one.",
    author: "Rohan Verma",
    role: "Founder, CloudCart Retail (Sample)",
  },
];

export default function LandingPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-cynbit-50/70 via-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cynbit-50 border border-cynbit-200 text-cynbit-800 text-xs font-semibold tracking-wide mb-6">
              <Sparkles className="w-3.5 h-3.5 text-cynbit-600" />
              CYNBIT INTERACTIVE DISCOVERY ENGINE
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Let&apos;s Build Something{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cynbit-800 to-cynbit-500">
                Amazing Together
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Skip vague contact forms. Use the{" "}
              <strong className="font-semibold text-slate-800">
                Cynbit Smart Project Planner
              </strong>{" "}
              to define your goals, select technical capabilities, and generate a structured project brief tailored for Cynbit&apos;s engineering architects.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/planner"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-base font-semibold text-white bg-cynbit-800 hover:bg-cynbit-900 shadow-soft hover:shadow-md transition-all"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:border-cynbit-300 hover:bg-slate-50 transition-all"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-200/70 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cynbit-600" />
                Structured Architectural Scoping
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cynbit-600" />
                Instant Downloadable Project Brief
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cynbit-600" />
                Direct Review by Senior Architects
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-cynbit-700">
              Engineering Capabilities
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Solutions Built for Scale &amp; Precision
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Select any of our core practice areas inside the Smart Project Planner to customize your technical roadmap.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group relative bg-white rounded-2xl border border-slate-200/90 p-7 shadow-card hover:border-cynbit-400 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-cynbit-50 text-cynbit-700 flex items-center justify-center group-hover:bg-cynbit-800 group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      to={`/planner?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-cynbit-700 hover:text-cynbit-900 group-hover:gap-2 transition-all"
                    >
                      Plan this solution <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="py-20 lg:py-24 bg-slate-50 border-y border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-cynbit-700">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              From Idea to Actionable Brief in Four Steps
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Designed to replace ambiguous inquiry forms with structured engineering clarity.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm relative"
              >
                <span className="inline-block font-display text-xs font-extrabold tracking-wider text-cynbit-700 bg-cynbit-50 border border-cynbit-200 px-2.5 py-1 rounded-lg">
                  STEP {step.number}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-cynbit-700">
                Why Smart Project Planner
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Engineered for Clarity Before Code Begins
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                At Cynbit Technologies, we bridge technical precision with business growth. Great software starts with shared alignment—our Smart Project Planner structures your vision into an executive-grade project brief in minutes.
              </p>
              <div className="pt-2">
                <Link
                  to="/planner"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-cynbit-800 hover:bg-cynbit-900 transition-colors"
                >
                  Launch Project Planner <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80"
                  >
                    <div className="w-10 h-10 rounded-xl bg-cynbit-800 text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-cynbit-700">
                Client Experience
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 tracking-tight">
                How Teams Use Cynbit Discovery
              </h2>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200 self-start sm:self-auto">
              Illustrative Sample Testimonials
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.author}
                className="bg-white rounded-2xl border border-slate-200/80 p-7 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-6 h-6 text-cynbit-600/60" />
                    <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <p className="text-sm font-bold text-slate-900">{item.author}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-cynbit-950 via-cynbit-900 to-cynbit-800 px-8 py-12 sm:px-14 sm:py-16 text-center text-white shadow-soft">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              Ready to Blueprint Your Next Digital Product?
            </h2>
            <p className="mt-4 text-cynbit-100 max-w-xl mx-auto text-sm sm:text-base">
              Complete the 4-step Smart Project Planner to generate a customized project brief for Cynbit Technologies.
            </p>
            <div className="mt-8">
              <Link
                to="/planner"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-white text-cynbit-900 hover:bg-cynbit-50 transition-colors shadow-sm"
              >
                Start Your Project Brief <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
