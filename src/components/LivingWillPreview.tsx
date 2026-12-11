import { LivingWillData } from "../types/livingWill";

interface LivingWillPreviewProps {
  data: LivingWillData;
}

export function LivingWillPreview({ data }: LivingWillPreviewProps) {
  const displayName = data.fullName.trim() || "____________________________________";
  const displayDob = data.dateOfBirth
    ? new Date(data.dateOfBirth + "T00:00:00").toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "____________________";

  const fullAddress =
    [data.streetAddress.trim(), data.city.trim(), "AR", data.zipCode.trim()]
      .filter(Boolean)
      .join(", ") || "____________________________________________________";

  const countyName = data.executionCounty || data.county || "________________";
  const cityName = data.executionCity.trim() || data.city.trim() || "________________";
  const proxyName = data.primaryProxy.name.trim() || "[Designated Health Care Proxy]";

  const showProxySection =
    data.appointProxy ||
    data.terminalConditionDirective === "proxy" ||
    data.permanentlyUnconsciousDirective === "proxy";

  let sectionNum = 1;

  return (
    <article
      className="print-only-container bg-white text-slate-900 font-serif border border-slate-200 shadow-sm rounded-lg p-6 sm:p-10 text-[13.5px] leading-relaxed"
      aria-label="Arkansas Living Will Declaration Preview"
    >
      {/* Document Header */}
      <header className="text-center border-b-2 border-slate-900 pb-4 mb-6">
        <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-slate-600 mb-1">
          State of Arkansas
        </p>
        <h1 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-slate-950">
          Declaration of Living Will
        </h1>
        <p className="text-xs italic text-slate-700 mt-1">
          Pursuant to the Arkansas Rights of the Terminally Ill or Permanently Unconscious Act
          <br />
          (Ark. Code Ann. § 20-17-201 et seq.)
        </p>
      </header>

      {/* Declarant Identity Block */}
      <section className="mb-6 bg-slate-50 print:bg-transparent border border-slate-200 print:border-slate-400 rounded p-4 text-[13px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
          <div>
            <span className="font-bold uppercase text-[11px] font-sans tracking-wider text-slate-600 block">
              Declarant Name
            </span>
            <span className="font-semibold text-slate-950">{displayName}</span>
          </div>
          <div>
            <span className="font-bold uppercase text-[11px] font-sans tracking-wider text-slate-600 block">
              Date of Birth
            </span>
            <span>{displayDob}</span>
          </div>
          <div className="sm:col-span-2">
            <span className="font-bold uppercase text-[11px] font-sans tracking-wider text-slate-600 block">
              Residential Address
            </span>
            <span>
              {fullAddress} ({data.county || "______"} County, Arkansas)
            </span>
          </div>
          {data.phone.trim() && (
            <div>
              <span className="font-bold uppercase text-[11px] font-sans tracking-wider text-slate-600 block">
                Telephone
              </span>
              <span>{data.phone.trim()}</span>
            </div>
          )}
        </div>
      </section>

      {/* Opening Declaration */}
      <p className="mb-5 text-justify">
        I, <strong>{displayName}</strong>, being at least eighteen (18) years of age and of sound
        mind, willfully and voluntarily make known my desire that my dying shall not be artificially
        prolonged under the circumstances set forth below, and I hereby declare as follows:
      </p>

      {/* Section 1: Terminal Condition */}
      <section className="mb-5 print-avoid-break">
        <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2.5">
          {sectionNum++}. Directive for a Terminal Condition (Ark. Code Ann. § 20-17-202)
        </h2>
        <p className="mb-2.5 text-justify">
          If I should have an incurable or irreversible condition that will cause my death within a
          relatively short time, and I am no longer able to make decisions regarding my medical
          treatment, I direct my attending physician, pursuant to the Arkansas Rights of the
          Terminally Ill or Permanently Unconscious Act, to:
        </p>
        <div className="pl-3 border-l-2 border-slate-800 space-y-2 my-2.5">
          <p className="font-medium text-slate-950">
            {data.terminalConditionDirective === "withhold" && (
              <>
                ☑ <strong>Withhold or withdraw</strong> life-sustaining treatment that only prolongs
                the process of dying and is not necessary to my comfort or to alleviate pain.
              </>
            )}
            {data.terminalConditionDirective === "proxy" && (
              <>
                ☑ <strong>Follow the instructions of {proxyName}</strong>, whom I appoint as my
                Health Care Proxy, to decide whether life-sustaining treatment should be withheld or
                withdrawn.
              </>
            )}
            {data.terminalConditionDirective === "prolong" && (
              <>
                ☑ <strong>Prolong my life</strong> to the greatest extent possible using all
                medically appropriate life-sustaining treatments.
              </>
            )}
          </p>
          <p className="text-[12.5px] text-slate-800">
            <strong>Artificially Administered Nutrition &amp; Hydration:</strong>{" "}
            {data.nutritionTerminal === "withhold" &&
              "Withhold or withdraw tube feeding and intravenous (IV) fluids unless necessary for comfort or pain relief."}
            {data.nutritionTerminal === "provide" &&
              "Provide artificially administered nutrition and hydration even if other life-sustaining treatments are withheld or withdrawn."}
            {data.nutritionTerminal === "proxy" &&
              `Follow the instructions of my Health Care Proxy (${proxyName}) regarding artificial nutrition and hydration.`}
          </p>
        </div>
      </section>

      {/* Section 2: Permanently Unconscious */}
      <section className="mb-5 print-avoid-break">
        <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2.5">
          {sectionNum++}. Directive for a Permanently Unconscious State (Ark. Code Ann. § 20-17-202)
        </h2>
        <p className="mb-2.5 text-justify">
          If I should become permanently unconscious (such as an irreversible coma or persistent
          vegetative state), and two (2) physicians have determined that there is no reasonable
          expectation of my regaining consciousness, I direct my attending physician, pursuant to the
          Arkansas Rights of the Terminally Ill or Permanently Unconscious Act, to:
        </p>
        <div className="pl-3 border-l-2 border-slate-800 space-y-2 my-2.5">
          <p className="font-medium text-slate-950">
            {data.permanentlyUnconsciousDirective === "withhold" && (
              <>
                ☑ <strong>Withhold or withdraw</strong> life-sustaining treatment that only prolongs
                the process of dying and is not necessary to my comfort or to alleviate pain.
              </>
            )}
            {data.permanentlyUnconsciousDirective === "proxy" && (
              <>
                ☑ <strong>Follow the instructions of {proxyName}</strong>, whom I appoint as my
                Health Care Proxy, to decide whether life-sustaining treatment should be withheld or
                withdrawn.
              </>
            )}
            {data.permanentlyUnconsciousDirective === "prolong" && (
              <>
                ☑ <strong>Prolong my life</strong> to the greatest extent possible using all
                medically appropriate life-sustaining treatments.
              </>
            )}
          </p>
          <p className="text-[12.5px] text-slate-800">
            <strong>Artificially Administered Nutrition &amp; Hydration:</strong>{" "}
            {data.nutritionUnconscious === "withhold" &&
              "Withhold or withdraw tube feeding and intravenous (IV) fluids unless necessary for comfort or pain relief."}
            {data.nutritionUnconscious === "provide" &&
              "Provide artificially administered nutrition and hydration even if other life-sustaining treatments are withheld or withdrawn."}
            {data.nutritionUnconscious === "proxy" &&
              `Follow the instructions of my Health Care Proxy (${proxyName}) regarding artificial nutrition and hydration.`}
          </p>
        </div>
      </section>

      {/* Section 3: Pain Relief & Comfort Care */}
      <section className="mb-5 print-avoid-break">
        <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
          {sectionNum++}. Comfort Care &amp; Pain Alleviation
        </h2>
        <p className="text-justify">
          {data.authorizePainRelief ? (
            <>
              ☑ I direct that I be administered medication and palliative care necessary to
              alleviate pain and maintain my dignity and comfort, even if such treatment may
              unintentionally hasten the moment of my death.
            </>
          ) : (
            <>☐ Pain medication that could unintentionally hasten death is not specifically authorized.</>
          )}
        </p>
      </section>

      {/* Section 4: Health Care Proxy */}
      {showProxySection && (
        <section className="mb-5 print-avoid-break">
          <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2.5">
            {sectionNum++}. Appointment of Health Care Proxy
          </h2>
          <p className="mb-2.5 text-justify">
            If I am unable to communicate my medical treatment wishes, I designate the following
            individual as my Health Care Proxy to make decisions regarding the withholding or
            withdrawal of life-sustaining treatment on my behalf:
          </p>
          <div className="border border-slate-300 rounded p-3 text-[12.5px] space-y-1.5 mb-2.5">
            <p>
              <strong>Primary Health Care Proxy:</strong>{" "}
              {data.primaryProxy.name.trim() || "____________________________________"}
              {data.primaryProxy.relationship.trim() && ` (${data.primaryProxy.relationship.trim()})`}
            </p>
            <p>
              <strong>Telephone:</strong>{" "}
              {data.primaryProxy.phone.trim() || "____________________"} &nbsp;|&nbsp;{" "}
              <strong>Address:</strong>{" "}
              {data.primaryProxy.address.trim() || "____________________________________"}
            </p>
          </div>
          {data.alternateProxy.name.trim() && (
            <div className="border border-slate-300 rounded p-3 text-[12.5px] space-y-1.5">
              <p>
                <strong>Alternate Health Care Proxy</strong> (if Primary is unavailable):{" "}
                {data.alternateProxy.name.trim()}
                {data.alternateProxy.relationship.trim() &&
                  ` (${data.alternateProxy.relationship.trim()})`}
              </p>
              <p>
                <strong>Telephone:</strong>{" "}
                {data.alternateProxy.phone.trim() || "____________________"} &nbsp;|&nbsp;{" "}
                <strong>Address:</strong>{" "}
                {data.alternateProxy.address.trim() || "____________________________________"}
              </p>
            </div>
          )}
        </section>
      )}

      {/* Optional Organ Donation */}
      {data.organDonation !== "unspecified" && (
        <section className="mb-5 print-avoid-break">
          <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
            {sectionNum++}. Anatomical Gift / Organ &amp; Tissue Donation
          </h2>
          <p className="text-justify">
            {data.organDonation === "any" &&
              "☑ Upon my death, I wish to donate any needed organs, tissues, or body parts for transplantation, therapy, medical research, or education."}
            {data.organDonation === "specific" &&
              `☑ Upon my death, I wish to donate only the following organs or tissues: ${
                data.organDonationDetails.trim() || "[Specify organs/tissues]"
              }.`}
            {data.organDonation === "none" &&
              "☑ I do NOT wish to make an anatomical gift or organ/tissue donation upon my death."}
          </p>
        </section>
      )}

      {/* Optional Special Instructions */}
      {data.specialInstructions.trim() && (
        <section className="mb-5 print-avoid-break">
          <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
            {sectionNum++}. Additional Instructions &amp; Personal Wishes
          </h2>
          <p className="whitespace-pre-wrap text-justify">{data.specialInstructions.trim()}</p>
        </section>
      )}

      {/* Statutory Notices */}
      <section className="mb-6 bg-slate-50 print:bg-transparent border border-slate-200 print:border-slate-400 rounded p-3.5 text-[12px] space-y-1.5 print-avoid-break">
        <p className="font-sans font-bold uppercase text-[11px] tracking-wider text-slate-700">
          Mandatory Arkansas Statutory Provisions
        </p>
        <p>
          <strong>Pregnancy (Ark. Code Ann. § 20-17-206(c)):</strong> The declaration of a qualified
          patient known to the attending physician to be pregnant must not be given effect as long as
          it is probable that the fetus could develop to the point of live birth with continued
          application of life-sustaining treatment.
        </p>
        <p>
          <strong>Revocation (Ark. Code Ann. § 20-17-204):</strong> A declaration may be revoked at
          any time and in any manner by the declarant, without regard to the declarant&apos;s mental
          or physical condition.
        </p>
        <p>
          <strong>Medical Record (Ark. Code Ann. § 20-17-202):</strong> A physician or other
          healthcare provider furnished a copy of this declaration shall make it a part of the
          declarant&apos;s medical record.
        </p>
      </section>

      {/* Declarant Signature Block */}
      <section className="mb-7 pt-2 print-avoid-break">
        <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3">
          Execution &amp; Signature of Declarant
        </h2>
        <p className="mb-6 text-[13px]">
          In the absence of my ability to give directions regarding the use of life-sustaining
          treatment, it is my intention that this Declaration shall be honored by my family and
          physicians as the final expression of my legal right to refuse medical or surgical
          treatment, and I accept the consequences of such refusal.
        </p>
        <p className="mb-6 text-[12.5px]">
          Executed this _____ day of ____________________, 20____, in{" "}
          <strong>{cityName}</strong>, <strong>{countyName} County</strong>, State of Arkansas.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
          <div className="sm:col-span-2">
            <div className="border-b border-slate-900 h-7" />
            <p className="text-[11px] font-sans text-slate-700 mt-1">
              Signature of Declarant ({displayName})
            </p>
          </div>
          <div>
            <div className="border-b border-slate-900 h-7" />
            <p className="text-[11px] font-sans text-slate-700 mt-1">Date Signed</p>
          </div>
        </div>
      </section>

      {/* Two Witnesses Block */}
      {(data.executionMethod === "witnesses" || data.executionMethod === "both") && (
        <section className="mb-7 print-avoid-break">
          <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2.5">
            Attestation of Two Witnesses (Ark. Code Ann. § 20-17-202(a)(3))
          </h2>
          <p className="text-[12px] mb-4 text-justify">
            I declare that the Declarant signed or acknowledged this Declaration in my presence, that
            the Declarant appears to be of sound mind and under no duress, fraud, or undue
            influence, and that I am at least eighteen (18) years of age.
          </p>

          <div className="space-y-5">
            {[
              { num: 1, name: data.witness1Name },
              { num: 2, name: data.witness2Name },
            ].map((w) => (
              <div key={w.num} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div className="sm:col-span-2">
                  <div className="border-b border-slate-900 h-6" />
                  <p className="text-[11px] font-sans text-slate-700 mt-1">
                    Witness {w.num} Signature
                  </p>
                </div>
                <div>
                  <div className="border-b border-slate-900 h-6" />
                  <p className="text-[11px] font-sans text-slate-700 mt-1">Date</p>
                </div>
                <div className="sm:col-span-2">
                  <div className="border-b border-slate-400 min-h-[1.25rem] text-xs font-medium">
                    {w.name.trim()}
                  </div>
                  <p className="text-[11px] font-sans text-slate-700 mt-1">
                    Witness {w.num} Printed Name
                  </p>
                </div>
                <div>
                  <div className="border-b border-slate-400 h-5" />
                  <p className="text-[11px] font-sans text-slate-700 mt-1">City / State</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Notary Public Block */}
      {(data.executionMethod === "notary" || data.executionMethod === "both") && (
        <section className="print-avoid-break border border-slate-300 rounded p-4 bg-slate-50/50 print:bg-transparent">
          <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900 mb-2">
            Notary Public Acknowledgment (Ark. Code Ann. § 20-17-202(a)(3))
          </h2>
          <p className="text-[12px] font-bold uppercase">
            State of Arkansas
            <br />
            County of {countyName}
          </p>
          <p className="text-[12px] my-3 text-justify">
            On this _____ day of ____________________, 20____, before me, the undersigned Notary
            Public, personally appeared <strong>{displayName}</strong>, known to me (or
            satisfactorily proven) to be the person whose name is subscribed to the foregoing
            Declaration of Living Will, and acknowledged that they executed the same for the
            purposes therein contained.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-end pt-3">
            <div className="sm:col-span-2 space-y-4">
              <div>
                <div className="border-b border-slate-900 h-6" />
                <p className="text-[11px] font-sans text-slate-700 mt-1">Notary Public Signature</p>
              </div>
              <div>
                <div className="border-b border-slate-400 h-5" />
                <p className="text-[11px] font-sans text-slate-700 mt-1">
                  My Commission Expires
                </p>
              </div>
            </div>
            <div className="border border-dashed border-slate-400 rounded h-20 flex items-center justify-center text-[10px] font-sans uppercase tracking-wider text-slate-500">
              [Notarial Seal]
            </div>
          </div>
        </section>
      )}

      {/* Optional Financial & Assets Addendum */}
      {data.financialAssets.includeSection &&
        (data.financialAssets.financialAgentName.trim() ||
          data.financialAssets.documentStorageLocation.trim() ||
          data.financialAssets.assets.length > 0 ||
          data.financialAssets.financialNotes.trim()) && (
          <section className="mt-8 pt-6 border-t-2 border-slate-900 print-avoid-break">
            <header className="mb-4">
              <p className="text-[10px] font-sans font-semibold uppercase tracking-[0.18em] text-slate-500">
                Companion Planning Addendum
              </p>
              <h2 className="font-sans font-bold text-sm uppercase tracking-wider text-slate-950">
                Financial &amp; Assets Planning Summary
              </h2>
              <p className="text-[11.5px] italic text-slate-600 mt-1">
                Informational reference for family and fiduciaries. Under Arkansas law, a medical
                Living Will (Ark. Code Ann. § 20-17-201 et seq.) does not grant legal authority over
                finances; separate Durable Financial Power of Attorney (Ark. Code Ann. § 28-68-101)
                or Last Will documents govern financial and estate matters.
              </p>
            </header>

            <div className="border border-slate-300 rounded p-3.5 text-[12.5px] space-y-1.5 mb-4">
              {data.financialAssets.financialAgentName.trim() && (
                <p>
                  <strong>Designated Financial Contact / Agent:</strong>{" "}
                  {data.financialAssets.financialAgentName.trim()}
                  {data.financialAssets.financialAgentRelationship.trim() &&
                    ` (${data.financialAssets.financialAgentRelationship.trim()})`}
                  {data.financialAssets.financialAgentPhone.trim() &&
                    ` — ${data.financialAssets.financialAgentPhone.trim()}`}
                </p>
              )}
              <p>
                <strong>Separate Financial POA / Will Status:</strong>{" "}
                {data.financialAssets.hasExistingFinancialPoaOrWill === "yes"
                  ? "Executed and on file"
                  : data.financialAssets.hasExistingFinancialPoaOrWill === "in_progress"
                  ? "In progress"
                  : "Not yet executed"}
              </p>
              {data.financialAssets.documentStorageLocation.trim() && (
                <p>
                  <strong>Original Document Storage Location:</strong>{" "}
                  {data.financialAssets.documentStorageLocation.trim()}
                </p>
              )}
            </div>

            {data.financialAssets.assets.length > 0 && (
              <div className="mb-4">
                <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-800 mb-2">
                  Inventory of Financial Accounts &amp; Assets
                </h3>
                <div className="border border-slate-300 rounded overflow-hidden">
                  <table className="w-full text-left border-collapse text-[12px]">
                    <thead>
                      <tr className="bg-slate-100 print:bg-slate-100 border-b border-slate-300 font-sans text-[10.5px] uppercase tracking-wider text-slate-700">
                        <th className="py-2 px-2.5">Category</th>
                        <th className="py-2 px-2.5">Institution / Asset Description</th>
                        <th className="py-2 px-2.5">Ref / Last 4</th>
                        <th className="py-2 px-2.5">Notes / Beneficiary</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {data.financialAssets.assets.map((item) => (
                        <tr key={item.id} className="align-top">
                          <td className="py-2 px-2.5 font-medium text-slate-800 whitespace-nowrap">
                            {item.category}
                          </td>
                          <td className="py-2 px-2.5 text-slate-900">
                            {item.institutionOrDescription || "—"}
                          </td>
                          <td className="py-2 px-2.5 text-slate-700 whitespace-nowrap">
                            {item.accountIdentifier || "—"}
                          </td>
                          <td className="py-2 px-2.5 text-slate-700">
                            {item.estimatedValueOrNotes || "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {data.financialAssets.financialNotes.trim() && (
              <div className="text-[12.5px]">
                <strong className="font-sans text-xs uppercase tracking-wider text-slate-800 block mb-1">
                  Financial &amp; Asset Management Notes
                </strong>
                <p className="whitespace-pre-wrap text-justify text-slate-800">
                  {data.financialAssets.financialNotes.trim()}
                </p>
              </div>
            )}
          </section>
        )}
    </article>
  );
}

