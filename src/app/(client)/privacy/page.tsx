import LegalPage, { type LegalSection } from "@/components/shared/LegalPage";

const sections: LegalSection[] = [
  {
    heading: "Who this page covers",
    paragraphs: [
      "This page explains, in plain words, what information HF Design & Engineering Solutions collects through this website and how we use it. It covers our contact and booking forms, sketch and document uploads, the client portal, and the payment page.",
    ],
  },
  {
    heading: "Information you give us",
    bullets: [
      "Your name and phone number, and the project or plot details you write in our contact, booking or quotation forms.",
      "Sketches, drawings and documents you upload so we can prepare your design or quotation.",
      "Client portal account details, if you create an account to follow your project.",
      "Payment details you submit on the payment page — the method, amount and transaction ID — so we can match and verify your payment.",
    ],
  },
  {
    heading: "Information collected automatically",
    paragraphs: [
      "When you visit this website we record which pages are viewed, the name of the site that sent you here (if any), and a random visitor ID stored in your browser. Your language choice is also stored in your browser so the site opens the way you left it. This helps us understand which pages are useful and improve them.",
    ],
  },
  {
    heading: "How we use your information",
    bullets: [
      "To reply to your inquiry and discuss your project.",
      "To prepare your quotation, drawings and other agreed work.",
      "To verify manual payments and keep project and payment records.",
      "To submit plan documents to the concerned authority when you ask us to support a submission.",
      "To improve this website and our services.",
    ],
    paragraphs: [
      "We do not sell your information. We share it only where it is needed to do your work — for example with the authority handling your plan submission, or with the hosting and database services that run this website — or where the law requires it.",
    ],
  },
  {
    heading: "Your drawings and documents",
    paragraphs: [
      "Files you upload are used for your project. If you do not want your project shown in our portfolio, tell us and we will not publish it, or we will remove it if it is already shown.",
    ],
  },
  {
    heading: "How long we keep it, and security",
    paragraphs: [
      "We keep project and payment records while your project or account is active and afterwards for our business records. We take reasonable care to protect the information we hold, but no system can promise perfect security, so please do not send anything through this website that you are not comfortable sharing with us for your project.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      "You can ask us what information we hold about you, ask us to correct it, or ask us to delete it where we are not required to keep it for project or payment records. You can also clear the visitor ID and language choice at any time from your browser settings. To make a request, call 01778-506500 or 01631-186218, or message us on WhatsApp.",
    ],
  },
  {
    heading: "Changes to this page",
    paragraphs: [
      "If how we handle information changes, we will update this page and change the date at the top. The version shown here is the one that applies.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="PRIVACY POLICY"
      title="Your information, handled with care"
      intro="What we collect through this website, why we collect it, and the choices you have — explained plainly, with no hidden use."
      updated="29 December 2026"
      sections={sections}
      otherLabel="Read our Terms"
      otherHref="/terms"
    />
  );
}
