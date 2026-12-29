"use client";

import LegalPage, { type LegalSection } from "@/components/shared/LegalPage";
import { useLanguage } from "@/context/LanguageContext";

export default function TermsPage() {
  const { tr } = useLanguage();

  const sections: LegalSection[] = [
    {
      heading: tr("Our services", "আমাদের সেবাসমূহ"),
      paragraphs: [
        tr(
          "HF Design & Engineering Solutions provides building design and related support — such as 2D and 3D design, structural drawings, BOQ and cost estimation, plan preparation and submission support, and site supervision. The exact scope of your project is the scope agreed with you in writing, in your quotation or agreement.",
          "HF Design & Engineering Solutions ভবন নকশা ও সংশ্লিষ্ট সহায়তা দেয় — যেমন 2D ও 3D ডিজাইন, স্ট্রাকচারাল ড্রয়িং, BOQ ও খরচের হিসাব, প্ল্যান তৈরি ও জমা দেওয়ার সহায়তা এবং সাইট তদারকি। আপনার প্রজেক্টের নির্দিষ্ট কাজের পরিধি হলো আপনার সঙ্গে লিখিতভাবে, আপনার কোটেশন বা চুক্তিতে সম্মত পরিধি।"
        ),
      ],
    },
    {
      heading: tr(
        "Contractual fee — agreed before work starts",
        "চুক্তিভিত্তিক ফি — কাজ শুরুর আগেই সম্মত"
      ),
      bullets: [
        tr(
          "Our fee is contractual. It is agreed with you in a written quotation before work begins, because every project is different.",
          "আমাদের ফি চুক্তিভিত্তিক। প্রতিটি প্রজেক্ট আলাদা বলে কাজ শুরুর আগে লিখিত কোটেশনে আপনার সঙ্গে তা সম্মত হয়।"
        ),
        tr(
          "There is no hidden charge. If the scope changes, we confirm the change and any extra fee with you before doing the extra work.",
          "কোনো লুকানো চার্জ নেই। কাজের পরিধি বদলালে অতিরিক্ত কাজ করার আগে আমরা পরিবর্তন ও যেকোনো অতিরিক্ত ফি আপনার সঙ্গে নিশ্চিত করি।"
        ),
        tr(
          "The first consultation is free — discuss your project first, then decide.",
          "প্রথম পরামর্শ ফ্রি — আগে আপনার প্রজেক্ট নিয়ে আলোচনা করুন, তারপর সিদ্ধান্ত নিন।"
        ),
      ],
    },
    {
      heading: tr("Advance and manual payment", "অগ্রিম ও ম্যানুয়াল পেমেন্ট"),
      bullets: [
        tr(
          "Work begins after the advance payment. The balance is paid on delivery, or in the stages written in your quotation or agreement.",
          "অগ্রিম পেমেন্টের পর কাজ শুরু হয়। বাকি টাকা ডেলিভারির সময়, অথবা আপনার কোটেশন বা চুক্তিতে লেখা ধাপ অনুযায়ী পরিশোধ করা হয়।"
        ),
        tr(
          "Payment is manual: send money by bKash or Nagad to 01631-186218, then submit the transaction ID on our payment page. This website is not a payment gateway.",
          "পেমেন্ট ম্যানুয়াল: bKash বা Nagad-এ 01631-186218 নম্বরে টাকা পাঠান, তারপর আমাদের পেমেন্ট পেজে ট্রানজ্যাকশন আইডি জমা দিন। এই ওয়েবসাইট কোনো পেমেন্ট গেটওয়ে নয়।"
        ),
        tr(
          "Every payment is verified by our team by hand, so confirmation is not instant. We confirm once the payment is matched.",
          "প্রতিটি পেমেন্ট আমাদের টিম হাতে যাচাই করে, তাই নিশ্চিতকরণ তাৎক্ষণিক নয়। পেমেন্ট মিলে গেলে আমরা নিশ্চিত করি।"
        ),
        tr(
          "Pay only to the number shown here or confirmed by us on 01778-506500 or 01631-186218. If anyone asks you to pay a different number in our name, call us first.",
          "শুধু এখানে দেখানো নম্বরে অথবা 01778-506500 বা 01631-186218 নম্বরে আমাদের নিশ্চিত করা নম্বরেই পেমেন্ট করুন। কেউ আমাদের নামে অন্য নম্বরে পেমেন্ট করতে বললে আগে আমাদের কল করুন।"
        ),
      ],
    },
    {
      heading: tr(
        "Plan approval is decided by the authority",
        "প্ল্যানের অনুমোদন কর্তৃপক্ষের সিদ্ধান্ত"
      ),
      paragraphs: [
        tr(
          "We prepare drawings and documents and support your submission, but the approval decision belongs to RAJUK or the concerned local authority. We cannot guarantee approval, the outcome, or how long the authority will take.",
          "আমরা ড্রয়িং ও ডকুমেন্ট তৈরি করি এবং আপনার জমা দেওয়ার কাজে সহায়তা করি, তবে অনুমোদনের সিদ্ধান্ত RAJUK বা সংশ্লিষ্ট স্থানীয় কর্তৃপক্ষের। আমরা অনুমোদন, ফলাফল, অথবা কর্তৃপক্ষ কত সময় নেবে — কোনোটারই নিশ্চয়তা দিতে পারি না।"
        ),
        tr(
          "Authority fees, rules and requirements are set by the authority and can change. If the authority asks for changes, extra revision time may be needed. You are responsible for providing correct and complete ownership and land documents for your submission.",
          "কর্তৃপক্ষের ফি, নিয়ম ও প্রয়োজনীয়তা কর্তৃপক্ষই নির্ধারণ করে এবং তা বদলাতে পারে। কর্তৃপক্ষ পরিবর্তন চাইলে অতিরিক্ত সংশোধনের সময় লাগতে পারে। আপনার জমা দেওয়ার জন্য সঠিক ও সম্পূর্ণ মালিকানা ও জমির ডকুমেন্ট দেওয়ার দায়িত্ব আপনার।"
        ),
      ],
    },
    {
      heading: tr("Your responsibilities", "আপনার দায়িত্ব"),
      bullets: [
        tr(
          "Give us correct project, plot and document information, and tell us if anything changes.",
          "আমাদের সঠিক প্রজেক্ট, প্লট ও ডকুমেন্টের তথ্য দিন এবং কিছু বদলালে আমাদের জানান।"
        ),
        tr(
          "Give feedback and decisions in reasonable time so delivery is not delayed.",
          "ডেলিভারি যাতে দেরি না হয় সেজন্য যুক্তিসংগত সময়ে মতামত ও সিদ্ধান্ত দিন।"
        ),
        tr(
          "Arrange site access when a site visit or supervision is part of your agreed scope.",
          "সাইট ভিজিট বা তদারকি আপনার সম্মত কাজের পরিধির অংশ হলে সাইটে প্রবেশের ব্যবস্থা করুন।"
        ),
      ],
    },
    {
      heading: tr("Delivery and revisions", "ডেলিভারি ও সংশোধন"),
      paragraphs: [
        tr(
          "Delivery time is stated in your quotation. It depends on receiving your information and feedback in time, and on the authority where a submission is involved. Revisions within the agreed scope are handled as written in your quotation or agreement; work beyond that scope is confirmed with you first.",
          "ডেলিভারির সময় আপনার কোটেশনে উল্লেখ থাকে। তা নির্ভর করে সময়মতো আপনার তথ্য ও মতামত পাওয়ার ওপর এবং জমা দেওয়ার বিষয় থাকলে কর্তৃপক্ষের ওপর। সম্মত পরিধির মধ্যে সংশোধন আপনার কোটেশন বা চুক্তিতে লেখা অনুযায়ী করা হয়; সেই পরিধির বাইরের কাজ আগে আপনার সঙ্গে নিশ্চিত করা হয়।"
        ),
      ],
    },
    {
      heading: tr("Estimates are estimates", "হিসাব মানেই আনুমানিক হিসাব"),
      paragraphs: [
        tr(
          "Figures from our cost estimator and BOQ work are estimates based on rates and information available at the time. Actual construction cost can differ with market prices, materials and site conditions, so treat an estimate as planning guidance, not a promise of final cost.",
          "আমাদের খরচ ক্যালকুলেটর ও BOQ কাজের সংখ্যাগুলো সেই সময়ের দর ও তথ্যের ভিত্তিতে করা আনুমানিক হিসাব। বাজারের দাম, উপকরণ ও সাইটের অবস্থা অনুযায়ী প্রকৃত নির্মাণ খরচ ভিন্ন হতে পারে, তাই হিসাবকে পরিকল্পনার নির্দেশনা হিসেবে নিন, চূড়ান্ত খরচের প্রতিশ্রুতি হিসেবে নয়।"
        ),
      ],
    },
    {
      heading: tr("If a project is cancelled", "প্রজেক্ট বাতিল হলে"),
      paragraphs: [
        tr(
          "If you cancel a project, work already done up to that point remains payable. Any return of advance beyond the value of work done is discussed and confirmed with you in writing.",
          "আপনি কোনো প্রজেক্ট বাতিল করলে সেই পর্যন্ত করা কাজের মূল্য পরিশোধযোগ্য থাকবে। করা কাজের মূল্যের বাইরে অগ্রিমের কোনো ফেরত আপনার সঙ্গে আলোচনা করে লিখিতভাবে নিশ্চিত করা হয়।"
        ),
      ],
    },
    {
      heading: tr("Website content", "ওয়েবসাইটের বিষয়বস্তু"),
      paragraphs: [
        tr(
          "Portfolio, blog and guide content on this website is general information. It is not a substitute for advice on your specific plot or building. Drawings prepared for one project are for that plot and project; please talk to us before using them anywhere else.",
          "এই ওয়েবসাইটের পোর্টফোলিও, ব্লগ ও গাইডের বিষয়বস্তু সাধারণ তথ্য। এটি আপনার নির্দিষ্ট প্লট বা ভবনের বিষয়ে পরামর্শের বিকল্প নয়। একটি প্রজেক্টের জন্য তৈরি ড্রয়িং সেই প্লট ও প্রজেক্টের জন্যই; অন্য কোথাও ব্যবহারের আগে অনুগ্রহ করে আমাদের সঙ্গে কথা বলুন।"
        ),
      ],
    },
    {
      heading: tr("Changes to these terms", "এই শর্তাবলির পরিবর্তন"),
      paragraphs: [
        tr(
          "If these terms change, we will update this page and change the date at the top. For a running project, the quotation or agreement you accepted remains the main reference for scope, fee and payment stages. Questions: call 01778-506500 or 01631-186218, or message us on WhatsApp.",
          "এই শর্তাবলি বদলালে আমরা এই পেজ হালনাগাদ করব এবং ওপরের তারিখ বদলে দেব। চলমান প্রজেক্টের ক্ষেত্রে কাজের পরিধি, ফি ও পেমেন্টের ধাপের জন্য আপনার গ্রহণ করা কোটেশন বা চুক্তিই প্রধান ভিত্তি থাকবে। প্রশ্ন থাকলে: 01778-506500 বা 01631-186218 নম্বরে কল করুন, অথবা WhatsApp-এ আমাদের মেসেজ করুন।"
        ),
      ],
    },
  ];

  return (
    <LegalPage
      eyebrow={tr("TERMS OF SERVICE", "সেবার শর্তাবলি")}
      title={tr("Clear terms, agreed upfront", "স্পষ্ট শর্ত, শুরুতেই সম্মত")}
      intro={tr(
        "Contractual fee in writing before work starts, no hidden charge, manual payment verified by hand, and approval decided by the concerned authority.",
        "কাজ শুরুর আগে লিখিতভাবে চুক্তিভিত্তিক ফি, কোনো লুকানো চার্জ নেই, হাতে যাচাই করা ম্যানুয়াল পেমেন্ট এবং সংশ্লিষ্ট কর্তৃপক্ষের সিদ্ধান্তে অনুমোদন।"
      )}
      updated={tr("29 December 2026", "২৯ ডিসেম্বর ২০২৬")}
      sections={sections}
      otherLabel={tr("Read our Privacy Policy", "আমাদের গোপনীয়তা নীতি পড়ুন")}
      otherHref="/privacy"
    />
  );
}
