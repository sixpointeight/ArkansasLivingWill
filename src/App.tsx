import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FileEdit,
  Printer,
  RotateCcw,
  Scale,
  Sparkles,
} from "lucide-react";
import {
  DEFAULT_LIVING_WILL,
  LivingWillData,
  SAMPLE_LIVING_WILL,
} from "./types/livingWill";
import { LivingWillPreview } from "./components/LivingWillPreview";
import {
  Step1Declarant,
  Step2Directives,
  Step3Proxy,
  Step4FinancialAssets,
  Step4Execution,
  Step5Review,
} from "./components/WizardSteps";
import { generatePlainTextDeclaration } from "./utils/documentExport";

const STORAGE_KEY = "ar_living_will_draft_v1";

const STEPS = [
  { id: 1, label: "Declarant" },
  { id: 2, label: "Directives" },
  { id: 3, label: "Proxy" },
  { id: 4, label: "Financial" },
  { id: 5, label: "Execution" },
  { id: 6, label: "Review" },
];

export default function App() {
  const [data, setData] = useState<LivingWillData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_LIVING_WILL, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage parse errors
    }
    return DEFAULT_LIVING_WILL;
  });

  const [step, setStep] = useState<number>(1);
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const handleUpdate = (updates: Partial<LivingWillData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  const handleReset = () => {
    setData(DEFAULT_LIVING_WILL);
    setStep(1);
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleLoadSample = () => {
    setData(SAMPLE_LIVING_WILL);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTxt = () => {
    const text = generatePlainTextDeclaration(data);
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const slug = (data.fullName.trim() || "arkansas")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    a.href = url;
    a.download = `${slug}-arkansas-living-will.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyText = async () => {
    const text = generatePlainTextDeclaration(data);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard permission denied
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* Top Navbar (hidden when printing) */}
      <header className="no-print bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-600 text-white">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-tight">
                Arkansas Living Will Generator
              </h1>
              <p className="text-[11px] text-slate-400">
                Ark. Code Ann. § 20-17-201 et seq. (Rights of the Terminally Ill or Permanently Unconscious Act)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium px-3 py-1.5 transition-colors"
              title="Fill form with sample data"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden sm:inline">Load Sample</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium px-3 py-1.5 transition-colors"
              title="Clear all fields"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3.5 py-1.5 transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Edit/Preview Toggle */}
      <div className="no-print lg:hidden bg-white border-b border-slate-200 px-4 py-2 flex gap-2">
        <button
          type="button"
          onClick={() => setMobileTab("edit")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-colors ${
            mobileTab === "edit"
              ? "bg-blue-700 text-white"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          <FileEdit className="h-3.5 w-3.5" />
          Edit Form (Step {step}/6)
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("preview")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-colors ${
            mobileTab === "preview"
              ? "bg-blue-700 text-white"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          Preview Document
        </button>
      </div>

      {/* Main Split Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Wizard Form */}
        <section
          className={`no-print lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 ${
            mobileTab === "edit" ? "block" : "hidden lg:block"
          }`}
        >
          {/* Stepper Bar */}
          <nav aria-label="Form Steps" className="mb-6">
            <ol className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {STEPS.map((s) => {
                const active = step === s.id;
                const completed = step > s.id;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => setStep(s.id)}
                      className={`w-full text-left p-2 rounded-lg border transition-colors ${
                        active
                          ? "border-blue-600 bg-blue-50 text-blue-900"
                          : completed
                          ? "border-emerald-200 bg-emerald-50/60 text-emerald-800"
                          : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"
                      }`}
                    >
                      <div className="text-[10px] font-bold uppercase tracking-wider">
                        Step {s.id}
                      </div>
                      <div className="text-[11px] font-semibold truncate">{s.label}</div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Active Step Body */}
          <div className="min-h-[380px]">
            {step === 1 && <Step1Declarant data={data} onChange={handleUpdate} />}
            {step === 2 && <Step2Directives data={data} onChange={handleUpdate} />}
            {step === 3 && <Step3Proxy data={data} onChange={handleUpdate} />}
            {step === 4 && <Step4FinancialAssets data={data} onChange={handleUpdate} />}
            {step === 5 && <Step4Execution data={data} onChange={handleUpdate} />}
            {step === 6 && (
              <Step5Review
                data={data}
                onPrint={handlePrint}
                onDownloadTxt={handleDownloadTxt}
                onCopyText={handleCopyText}
                copied={copied}
              />
            )}
          </div>

          {/* Step Navigation Footer */}
          <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-slate-700 px-3.5 py-2 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </button>

            <span className="text-[11px] text-slate-500 font-medium">
              Auto-saved locally in browser
            </span>

            {step < 6 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(6, s + 1))}
                className="inline-flex items-center gap-1 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2 transition-colors"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 transition-colors"
              >
                <Printer className="h-3.5 w-3.5" />
                Print
              </button>
            )}
          </div>
        </section>

        {/* Right Column: Live Formal Document Preview (Full width on print) */}
        <section
          className={`lg:col-span-7 print-only-container ${
            mobileTab === "preview" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="no-print mb-2.5 flex items-center justify-between text-xs text-slate-500 px-1">
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              Live Statutory Document Preview
            </span>
            <span>Updates automatically as you type</span>
          </div>
          <LivingWillPreview data={data} />
        </section>
      </main>
    </div>
  );
}

