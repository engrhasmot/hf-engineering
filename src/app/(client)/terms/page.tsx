import LegalPage, { type LegalSection } from "@/components/shared/LegalPage";

const sections: LegalSection[] = [
  {
    heading: "Our services",
    paragraphs: [
      "HF Design & Engineering Solutions provides building design and related support — such as 2D and 3D design, structural drawings, BOQ and cost estimation, plan preparation and submission support, and site supervision. The exact scope of your project is the scope agreed with you in writing, in your quotation or agreement.",
    ],
  },
  {
    heading: "Contractual fee — agreed before work starts",
    bullets: [
      "Our fee is contractual. It is agreed with you in a written quotation before work begins, because every project is different.",
      "There is no hidden charge. If the scope changes, we confirm the change and any extra fee with you before doing the extra work.",
      "The first consultation is free — discuss your project first, then decide.",
    ],
  },
  {
    heading: "Advance and manual payment",
    bullets: [
      "Work begins after the advance payment. The balance is paid on delivery, or in the stages written in your quotation or agreement.",
      "Payment is manual: send money by bKash or Nagad to 01631-186218, then submit the transaction ID on our payment page. This website is not a payment gateway.",
      "Every payment is verified by our team by hand, so confirmation is not instant. We confirm once the payment is matched.",
      "Pay only to the number shown here or confirmed by us on 01778-506500 or 01631-186218. If anyone asks you to pay a different number in our name, call us first.",
    ],
  },
  {
    heading: "Plan approval is decided by the authority",
    paragraphs: [
      "We prepare drawings and documents and support your submission, but the approval decision belongs to RAJUK or the concerned local authority. We cannot guarantee approval, the outcome, or how long the authority will take.",
      "Authority fees, rules and requirements are set by the authority and can change. If the authority asks for changes, extra revision time may be needed. You are responsible for providing correct and complete ownership and land documents for your submission.",
    ],
  },
  {
    heading: "Your responsibilities",
    bullets: [
      "Give us correct project, plot and document information, and tell us if anything changes.",
      "Give feedback and decisions in reasonable time so delivery is not delayed.",
      "Arrange site access when a site visit or supervision is part of your agreed scope.",
    ],
  },
  {
    heading: "Delivery and revisions",
    paragraphs: [
      "Delivery time is stated in your quotation. It depends on receiving your information and feedback in time, and on the authority where a submission is involved. Revisions within the agreed scope are handled as written in your quotation or agreement; work beyond that scope is confirmed with you first.",
    ],
  },
  {
    heading: "Estimates are estimates",
    paragraphs: [
      "Figures from our cost estimator and BOQ work are estimates based on rates and information available at the time. Actual construction cost can differ with market prices, materials and site conditions, so treat an estimate as planning guidance, not a promise of final cost.",
    ],
  },
  {
    heading: "If a project is cancelled",
    paragraphs: [
      "If you cancel a project, work already done up to that point remains payable. Any return of advance beyond the value of work done is discussed and confirmed with you in writing.",
    ],
  },
  {
    heading: "Website content",
    paragraphs: [
      "Portfolio, blog and guide content on this website is general information. It is not a substitute for advice on your specific plot or building. Drawings prepared for one project are for that plot and project; please talk to us before using them anywhere else.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "If these terms change, we will update this page and change the date at the top. For a running project, the quotation or agreement you accepted remains the main reference for scope, fee and payment stages. Questions: call 01778-506500 or 01631-186218, or message us on WhatsApp.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="TERMS OF SERVICE"
      title="Clear terms, agreed upfront"
      intro="Contractual fee in writing before work starts, no hidden charge, manual payment verified by hand, and approval decided by the concerned authority."
      updated="29 December 2026"
      sections={sections}
      otherLabel="Read our Privacy Policy"
      otherHref="/privacy"
    />
  );
}
