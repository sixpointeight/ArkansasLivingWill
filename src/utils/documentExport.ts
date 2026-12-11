import { LivingWillData } from "../types/livingWill";

function formatDirective(
  choice: LivingWillData["terminalConditionDirective"],
  proxyName: string
): string {
  if (choice === "withhold") {
    return "I direct my attending physician to withhold or withdraw life-sustaining treatment that only prolongs the process of dying and is not necessary to my comfort or to alleviate pain.";
  }
  if (choice === "proxy") {
    const label = proxyName.trim() || "[Designated Health Care Proxy]";
    return `I direct my attending physician to follow the instructions of ${label}, whom I appoint as my Health Care Proxy, to decide whether life-sustaining treatment should be withheld or withdrawn.`;
  }
  return "I direct that my life be prolonged to the greatest extent possible using all medically appropriate life-sustaining treatments.";
}

function formatNutrition(choice: LivingWillData["nutritionTerminal"], proxyName: string): string {
  if (choice === "withhold") {
    return "Withhold or withdraw artificially administered nutrition and hydration (tube feeding and IV fluids) unless necessary for my comfort or to alleviate pain.";
  }
  if (choice === "proxy") {
    const label = proxyName.trim() || "[Designated Health Care Proxy]";
    return `Follow the instructions of my Health Care Proxy (${label}) regarding artificially administered nutrition and hydration.`;
  }
  return "Provide artificially administered nutrition and hydration (tube feeding and IV fluids) even if other life-sustaining treatments are withheld or withdrawn.";
}

export function generatePlainTextDeclaration(data: LivingWillData): string {
  const name = data.fullName.trim() || "________________________________________";
  const dob = data.dateOfBirth.trim() || "____________________";
  const address =
    [data.streetAddress, data.city, "AR", data.zipCode]
      .filter((s) => s.trim().length > 0)
      .join(", ") || "____________________________________________________";
  const county = data.executionCounty || data.county || "________________";
  const proxyName = data.primaryProxy.name.trim();

  const lines: string[] = [
    "================================================================================",
    "                            STATE OF ARKANSAS",
    "           DECLARATION OF LIVING WILL (ADVANCE HEALTH CARE DIRECTIVE)",
    "   Pursuant to the Arkansas Rights of the Terminally Ill or Permanently",
    "            Unconscious Act (Ark. Code Ann. § 20-17-201 et seq.)",
    "================================================================================",
    "",
    `DECLARANT: ${name}`,
    `DATE OF BIRTH: ${dob}`,
    `RESIDENCE: ${address} (${data.county || "______"} County, Arkansas)`,
    data.phone.trim() ? `TELEPHONE: ${data.phone.trim()}` : "",
    "",
    "I, the undersigned Declarant, being at least eighteen (18) years of age and of",
    "sound mind, willfully and voluntarily make known my desire that my dying shall",
    "not be artificially prolonged under the circumstances set forth below, and I",
    "hereby declare as follows:",
    "",
    "--------------------------------------------------------------------------------",
    "1. TERMINAL CONDITION (Ark. Code Ann. § 20-17-202)",
    "--------------------------------------------------------------------------------",
    "If I should have an incurable or irreversible condition that will cause my death",
    "within a relatively short time, and I am no longer able to make decisions",
    "regarding my medical treatment, I direct my attending physician, pursuant to the",
    "Arkansas Rights of the Terminally Ill or Permanently Unconscious Act, as follows:",
    "",
    `  [X] ${formatDirective(data.terminalConditionDirective, proxyName)}`,
    "",
    "  Artificial Nutrition & Hydration (Terminal Condition):",
    `  [X] ${formatNutrition(data.nutritionTerminal, proxyName)}`,
    "",
    "--------------------------------------------------------------------------------",
    "2. PERMANENTLY UNCONSCIOUS STATE (Ark. Code Ann. § 20-17-202)",
    "--------------------------------------------------------------------------------",
    "If I should become permanently unconscious (such as an irreversible coma or",
    "persistent vegetative state), and two physicians have determined that there is",
    "no reasonable expectation of my regaining consciousness, I direct my attending",
    "physician, pursuant to the Arkansas Rights of the Terminally Ill or Permanently",
    "Unconscious Act, as follows:",
    "",
    `  [X] ${formatDirective(data.permanentlyUnconsciousDirective, proxyName)}`,
    "",
    "  Artificial Nutrition & Hydration (Permanently Unconscious):",
    `  [X] ${formatNutrition(data.nutritionUnconscious, proxyName)}`,
    "",
    "--------------------------------------------------------------------------------",
    "3. COMFORT CARE & PAIN RELIEF",
    "--------------------------------------------------------------------------------",
    data.authorizePainRelief
      ? "  [X] I direct that I be given medication and palliative care necessary to\n      alleviate pain and maintain my comfort, even if such treatment may\n      unintentionally hasten the moment of my death."
      : "  [ ] Comfort care / pain relief directive not selected.",
    "",
  ];

  if (data.appointProxy || data.terminalConditionDirective === "proxy" || data.permanentlyUnconsciousDirective === "proxy") {
    lines.push(
      "--------------------------------------------------------------------------------",
      "4. DESIGNATION OF HEALTH CARE PROXY",
      "--------------------------------------------------------------------------------",
      `  Primary Health Care Proxy: ${data.primaryProxy.name || "______________________________"}`,
      `  Relationship:              ${data.primaryProxy.relationship || "____________________"}`,
      `  Telephone:                 ${data.primaryProxy.phone || "____________________"}`,
      `  Address:                   ${data.primaryProxy.address || "________________________________________"}`,
      ""
    );
    if (data.alternateProxy.name.trim()) {
      lines.push(
        `  Alternate Health Care Proxy: ${data.alternateProxy.name}`,
        `  Relationship:                ${data.alternateProxy.relationship || "____________________"}`,
        `  Telephone:                   ${data.alternateProxy.phone || "____________________"}`,
        `  Address:                     ${data.alternateProxy.address || "________________________________________"}`,
        ""
      );
    }
  }

  if (data.organDonation !== "unspecified") {
    lines.push(
      "--------------------------------------------------------------------------------",
      "5. ANATOMICAL GIFT / ORGAN & TISSUE DONATION",
      "--------------------------------------------------------------------------------"
    );
    if (data.organDonation === "any") {
      lines.push("  [X] I wish to donate any needed organs, tissues, or body parts for transplant, therapy, or medical research.");
    } else if (data.organDonation === "specific") {
      lines.push(`  [X] I wish to donate only the following organs/tissues: ${data.organDonationDetails || "[Specify]"}`);
    } else {
      lines.push("  [X] I do NOT wish to make an anatomical gift or organ/tissue donation upon my death.");
    }
    lines.push("");
  }

  if (data.specialInstructions.trim()) {
    lines.push(
      "--------------------------------------------------------------------------------",
      "6. ADDITIONAL INSTRUCTIONS & PERSONAL WISHES",
      "--------------------------------------------------------------------------------",
      data.specialInstructions.trim(),
      ""
    );
  }

  lines.push(
    "--------------------------------------------------------------------------------",
    "STATUTORY PROVISIONS (ARKANSAS LAW)",
    "--------------------------------------------------------------------------------",
    "• Pregnancy Provision (Ark. Code Ann. § 20-17-206(c)): Under Arkansas law, the",
    "  declaration of a qualified patient known to the attending physician to be",
    "  pregnant must not be given effect as long as it is probable that the fetus",
    "  could develop to the point of live birth with continued application of",
    "  life-sustaining treatment.",
    "• Revocation (Ark. Code Ann. § 20-17-204): This declaration may be revoked at",
    "  any time and in any manner by the Declarant without regard to the",
    "  Declarant's mental or physical condition.",
    "• Medical Record (Ark. Code Ann. § 20-17-202): Upon receipt, an attending",
    "  physician or healthcare provider shall make this Declaration a part of the",
    "  Declarant's medical record.",
    "",
    "--------------------------------------------------------------------------------",
    "SIGNATURE OF DECLARANT",
    "--------------------------------------------------------------------------------",
    `Executed at ${data.executionCity.trim() || "________________"}, ${county} County, Arkansas.`,
    "",
    "Declarant Signature: ____________________________________   Date: ______________",
    `Printed Name:        ${name}`,
    ""
  );

  if (data.executionMethod === "witnesses" || data.executionMethod === "both") {
    lines.push(
      "--------------------------------------------------------------------------------",
      "ATTESTATION OF WITNESSES (Ark. Code Ann. § 20-17-202(a)(3))",
      "--------------------------------------------------------------------------------",
      "I declare that the person who signed or acknowledged this Declaration is",
      "personally known to me (or proved identity), signed or acknowledged this",
      "Declaration in my presence, and appears to be of sound mind and under no",
      "duress, fraud, or undue influence. I am at least 18 years of age.",
      "",
      `Witness 1 Signature: ____________________________________   Date: ______________`,
      `Printed Name:        ${data.witness1Name.trim() || "____________________________________"}`,
      "Address:             ________________________________________________________",
      "",
      `Witness 2 Signature: ____________________________________   Date: ______________`,
      `Printed Name:        ${data.witness2Name.trim() || "____________________________________"}`,
      "Address:             ________________________________________________________",
      ""
    );
  }

  if (data.executionMethod === "notary" || data.executionMethod === "both") {
    lines.push(
      "--------------------------------------------------------------------------------",
      "NOTARY PUBLIC ACKNOWLEDGMENT (Ark. Code Ann. § 20-17-202(a)(3))",
      "--------------------------------------------------------------------------------",
      "STATE OF ARKANSAS",
      `COUNTY OF ${county.toUpperCase()}`,
      "",
      `On this ____ day of ______________, 20____, before me, the undersigned Notary`,
      `Public, personally appeared ${name}, known to me (or satisfactorily proven) to`,
      "be the person whose name is subscribed to the foregoing Declaration, and",
      "acknowledged that they executed the same for the purposes therein contained.",
      "",
      "Notary Public Signature: ________________________________   [NOTARIAL SEAL]",
      "My Commission Expires:   ____________________",
      ""
    );
  }

  const fa = data.financialAssets;
  const hasFinancialContent =
    fa.includeSection &&
    (fa.financialAgentName.trim() ||
      fa.documentStorageLocation.trim() ||
      fa.assets.length > 0 ||
      fa.financialNotes.trim());

  if (hasFinancialContent) {
    lines.push(
      "================================================================================",
      "            ADDENDUM: FINANCIAL & ASSETS PLANNING SUMMARY",
      "  (Informational Reference — Does Not Replace a Separate Arkansas Durable",
      "    Financial Power of Attorney [Ark. Code Ann. § 28-68-101] or Will)",
      "================================================================================",
      ""
    );

    if (fa.financialAgentName.trim()) {
      lines.push(
        `  Designated Financial Contact / Agent: ${fa.financialAgentName.trim()}`,
        `  Relationship:                         ${fa.financialAgentRelationship.trim() || "____________________"}`,
        `  Telephone:                            ${fa.financialAgentPhone.trim() || "____________________"}`,
        ""
      );
    }

    const poaLabel =
      fa.hasExistingFinancialPoaOrWill === "yes"
        ? "Yes (Separate Durable Financial POA / Will executed)"
        : fa.hasExistingFinancialPoaOrWill === "in_progress"
        ? "In Progress"
        : "No separate Durable Financial POA / Will on file yet";
    lines.push(`  Existing Financial POA / Will Status: ${poaLabel}`);
    if (fa.documentStorageLocation.trim()) {
      lines.push(`  Original Document Storage Location:   ${fa.documentStorageLocation.trim()}`);
    }
    lines.push("");

    if (fa.assets.length > 0) {
      lines.push("  INVENTORY OF FINANCIAL ACCOUNTS & ASSETS:");
      fa.assets.forEach((item, idx) => {
        lines.push(
          `  ${idx + 1}. [${item.category}] ${item.institutionOrDescription || "(Unspecified)"}`
        );
        if (item.accountIdentifier.trim()) {
          lines.push(`     Identifier / Ref: ${item.accountIdentifier.trim()}`);
        }
        if (item.estimatedValueOrNotes.trim()) {
          lines.push(`     Notes / Location: ${item.estimatedValueOrNotes.trim()}`);
        }
      });
      lines.push("");
    }

    if (fa.financialNotes.trim()) {
      lines.push(
        "  FINANCIAL & ASSET MANAGEMENT NOTES:",
        `  ${fa.financialNotes.trim()}`,
        ""
      );
    }
  }

  return lines.filter((line) => line !== undefined).join("\n");
}

