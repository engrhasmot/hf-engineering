"use client";

import LegalPage, { type LegalSection } from "@/components/shared/LegalPage";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPage() {
  const { tr } = useLanguage();

  const sections: LegalSection[] = [
    {
      heading: tr("Who this page covers", "এই পেজে যা আছে"),
      paragraphs: [
        tr(
          "This page explains, in plain words, what information HF Design & Engineering Solutions collects through this website and how we use it. It covers our contact and booking forms, sketch and document uploads, the client portal, and the payment page.",
          "এই পেজে সহজ ভাষায় ব্যাখ্যা করা হয়েছে HF Design & Engineering Solutions এই ওয়েবসাইটের মাধ্যমে কী তথ্য সংগ্রহ করে এবং আমরা তা কীভাবে ব্যবহার করি। এর আওতায় রয়েছে আমাদের যোগাযোগ ও বুকিং ফর্ম, স্কেচ ও ডকুমেন্ট আপলোড, ক্লায়েন্ট পোর্টাল এবং পেমেন্ট পেজ।"
        ),
      ],
    },
    {
      heading: tr("Information you give us", "আপনি আমাদের যে তথ্য দেন"),
      bullets: [
        tr(
          "Your name and phone number, and the project or plot details you write in our contact, booking or quotation forms.",
          "আপনার নাম ও ফোন নম্বর এবং আমাদের যোগাযোগ, বুকিং বা কোটেশন ফর্মে আপনার লেখা প্রজেক্ট বা প্লটের বিবরণ।"
        ),
        tr(
          "Sketches, drawings and documents you upload so we can prepare your design or quotation.",
          "আপনার আপলোড করা স্কেচ, ড্রয়িং ও ডকুমেন্ট, যাতে আমরা আপনার ডিজাইন বা কোটেশন তৈরি করতে পারি।"
        ),
        tr(
          "Client portal account details, if you create an account to follow your project.",
          "ক্লায়েন্ট পোর্টাল অ্যাকাউন্টের বিবরণ, যদি আপনি আপনার প্রজেক্টের অগ্রগতি দেখার জন্য অ্যাকাউন্ট খোলেন।"
        ),
        tr(
          "Payment details you submit on the payment page — the method, amount and transaction ID — so we can match and verify your payment.",
          "পেমেন্ট পেজে আপনার দেওয়া পেমেন্টের বিবরণ — মাধ্যম, পরিমাণ ও ট্রানজ্যাকশন আইডি — যাতে আমরা আপনার পেমেন্ট মিলিয়ে যাচাই করতে পারি।"
        ),
      ],
    },
    {
      heading: tr("Information collected automatically", "স্বয়ংক্রিয়ভাবে সংগৃহীত তথ্য"),
      paragraphs: [
        tr(
          "When you visit this website we record which pages are viewed, the name of the site that sent you here (if any), and a random visitor ID stored in your browser. Your language choice is also stored in your browser so the site opens the way you left it. This helps us understand which pages are useful and improve them.",
          "আপনি এই ওয়েবসাইটে এলে আমরা রেকর্ড করি কোন কোন পেজ দেখা হয়েছে, কোন সাইট থেকে আপনি এখানে এসেছেন (যদি থাকে) এবং আপনার ব্রাউজারে সংরক্ষিত একটি এলোমেলো ভিজিটর আইডি। আপনার ভাষার পছন্দও আপনার ব্রাউজারে সংরক্ষিত থাকে, যাতে সাইটটি আপনি যেভাবে রেখে গেছেন সেভাবেই খোলে। এতে আমরা বুঝতে পারি কোন পেজগুলো উপকারী এবং সেগুলো আরও ভালো করতে পারি।"
        ),
      ],
    },
    {
      heading: tr("How we use your information", "আমরা আপনার তথ্য কীভাবে ব্যবহার করি"),
      bullets: [
        tr(
          "To reply to your inquiry and discuss your project.",
          "আপনার জিজ্ঞাসার উত্তর দিতে এবং আপনার প্রজেক্ট নিয়ে আলোচনা করতে।"
        ),
        tr(
          "To prepare your quotation, drawings and other agreed work.",
          "আপনার কোটেশন, ড্রয়িং এবং অন্যান্য সম্মত কাজ তৈরি করতে।"
        ),
        tr(
          "To verify manual payments and keep project and payment records.",
          "ম্যানুয়াল পেমেন্ট যাচাই করতে এবং প্রজেক্ট ও পেমেন্টের রেকর্ড রাখতে।"
        ),
        tr(
          "To submit plan documents to the concerned authority when you ask us to support a submission.",
          "আপনি প্ল্যান জমা দেওয়ার কাজে আমাদের সহায়তা চাইলে সংশ্লিষ্ট কর্তৃপক্ষের কাছে প্ল্যানের ডকুমেন্ট জমা দিতে।"
        ),
        tr(
          "To improve this website and our services.",
          "এই ওয়েবসাইট ও আমাদের সেবা আরও ভালো করতে।"
        ),
      ],
      paragraphs: [
        tr(
          "We do not sell your information. We share it only where it is needed to do your work — for example with the authority handling your plan submission, or with the hosting and database services that run this website — or where the law requires it.",
          "আমরা আপনার তথ্য বিক্রি করি না। আমরা তা শুধু তখনই শেয়ার করি যখন আপনার কাজ করার জন্য তা প্রয়োজন — উদাহরণস্বরূপ আপনার প্ল্যান জমা দেওয়ার দায়িত্বে থাকা কর্তৃপক্ষের সঙ্গে, অথবা এই ওয়েবসাইট চালানো হোস্টিং ও ডেটাবেস সেবার সঙ্গে — কিংবা আইনে প্রয়োজন হলে।"
        ),
      ],
    },
    {
      heading: tr("Your drawings and documents", "আপনার ড্রয়িং ও ডকুমেন্ট"),
      paragraphs: [
        tr(
          "Files you upload are used for your project. If you do not want your project shown in our portfolio, tell us and we will not publish it, or we will remove it if it is already shown.",
          "আপনার আপলোড করা ফাইল আপনার প্রজেক্টের জন্যই ব্যবহৃত হয়। আপনি যদি না চান আপনার প্রজেক্ট আমাদের পোর্টফোলিওতে দেখানো হোক, আমাদের জানান — আমরা তা প্রকাশ করব না, আর ইতিমধ্যে দেখানো হয়ে থাকলে সরিয়ে দেব।"
        ),
      ],
    },
    {
      heading: tr("How long we keep it, and security", "কতদিন রাখি এবং নিরাপত্তা"),
      paragraphs: [
        tr(
          "We keep project and payment records while your project or account is active and afterwards for our business records. We take reasonable care to protect the information we hold, but no system can promise perfect security, so please do not send anything through this website that you are not comfortable sharing with us for your project.",
          "আপনার প্রজেক্ট বা অ্যাকাউন্ট সক্রিয় থাকা পর্যন্ত এবং তার পরেও আমাদের ব্যবসায়িক রেকর্ডের জন্য আমরা প্রজেক্ট ও পেমেন্টের রেকর্ড রেখে দিই। আমাদের কাছে থাকা তথ্য রক্ষায় আমরা যুক্তিসংগত যত্ন নিই, তবে কোনো ব্যবস্থাই নিখুঁত নিরাপত্তার প্রতিশ্রুতি দিতে পারে না, তাই অনুগ্রহ করে এই ওয়েবসাইটের মাধ্যমে এমন কিছু পাঠাবেন না যা আপনার প্রজেক্টের জন্য আমাদের সঙ্গে শেয়ার করতে আপনি স্বস্তি বোধ করেন না।"
        ),
      ],
    },
    {
      heading: tr("Your choices", "আপনার সুযোগ"),
      paragraphs: [
        tr(
          "You can ask us what information we hold about you, ask us to correct it, or ask us to delete it where we are not required to keep it for project or payment records. You can also clear the visitor ID and language choice at any time from your browser settings. To make a request, call 01778-506500 or 01631-186218, or message us on WhatsApp.",
          "আপনি আমাদের কাছে জানতে চাইতে পারেন আপনার সম্পর্কে আমাদের কাছে কী তথ্য আছে, তা সংশোধন করতে বলতে পারেন, অথবা প্রজেক্ট বা পেমেন্টের রেকর্ডের জন্য রাখা বাধ্যতামূলক না হলে তা মুছে ফেলতে বলতে পারেন। আপনি যেকোনো সময় আপনার ব্রাউজারের সেটিংস থেকে ভিজিটর আইডি ও ভাষার পছন্দ মুছে ফেলতে পারেন। অনুরোধ করতে 01778-506500 বা 01631-186218 নম্বরে কল করুন, অথবা WhatsApp-এ আমাদের মেসেজ করুন।"
        ),
      ],
    },
    {
      heading: tr("Changes to this page", "এই পেজের পরিবর্তন"),
      paragraphs: [
        tr(
          "If how we handle information changes, we will update this page and change the date at the top. The version shown here is the one that applies.",
          "তথ্য আমরা কীভাবে সামলাই তাতে পরিবর্তন এলে আমরা এই পেজ হালনাগাদ করব এবং ওপরের তারিখ বদলে দেব। এখানে দেখানো সংস্করণটিই প্রযোজ্য।"
        ),
      ],
    },
  ];

  return (
    <LegalPage
      eyebrow={tr("PRIVACY POLICY", "গোপনীয়তা নীতি")}
      title={tr("Your information, handled with care", "আপনার তথ্য, যত্নে সংরক্ষিত")}
      intro={tr(
        "What we collect through this website, why we collect it, and the choices you have — explained plainly, with no hidden use.",
        "এই ওয়েবসাইটের মাধ্যমে আমরা কী সংগ্রহ করি, কেন সংগ্রহ করি এবং আপনার কী কী সুযোগ আছে — সহজ ভাষায় ব্যাখ্যা করা হয়েছে, কোনো গোপন ব্যবহার নেই।"
      )}
      updated={tr("29 December 2026", "২৯ ডিসেম্বর ২০২৬")}
      sections={sections}
      otherLabel={tr("Read our Terms", "আমাদের শর্তাবলি পড়ুন")}
      otherHref="/terms"
    />
  );
}
