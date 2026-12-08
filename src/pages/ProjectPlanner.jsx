import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  FileText,
  Copy,
  Download,
  Send,
  CheckCircle2,
  AlertCircle,
  Globe,
  Bot,
  Smartphone,
  LayoutGrid,
  Cloud,
} from "lucide-react";
import { submitProjectBrief } from "../services/api";

const STEPS = [
  { id: 1, title: "Basic Information", subtitle: "Contact & organization" },
  { id: 2, title: "Project Requirements", subtitle: "Solution & core goals" },
  { id: 3, title: "Scope & Timeline", subtitle: "Features, schedule & budget" },
  { id: 4, title: "Project Brief", subtitle: "Review & submit brief" },
];

const INDUSTRIES = [
  "FinTech & Banking",
  "Healthcare & Life Sciences",
  "E-Commerce & Retail",
  "EdTech & Learning",
  "SaaS & Enterprise Software",
  "Real Estate & PropTech",
  "Logistics & Supply Chain",
  "Other",
];

const SERVICE_OPTIONS = [
  {
    id: "Web Development",
    label: "Web Development",
    desc: "Custom web apps, portals & platforms",
    icon: Globe,
  },
  {
    id: "AI & Automation",
    label: "AI & Automation",
    desc: "LLM agents, RAG & workflow automation",
    icon: Bot,
  },
  {
    id: "Mobile Application Development",
    label: "Mobile App",
    desc: "iOS & Android cross-platform apps",
    icon: Smartphone,
  },
  {
    id: "SaaS Development",
    label: "SaaS Development",
    desc: "Multi-tenant cloud software products",
    icon: LayoutGrid,
  },
  {
    id: "Cloud Solutions",
    label: "Cloud Solutions",
    desc: "AWS/Azure infrastructure & DevOps",
    icon: Cloud,
  },
];

const FEATURE_MODULES = [
  "User Authentication & Role Access",
  "Admin Analytics Dashboard",
  "AI Chatbot / Agent Integration",
  "Payment Gateway & Subscriptions",
  "Third-Party API / CRM Sync",
  "Real-Time Notifications",
  "Automated Reporting & Exports",
  "Cloud Auto-Scaling & CI/CD",
];

const TIMELINES = [
  "Urgent (4 – 6 Weeks)",
  "Standard MVP (2 – 3 Months)",
  "Full-Scale Build (3 – 6 Months)",
  "Flexible / Phased Rollout",
];

const BUDGET_RANGES = [
  "$5,000 – $10,000 (MVP / Prototype)",
  "$10,000 – $25,000 (Growth Product)",
  "$25,000 – $50,000 (Enterprise Platform)",
  "$50,000+ (Custom Ecosystem)",
  "Need Architectural Consultation",
];

export default function ProjectPlanner() {
  const [searchParams] = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    industry: "",
    projectName: "",
    serviceType: "Web Development",
    projectSummary: "",
    targetAudience: "",
    selectedFeatures: ["User Authentication & Role Access", "Admin Analytics Dashboard"],
    timeline: "Standard MVP (2 – 3 Months)",
    budget: "$10,000 – $25,000 (Growth Product)",
    additionalNotes: "",
  });

  useEffect(() => {
    const preselected = searchParams.get("service");
    if (preselected && SERVICE_OPTIONS.some((s) => s.id === preselected)) {
      setFormData((prev) => ({ ...prev, serviceType: preselected }));
    }
  }, [searchParams]);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const toggleFeature = (feature) => {
    setFormData((prev) => {
      const exists = prev.selectedFeatures.includes(feature);
      return {
        ...prev,
        selectedFeatures: exists
          ? prev.selectedFeatures.filter((f) => f !== feature)
          : [...prev.selectedFeatures, feature],
      };
    });
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
      if (!formData.email.trim()) {
        newErrors.email = "Work email is required.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Enter a valid email address.";
      }
      if (!formData.companyName.trim()) newErrors.companyName = "Company name is required.";
      if (!formData.industry) newErrors.industry = "Please select an industry.";
    }

    if (step === 2) {
      if (!formData.projectName.trim()) newErrors.projectName = "Project name is required.";
      if (!formData.serviceType) newErrors.serviceType = "Please choose a primary service.";
      if (!formData.projectSummary.trim() || formData.projectSummary.trim().length < 20) {
        newErrors.projectSummary =
          "Please provide a brief overview (at least 20 characters).";
      }
    }

    if (step === 3) {
      if (formData.selectedFeatures.length === 0) {
        newErrors.selectedFeatures = "Select at least one core capability.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const generateFormattedBriefText = () => {
    return `CYNBIT TECHNOLOGIES — SMART PROJECT BRIEF
Generated on: ${new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}

1. CLIENT & ORGANIZATION PROFILE
- Contact Name: ${formData.fullName}
- Email Address: ${formData.email}
- Company Name: ${formData.companyName}
- Industry Sector: ${formData.industry}

2. PROJECT OVERVIEW
- Project Name: ${formData.projectName}
- Primary Practice Area: ${formData.serviceType}
- Target Users / Audience: ${formData.targetAudience || "Not specified"}
- Objective & Problem Statement:
  ${formData.projectSummary}

3. FUNCTIONAL CAPABILITIES & SCOPE
${formData.selectedFeatures.map((f) => `- [x] ${f}`).join("\n")}

4. DELIVERY & INVESTMENT PARAMETERS
- Target Timeline: ${formData.timeline}
- Estimated Budget Tier: ${formData.budget}
- Additional Technical Notes: ${formData.additionalNotes || "None"}

---
Prepared via Cynbit Smart Project Planner (cynbit.in)
`;
  };

  const handleCopyBrief = async () => {
    await navigator.clipboard.writeText(generateFormattedBriefText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadBrief = () => {
    const blob = new Blob([generateFormattedBriefText()], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${formData.projectName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}-cynbit-brief.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await submitProjectBrief({
        ...formData,
        generatedBrief: generateFormattedBriefText(),
      });
      setSubmitResult(response);
    } catch (error) {
      setErrors({
        submit: `${error.message} Your brief was not submitted. You can still download it.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-slate-50/70 py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cynbit-50 border border-cynbit-200 text-cynbit-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cynbit-600" />
            CYNBIT SMART PROJECT PLANNER
          </span>
          <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Build Your Project Brief
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Complete each step to structure your technical requirements for Cynbit&apos;s engineering team.
          </p>
        </div>

        <div className="mb-8 bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {STEPS.map((step) => {
              const isCompleted = currentStep > step.id || submitResult;
              const isActive = currentStep === step.id && !submitResult;
              return (
                <div key={step.id} className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                      isCompleted
                        ? "bg-cynbit-600 text-white"
                        : isActive
                        ? "bg-cynbit-900 text-white ring-4 ring-cynbit-100"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4" /> : step.id}
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-xs sm:text-sm font-bold truncate ${
                        isActive || isCompleted ? "text-slate-900" : "text-slate-500"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate hidden sm:block">
                      {step.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cynbit-800 to-cynbit-500 transition-all duration-300"
              style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-10">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Step 1: Basic Information
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Tell us about yourself and the organization behind this project.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    placeholder="e.g., Ananya Sharma"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="ananya@company.com"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Company Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => updateField("companyName", e.target.value)}
                    placeholder="e.g., NovaTech Systems Pvt. Ltd."
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100"
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-xs text-rose-600">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Industry <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => updateField("industry", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100"
                  >
                    <option value="">Select your industry...</option>
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                  {errors.industry && (
                    <p className="mt-1 text-xs text-rose-600">{errors.industry}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Step 2: Project Requirements
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Define your initiative name, primary solution category, and core business objectives.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Project Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.projectName}
                    onChange={(e) => updateField("projectName", e.target.value)}
                    placeholder="e.g., AI Customer Support & Triage Portal"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100"
                  />
                  {errors.projectName && (
                    <p className="mt-1 text-xs text-rose-600">{errors.projectName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Target Users / Audience
                  </label>
                  <input
                    type="text"
                    value={formData.targetAudience}
                    onChange={(e) => updateField("targetAudience", e.target.value)}
                    placeholder="e.g., B2B enterprise clients, internal operations team"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                  Service Type <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {SERVICE_OPTIONS.map((service) => {
                    const Icon = service.icon;
                    const selected = formData.serviceType === service.id;
                    return (
                      <button
                        type="button"
                        key={service.id}
                        onClick={() => updateField("serviceType", service.id)}
                        className={`text-left p-4 rounded-xl border transition-all ${
                          selected
                            ? "border-cynbit-700 bg-cynbit-50/70 ring-2 ring-cynbit-200"
                            : "border-slate-200 hover:border-cynbit-300 bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <Icon
                            className={`w-5 h-5 ${
                              selected ? "text-cynbit-700" : "text-slate-500"
                            }`}
                          />
                          {selected && (
                            <span className="w-5 h-5 rounded-full bg-cynbit-700 text-white flex items-center justify-center">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <p className="mt-2.5 text-sm font-bold text-slate-900">
                          {service.label}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">{service.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Project Goals &amp; Problem Statement{" "}
                  <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={formData.projectSummary}
                  onChange={(e) => updateField("projectSummary", e.target.value)}
                  placeholder="Describe the core workflow you want to build or automate, key pain points, and expected business outcomes..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100"
                />
                {errors.projectSummary && (
                  <p className="mt-1 text-xs text-rose-600">{errors.projectSummary}</p>
                )}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Step 3: Capabilities, Timeline &amp; Budget
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Select key modules and delivery expectations to calibrate your architectural brief.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                  Core Functional Modules <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {FEATURE_MODULES.map((feature) => {
                    const active = formData.selectedFeatures.includes(feature);
                    return (
                      <button
                        type="button"
                        key={feature}
                        onClick={() => toggleFeature(feature)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl border text-left text-sm transition-all ${
                          active
                            ? "border-cynbit-700 bg-cynbit-50/70 text-cynbit-950 font-medium"
                            : "border-slate-200 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        <span>{feature}</span>
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                            active
                              ? "bg-cynbit-700 border-cynbit-700 text-white"
                              : "border-slate-300"
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.selectedFeatures && (
                  <p className="mt-1 text-xs text-rose-600">{errors.selectedFeatures}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Expected Delivery Timeline
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => updateField("timeline", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100"
                  >
                    {TIMELINES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Estimated Budget Range
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => updateField("budget", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100"
                  >
                    {BUDGET_RANGES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Existing Tech Stack or Compliance Notes (Optional)
                </label>
                <input
                  type="text"
                  value={formData.additionalNotes}
                  onChange={(e) => updateField("additionalNotes", e.target.value)}
                  placeholder="e.g., Must integrate with existing AWS VPC, PostgreSQL, or Salesforce CRM"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100"
                />
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              {submitResult ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-cynbit-50 text-cynbit-700 border border-cynbit-200 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Project Brief Submitted to Cynbit
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Reference ID:{" "}
                    <span className="font-mono font-bold text-cynbit-800">
                      {submitResult.referenceId}
                    </span>
                    . A Cynbit solution architect will review your structured brief and reach out to{" "}
                    <span className="font-semibold text-slate-800">{formData.email}</span>.
                  </p>
                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadBrief}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-cynbit-800 text-white hover:bg-cynbit-900"
                    >
                      <Download className="w-4 h-4" /> Download Brief (.txt)
                    </button>
                    <Link
                      to="/"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50"
                    >
                      Back to Home
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cynbit-700 uppercase tracking-wider">
                        <FileText className="w-3.5 h-3.5" /> Executive Summary Ready
                      </div>
                      <h2 className="text-xl font-bold text-slate-900 mt-1">
                        {formData.projectName}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        {copied ? "Copied!" : "Copy Brief"}
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadBrief}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-6 space-y-5 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-200">
                      <div>
                        <span className="text-xs text-slate-500 block">Prepared For</span>
                        <span className="font-bold text-slate-900">
                          {formData.fullName} — {formData.companyName}
                        </span>
                        <span className="text-xs text-slate-600 block">
                          {formData.email} • {formData.industry}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">
                          Selected Practice &amp; Timeline
                        </span>
                        <span className="font-bold text-cynbit-800">
                          {formData.serviceType}
                        </span>
                        <span className="text-xs text-slate-600 block">
                          {formData.timeline} • {formData.budget}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Objective &amp; Problem Statement
                      </h4>
                      <p className="text-slate-700 leading-relaxed">
                        {formData.projectSummary}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Scoped Functional Modules ({formData.selectedFeatures.length})
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {formData.selectedFeatures.map((feat) => (
                          <span
                            key={feat}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-800"
                          >
                            <Check className="w-3 h-3 text-cynbit-600" />
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {errors.submit && (
                    <div className="flex items-center gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errors.submit}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {!submitResult && (
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
              ) : (
                <Link
                  to="/"
                  className="text-sm font-medium text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </Link>
              )}

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-cynbit-800 hover:bg-cynbit-900 shadow-sm transition-all"
                >
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-cynbit-700 hover:bg-cynbit-800 disabled:opacity-60 shadow-sm transition-all"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? "Submitting Brief..." : "Submit Brief to Cynbit"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
