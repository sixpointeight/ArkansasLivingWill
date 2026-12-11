import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Landmark,
  Plus,
  Printer,
  ShieldCheck,
  Trash2,
  UserCheck,
} from "lucide-react";
import {
  ARKANSAS_COUNTIES,
  AssetCategory,
  AssetItem,
  DirectiveChoice,
  ExecutionMethod,
  LivingWillData,
  NutritionChoice,
  OrganDonationChoice,
} from "../types/livingWill";

interface StepProps {
  data: LivingWillData;
  onChange: (updates: Partial<LivingWillData>) => void;
}

const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20";
const labelCls = "block text-xs font-semibold text-slate-700 mb-1";

export function Step1Declarant({ data, onChange }: StepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-slate-900">1. Declarant Information</h2>
        <p className="text-xs text-slate-600 mt-0.5">
          Enter your legal identity and Arkansas residence. Under{" "}
          <span className="font-semibold">Ark. Code Ann. § 20-17-202(a)(1)</span>, you must be at
          least 18 years old and of sound mind.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className={labelCls}>
            Full Legal Name *
          </label>
          <input
            id="fullName"
            type="text"
            className={inputCls}
            placeholder="e.g., Sarah Elizabeth Miller"
            value={data.fullName}
            onChange={(e) => onChange({ fullName: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="dateOfBirth" className={labelCls}>
            Date of Birth *
          </label>
          <input
            id="dateOfBirth"
            type="date"
            className={inputCls}
            value={data.dateOfBirth}
            onChange={(e) => onChange({ dateOfBirth: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="phone" className={labelCls}>
            Phone Number (Optional)
          </label>
          <input
            id="phone"
            type="tel"
            className={inputCls}
            placeholder="(501) 555-0148"
            value={data.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="streetAddress" className={labelCls}>
            Street Address *
          </label>
          <input
            id="streetAddress"
            type="text"
            className={inputCls}
            placeholder="e.g., 1420 Kavanaugh Blvd"
            value={data.streetAddress}
            onChange={(e) => onChange({ streetAddress: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="city" className={labelCls}>
            City *
          </label>
          <input
            id="city"
            type="text"
            className={inputCls}
            placeholder="e.g., Little Rock"
            value={data.city}
            onChange={(e) =>
              onChange({
                city: e.target.value,
                executionCity: data.executionCity || e.target.value,
              })
            }
          />
        </div>

        <div>
          <label htmlFor="county" className={labelCls}>
            Arkansas County *
          </label>
          <select
            id="county"
            className={inputCls}
            value={data.county}
            onChange={(e) =>
              onChange({
                county: e.target.value,
                executionCounty: e.target.value,
              })
            }
          >
            {ARKANSAS_COUNTIES.map((c) => (
              <option key={c} value={c}>
                {c} County
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="zipCode" className={labelCls}>
            ZIP Code *
          </label>
          <input
            id="zipCode"
            type="text"
            className={inputCls}
            placeholder="72207"
            maxLength={10}
            value={data.zipCode}
            onChange={(e) => onChange({ zipCode: e.target.value })}
          />
        </div>
      </div>

      <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100/80 transition-colors">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
          checked={data.confirmAgeAndSoundMind}
          onChange={(e) => onChange({ confirmAgeAndSoundMind: e.target.checked })}
        />
        <span className="text-xs text-slate-700 leading-relaxed">
          <strong className="text-slate-900">Statutory Eligibility Attestation:</strong> I confirm
          that I am at least 18 years of age, of sound mind, and executing this Living Will
          Declaration voluntarily.
        </span>
      </label>
    </div>
  );
}

function DirectiveRadioGroup({
  name,
  value,
  onSelect,
}: {
  name: string;
  value: DirectiveChoice;
  onSelect: (val: DirectiveChoice) => void;
}) {
  const options: { id: DirectiveChoice; title: string; desc: string }[] = [
    {
      id: "withhold",
      title: "Withhold or withdraw life-sustaining treatment",
      desc: "Stop or withhold treatments that only prolong the dying process (comfort & pain care continue).",
    },
    {
      id: "proxy",
      title: "Let my Health Care Proxy decide",
      desc: "Direct my physician to follow the decisions of the Health Care Proxy I appoint in Step 3.",
    },
    {
      id: "prolong",
      title: "Prolong my life to the greatest extent possible",
      desc: "Use all medically appropriate life-sustaining interventions.",
    },
  ];

  return (
    <div className="space-y-2">
      {options.map((opt) => (
        <label
          key={opt.id}
          className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
            value === opt.id
              ? "border-blue-600 bg-blue-50/70"
              : "border-slate-200 bg-white hover:bg-slate-50"
          }`}
        >
          <input
            type="radio"
            name={name}
            checked={value === opt.id}
            onChange={() => onSelect(opt.id)}
            className="mt-0.5 h-4 w-4 text-blue-600 focus:ring-blue-600"
          />
          <div>
            <div className="text-xs font-bold text-slate-900">{opt.title}</div>
            <div className="text-[11px] text-slate-600 mt-0.5">{opt.desc}</div>
          </div>
        </label>
      ))}
    </div>
  );
}

function NutritionSelect({
  label,
  value,
  onSelect,
}: {
  label: string;
  value: NutritionChoice;
  onSelect: (val: NutritionChoice) => void;
}) {
  return (
    <div className="mt-3 pt-3 border-t border-slate-200/80">
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">{label}</label>
      <select
        className={inputCls}
        value={value}
        onChange={(e) => onSelect(e.target.value as NutritionChoice)}
      >
        <option value="withhold">
          Withhold/withdraw artificial nutrition &amp; hydration (tube feeding / IV fluids)
        </option>
        <option value="provide">
          Provide artificial nutrition &amp; hydration even if other treatments stop
        </option>
        <option value="proxy">Let my Health Care Proxy decide</option>
      </select>
    </div>
  );
}

export function Step2Directives({ data, onChange }: StepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">2. Medical Treatment Directives</h2>
        <p className="text-xs text-slate-600 mt-0.5">
          Arkansas law (§ 20-17-202) covers two distinct medical scenarios: a{" "}
          <strong>Terminal Condition</strong> and a <strong>Permanently Unconscious State</strong>.
        </p>
      </div>

      {/* Scenario A: Terminal Condition */}
      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-slate-900">A. Terminal Condition</h3>
          <p className="text-[11px] text-slate-600">
            Incurable or irreversible condition that will cause death within a relatively short time.
          </p>
        </div>
        <DirectiveRadioGroup
          name="terminalDirective"
          value={data.terminalConditionDirective}
          onSelect={(val) => onChange({ terminalConditionDirective: val })}
        />
        <NutritionSelect
          label="Artificial Nutrition & Hydration (Terminal Condition)"
          value={data.nutritionTerminal}
          onSelect={(val) => onChange({ nutritionTerminal: val })}
        />
      </div>

      {/* Scenario B: Permanently Unconscious */}
      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-slate-900">B. Permanently Unconscious State</h3>
          <p className="text-[11px] text-slate-600">
            Irreversible coma or persistent vegetative state confirmed by two physicians.
          </p>
        </div>
        <DirectiveRadioGroup
          name="unconsciousDirective"
          value={data.permanentlyUnconsciousDirective}
          onSelect={(val) => onChange({ permanentlyUnconsciousDirective: val })}
        />
        <NutritionSelect
          label="Artificial Nutrition & Hydration (Permanently Unconscious)"
          value={data.nutritionUnconscious}
          onSelect={(val) => onChange({ nutritionUnconscious: val })}
        />
      </div>

      {/* Comfort Care */}
      <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-white cursor-pointer hover:bg-slate-50">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
          checked={data.authorizePainRelief}
          onChange={(e) => onChange({ authorizePainRelief: e.target.checked })}
        />
        <span className="text-xs text-slate-700 leading-relaxed">
          <strong className="text-slate-900">Authorize Pain Relief &amp; Comfort Care:</strong>{" "}
          Direct physicians to administer pain-relieving medication and palliative care even if it
          may unintentionally hasten death.
        </span>
      </label>

      {/* Organ Donation */}
      <div className="space-y-2">
        <label htmlFor="organDonation" className={labelCls}>
          Organ &amp; Tissue Donation Preference (Optional)
        </label>
        <select
          id="organDonation"
          className={inputCls}
          value={data.organDonation}
          onChange={(e) => onChange({ organDonation: e.target.value as OrganDonationChoice })}
        >
          <option value="unspecified">Do not include an organ donation section</option>
          <option value="any">Donate any needed organs, tissues, or body parts</option>
          <option value="specific">Donate only specific organs or tissues</option>
          <option value="none">Do NOT donate any organs or tissues</option>
        </select>

        {data.organDonation === "specific" && (
          <input
            type="text"
            className={inputCls}
            placeholder="Specify organs/tissues (e.g., corneas, kidneys)"
            value={data.organDonationDetails}
            onChange={(e) => onChange({ organDonationDetails: e.target.value })}
          />
        )}
      </div>

      {/* Special Instructions */}
      <div>
        <label htmlFor="specialInstructions" className={labelCls}>
          Additional Personal Wishes or Instructions (Optional)
        </label>
        <textarea
          id="specialInstructions"
          rows={3}
          className={inputCls}
          placeholder="e.g., Hospice care preferences, spiritual/religious requests, family notification wishes..."
          value={data.specialInstructions}
          onChange={(e) => onChange({ specialInstructions: e.target.value })}
        />
      </div>
    </div>
  );
}

export function Step3Proxy({ data, onChange }: StepProps) {
  const proxyRequired =
    data.terminalConditionDirective === "proxy" ||
    data.permanentlyUnconsciousDirective === "proxy" ||
    data.nutritionTerminal === "proxy" ||
    data.nutritionUnconscious === "proxy";

  const effectiveAppoint = proxyRequired || data.appointProxy;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-slate-900">3. Health Care Proxy Designation</h2>
        <p className="text-xs text-slate-600 mt-0.5">
          Appoint a trusted adult (18+) to communicate with doctors and make end-of-life decisions
          if you are unable to do so.
        </p>
      </div>

      {proxyRequired ? (
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <span>
            You selected <strong>&ldquo;Let my Health Care Proxy decide&rdquo;</strong> in Step 2, so
            designating a Primary Health Care Proxy is required.
          </span>
        </div>
      ) : (
        <label className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            checked={data.appointProxy}
            onChange={(e) => onChange({ appointProxy: e.target.checked })}
          />
          <span className="text-xs font-semibold text-slate-800">
            Include a Health Care Proxy designation in my Living Will
          </span>
        </label>
      )}

      {effectiveAppoint && (
        <div className="space-y-5">
          {/* Primary Proxy */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <UserCheck className="h-4 w-4 text-blue-600" />
              Primary Health Care Proxy
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Full Name *</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g., David Alan Miller"
                  value={data.primaryProxy.name}
                  onChange={(e) =>
                    onChange({ primaryProxy: { ...data.primaryProxy, name: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Relationship</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g., Spouse, Daughter, Brother"
                  value={data.primaryProxy.relationship}
                  onChange={(e) =>
                    onChange({
                      primaryProxy: { ...data.primaryProxy, relationship: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Phone Number</label>
                <input
                  type="tel"
                  className={inputCls}
                  placeholder="(501) 555-0192"
                  value={data.primaryProxy.phone}
                  onChange={(e) =>
                    onChange({ primaryProxy: { ...data.primaryProxy, phone: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Address</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Street, City, State, ZIP"
                  value={data.primaryProxy.address}
                  onChange={(e) =>
                    onChange({ primaryProxy: { ...data.primaryProxy, address: e.target.value } })
                  }
                />
              </div>
            </div>
          </div>

          {/* Alternate Proxy */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              Alternate Health Care Proxy (Optional Backup)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Full Name</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g., Rachel Ann Carter"
                  value={data.alternateProxy.name}
                  onChange={(e) =>
                    onChange({ alternateProxy: { ...data.alternateProxy, name: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Relationship</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g., Sister, Friend"
                  value={data.alternateProxy.relationship}
                  onChange={(e) =>
                    onChange({
                      alternateProxy: { ...data.alternateProxy, relationship: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Phone Number</label>
                <input
                  type="tel"
                  className={inputCls}
                  placeholder="(479) 555-0163"
                  value={data.alternateProxy.phone}
                  onChange={(e) =>
                    onChange({
                      alternateProxy: { ...data.alternateProxy, phone: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Address</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Street, City, State, ZIP"
                  value={data.alternateProxy.address}
                  onChange={(e) =>
                    onChange({
                      alternateProxy: { ...data.alternateProxy, address: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const ASSET_CATEGORIES: AssetCategory[] = [
  "Bank / Checking / Savings",
  "Real Estate / Property",
  "Retirement / 401(k) / IRA",
  "Investment / Brokerage",
  "Life Insurance",
  "Vehicle / Title",
  "Business Interest",
  "Digital Assets / Other",
];

export function Step4FinancialAssets({ data, onChange }: StepProps) {
  const fa = data.financialAssets;

  const updateFA = (updates: Partial<typeof fa>) => {
    onChange({ financialAssets: { ...fa, ...updates } });
  };

  const addAsset = () => {
    const newItem: AssetItem = {
      id: `asset-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      category: "Bank / Checking / Savings",
      institutionOrDescription: "",
      accountIdentifier: "",
      estimatedValueOrNotes: "",
    };
    updateFA({ assets: [...fa.assets, newItem] });
  };

  const updateAsset = (id: string, updates: Partial<AssetItem>) => {
    updateFA({
      assets: fa.assets.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    });
  };

  const removeAsset = (id: string) => {
    updateFA({ assets: fa.assets.filter((item) => item.id !== id) });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-slate-900">4. Financial &amp; Assets (Optional)</h2>
        <p className="text-xs text-slate-600 mt-0.5">
          Add a companion inventory of key accounts, property, and your financial contact so family
          members know where to find important records.
        </p>
      </div>

      <div className="flex items-start gap-2.5 p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-950">
        <Landmark className="h-4 w-4 text-blue-700 flex-shrink-0 mt-0.5" />
        <span>
          <strong>Arkansas Legal Note:</strong> A Living Will covers medical care only. Legally
          binding financial authority requires a separate{" "}
          <strong>Durable Financial Power of Attorney</strong> (Ark. Code Ann. § 28-68-101) or{" "}
          <strong>Last Will</strong>. Do not enter full SSNs, PINs, or passwords here.
        </span>
      </div>

      <label className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
          checked={fa.includeSection}
          onChange={(e) => updateFA({ includeSection: e.target.checked })}
        />
        <span className="text-xs font-semibold text-slate-800">
          Include Financial &amp; Assets Planning Addendum in my document
        </span>
      </label>

      {fa.includeSection && (
        <div className="space-y-5">
          {/* Financial Contact & POA Status */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              Financial Representative &amp; Legal Documents
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Financial Contact / POA Name</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g., David Alan Miller"
                  value={fa.financialAgentName}
                  onChange={(e) => updateFA({ financialAgentName: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Relationship</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g., Spouse, CPA, Attorney"
                  value={fa.financialAgentRelationship}
                  onChange={(e) => updateFA({ financialAgentRelationship: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Phone Number</label>
                <input
                  type="tel"
                  className={inputCls}
                  placeholder="(501) 555-0192"
                  value={fa.financialAgentPhone}
                  onChange={(e) => updateFA({ financialAgentPhone: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Separate Financial POA / Will Status</label>
                <select
                  className={inputCls}
                  value={fa.hasExistingFinancialPoaOrWill}
                  onChange={(e) =>
                    updateFA({
                      hasExistingFinancialPoaOrWill: e.target.value as "yes" | "no" | "in_progress",
                    })
                  }
                >
                  <option value="yes">Yes — Executed &amp; on file</option>
                  <option value="in_progress">In progress</option>
                  <option value="no">No — Not yet executed</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Where Original Deeds, Will, or POA Are Stored</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g., Fireproof home safe, safe deposit box at Arvest Bank, attorney office"
                  value={fa.documentStorageLocation}
                  onChange={(e) => updateFA({ documentStorageLocation: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Assets & Accounts List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Accounts &amp; Assets Inventory</h3>
                <p className="text-[11px] text-slate-600">
                  List bank accounts, real estate, retirement funds, life insurance, or vehicles.
                </p>
              </div>
              <button
                type="button"
                onClick={addAsset}
                className="inline-flex items-center gap-1 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-3 py-1.5 transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Asset
              </button>
            </div>

            {fa.assets.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center text-xs text-slate-500">
                No assets added yet. Click <strong>&ldquo;Add Asset&rdquo;</strong> to record a bank
                account, property, retirement account, or policy.
              </div>
            ) : (
              <div className="space-y-3">
                {fa.assets.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                        Asset #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeAsset(item.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className={labelCls}>Category</label>
                        <select
                          className={inputCls}
                          value={item.category}
                          onChange={(e) =>
                            updateAsset(item.id, { category: e.target.value as AssetCategory })
                          }
                        >
                          {ASSET_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>Account Ref / Last 4 Digits (Optional)</label>
                        <input
                          type="text"
                          className={inputCls}
                          placeholder="e.g., Ending in 4821"
                          value={item.accountIdentifier}
                          onChange={(e) =>
                            updateAsset(item.id, { accountIdentifier: e.target.value })
                          }
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>Institution or Asset Description *</label>
                        <input
                          type="text"
                          className={inputCls}
                          placeholder="e.g., Arvest Bank Joint Checking, or Primary Residence"
                          value={item.institutionOrDescription}
                          onChange={(e) =>
                            updateAsset(item.id, { institutionOrDescription: e.target.value })
                          }
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>Beneficiary / Value / Location Notes</label>
                        <input
                          type="text"
                          className={inputCls}
                          placeholder="e.g., Primary beneficiary: Spouse; deed in home safe"
                          value={item.estimatedValueOrNotes}
                          onChange={(e) =>
                            updateAsset(item.id, { estimatedValueOrNotes: e.target.value })
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Financial Notes */}
          <div>
            <label htmlFor="financialNotes" className={labelCls}>
              Additional Financial &amp; Asset Management Notes (Optional)
            </label>
            <textarea
              id="financialNotes"
              rows={3}
              className={inputCls}
              placeholder="e.g., CPA/attorney contact, recurring bills on autopay, business succession notes..."
              value={fa.financialNotes}
              onChange={(e) => updateFA({ financialNotes: e.target.value })}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function Step4Execution({ data, onChange }: StepProps) {
  const methods: { id: ExecutionMethod; title: string; desc: string }[] = [
    {
      id: "both",
      title: "Both Two (2) Witnesses & Notary Public (Recommended)",
      desc: "Maximizes acceptance across Arkansas hospitals and out-of-state medical facilities.",
    },
    {
      id: "witnesses",
      title: "Two (2) Qualified Witnesses Only",
      desc: "Valid under Ark. Code Ann. § 20-17-202(a)(3) without notarization.",
    },
    {
      id: "notary",
      title: "Notary Public Acknowledgment Only",
      desc: "Valid under Ark. Code Ann. § 20-17-202(a)(3) (2017 statutory update) without witnesses.",
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-slate-900">5. Signing &amp; Execution Method</h2>
        <p className="text-xs text-slate-600 mt-0.5">
          Under <strong>Ark. Code Ann. § 20-17-202(a)(3)</strong>, your Arkansas Living Will must be
          signed by you and either witnessed by two adults or notarized.
        </p>
      </div>

      <div className="space-y-2.5">
        {methods.map((m) => (
          <label
            key={m.id}
            className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
              data.executionMethod === m.id
                ? "border-blue-600 bg-blue-50/70"
                : "border-slate-200 bg-white hover:bg-slate-50"
            }`}
          >
            <input
              type="radio"
              name="executionMethod"
              checked={data.executionMethod === m.id}
              onChange={() => onChange({ executionMethod: m.id })}
              className="mt-0.5 h-4 w-4 text-blue-600 focus:ring-blue-600"
            />
            <div>
              <div className="text-xs font-bold text-slate-900">{m.title}</div>
              <div className="text-[11px] text-slate-600 mt-0.5">{m.desc}</div>
            </div>
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>City Where Signed</label>
          <input
            type="text"
            className={inputCls}
            placeholder="e.g., Little Rock"
            value={data.executionCity}
            onChange={(e) => onChange({ executionCity: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>County Where Signed</label>
          <select
            className={inputCls}
            value={data.executionCounty}
            onChange={(e) => onChange({ executionCounty: e.target.value })}
          >
            {ARKANSAS_COUNTIES.map((c) => (
              <option key={c} value={c}>
                {c} County
              </option>
            ))}
          </select>
        </div>
      </div>

      {(data.executionMethod === "witnesses" || data.executionMethod === "both") && (
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
          <p className="text-xs font-bold text-slate-900">
            Optional: Pre-fill Witness Names (or leave blank to handwrite)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Witness 1 Printed Name</label>
              <input
                type="text"
                className={inputCls}
                placeholder="Leave blank to handwrite"
                value={data.witness1Name}
                onChange={(e) => onChange({ witness1Name: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Witness 2 Printed Name</label>
              <input
                type="text"
                className={inputCls}
                placeholder="Leave blank to handwrite"
                value={data.witness2Name}
                onChange={(e) => onChange({ witness2Name: e.target.value })}
              />
            </div>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            <strong>Witness Eligibility Tip:</strong> Witnesses should be competent adults (18+) who
            are <strong>not</strong> your appointed Health Care Proxy, your attending physician, or
            an employee of your healthcare facility.
          </p>
        </div>
      )}
    </div>
  );
}

interface Step5Props {
  data: LivingWillData;
  onPrint: () => void;
  onDownloadTxt: () => void;
  onCopyText: () => void;
  copied: boolean;
}

export function Step5Review({
  data,
  onPrint,
  onDownloadTxt,
  onCopyText,
  copied,
}: Step5Props) {
  const missingFields: string[] = [];
  if (!data.fullName.trim()) missingFields.push("Declarant Full Legal Name");
  if (!data.dateOfBirth) missingFields.push("Date of Birth");
  if (!data.streetAddress.trim() || !data.city.trim()) missingFields.push("Residential Address");
  if (!data.confirmAgeAndSoundMind) missingFields.push("Age 18+ & Sound Mind confirmation");
  if (
    (data.terminalConditionDirective === "proxy" ||
      data.permanentlyUnconsciousDirective === "proxy" ||
      data.appointProxy) &&
    !data.primaryProxy.name.trim()
  ) {
    missingFields.push("Primary Health Care Proxy Name");
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-slate-900">6. Review, Print &amp; Execute</h2>
        <p className="text-xs text-slate-600 mt-0.5">
          Your Arkansas Living Will Declaration is ready. Print or save as PDF, then sign in front of
          your witnesses and/or a Notary Public.
        </p>
      </div>

      {missingFields.length > 0 ? (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
          <div className="font-bold flex items-center gap-1.5">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            Recommended Fields Still Blank:
          </div>
          <ul className="list-disc pl-5 space-y-0.5">
            {missingFields.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
          <span>All required fields are completed. Ready to print and sign!</span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={onPrint}
          className="sm:col-span-3 flex items-center justify-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm py-3 px-4 shadow-sm transition-colors"
        >
          <Printer className="h-4 w-4" />
          Print / Save as PDF
        </button>

        <button
          type="button"
          onClick={onDownloadTxt}
          className="sm:col-span-2 flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs py-2.5 px-3 transition-colors"
        >
          <Download className="h-4 w-4 text-slate-600" />
          Download Plain Text (.txt)
        </button>

        <button
          type="button"
          onClick={onCopyText}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs py-2.5 px-3 transition-colors"
        >
          <Copy className="h-4 w-4 text-slate-600" />
          {copied ? "Copied!" : "Copy Text"}
        </button>
      </div>

      {/* Arkansas Execution Checklist */}
      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-blue-700" />
          Arkansas Next Steps Checklist
        </h3>
        <ol className="list-decimal pl-4 space-y-1.5 text-xs text-slate-700 leading-relaxed">
          <li>
            <strong>Print &amp; Sign:</strong> Print the document and sign/date it in the presence of{" "}
            {data.executionMethod === "notary"
              ? "a Notary Public"
              : data.executionMethod === "witnesses"
              ? "two (2) qualified adult witnesses"
              : "two (2) qualified adult witnesses and/or a Notary Public"}
            .
          </li>
          <li>
            <strong>Give a Copy to Your Physician:</strong> Under{" "}
            <span className="font-semibold">Ark. Code Ann. § 20-17-202</span>, your doctor is
            required to place a copy of your Living Will in your official medical record.
          </li>
          <li>
            <strong>Distribute Copies:</strong> Give signed copies to your Health Care Proxy,
            alternate proxy, and close family members, and keep the original in an accessible place
            (not a locked safe deposit box).
          </li>
        </ol>
      </div>

      <div className="flex items-start gap-2 text-[11px] text-slate-500">
        <FileText className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
        <span>
          <strong>Legal Notice:</strong> This tool generates a self-help statutory declaration based
          on Ark. Code Ann. § 20-17-201 et seq. It does not constitute legal advice. Consult an
          Arkansas estate-planning attorney for complex family or medical situations.
        </span>
      </div>
    </div>
  );
}

