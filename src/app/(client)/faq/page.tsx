"use client";

import { useEffect, useState, useMemo } from "react";
import {
  HelpCircle,
  Search,
  Phone,
  MessageCircle,
  ArrowRight,
  FileText,
  Building2,
  Sparkles,
  Calculator,
  Layers,
  HardHat,
  X,
  ChevronDown,
  Clock,
  PenLine,
} from "lucide-react";
import Link from "next/link";
import SEOHead from "@/components/shared/SEOHead";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { FAQ_LINKS } from "@/lib/internal-links";

// Default FAQs. Admin-published FAQs from /api/faqs are merged in at runtime.
const DEFAULT_FAQS = [
  // ─── 1. Plan Approval & Legal ───
  {
    id: "doc-requirements",
    category: "Plan Approval & Legal",
    categoryBn: "প্ল্যান অনুমোদন ও কাগজপত্র",
    question: "বাড়ি তৈরির প্ল্যান অনুমোদনের জন্য কী কী কাগজপত্র প্রয়োজন?",
    questionEn: "What documents are required for building plan approval?",
    answer:
      "পৌরসভা বা ইউনিয়ন পরিষদে ভবন নির্মাণের নকশা পাসের জন্য সাধারণত নিম্নোক্ত নথিপত্র প্রয়োজন হয়:\n\n" +
      "• মূল দলিলের ফটোকপি (Title Deed)\n" +
      "• হালনাগাদ নামজারি পরচা ও ডিসিআর (Mutation Khatian & DCR)\n" +
      "• হালনাগাদ ভূমি উন্নয়ন কর বা খাজনা রশিদ (Up-to-date Land Tax / Khajna)\n" +
      "• সিএস, আরএস ও বিএস খতিয়ান এবং মৌজা ম্যাপ (CS/RS/BS Porcha & Mouza Map)\n" +
      "• জমির মালিকের জাতীয় পরিচয়পত্র (NID) ও ছবি\n" +
      "• রেজিস্টার্ড ইঞ্জিনিয়ারিং ফার্মের স্বাক্ষরিত আর্কিটেকচারাল নকশা, স্ট্রাকচারাল ডিজাইন ও সয়েল টেস্ট রিপোর্ট।\n\n" +
      "কোন কাগজ কোথায় লাগবে তা প্রকল্প ও কর্তৃপক্ষ অনুযায়ী আলাদা হতে পারে। প্রয়োজনীয় ড্রয়িং ও টেকনিক্যাল ফাইল প্রস্তুতিতে সহযোগিতা করা হয়; অনুমোদনের চূড়ান্ত সিদ্ধান্ত সংশ্লিষ্ট কর্তৃপক্ষের।",
    answerEn:
      "For passing a building design at a Paurashava or Union Parishad, the following documents are usually required:\n\n" +
      "• Photocopy of the original deed (Title Deed)\n• Up-to-date mutation porcha and DCR (Mutation Khatian & DCR)\n• Up-to-date land development tax or khajna receipt\n• CS, RS and BS khatians and mouza map (CS/RS/BS Porcha & Mouza Map)\n• Land owner's National ID (NID) and photo\n• Architectural design, structural design and soil test report signed by a registered engineering firm.\n\n" +
      "Which document is needed where may differ by project and authority. Support is provided in preparing the required drawings and technical files; the final approval decision rests with the concerned authority.",
    tagsEn: ["documents", "deed", "mutation", "khajna", "approval"],
    tags: ["কাগজপত্র", "দলিল", "নামজারি", "খাজনা", "অনুমোদন"],
  },
  {
    id: "approval-timeline",
    category: "Plan Approval & Legal",
    categoryBn: "প্ল্যান অনুমোদন ও কাগজপত্র",
    question: "সাভারে ইউনিয়ন পরিষদ ও পৌরসভা প্ল্যান পাসে কতদিন সময় লাগে?",
    questionEn: "How long does Union Parishad and Paurashava plan approval take?",
    answer:
      "জমির কাগজপত্র ঠিক থাকলে ইউনিয়ন পরিষদের প্ল্যান অনুমোদনে সাধারণত কয়েক সপ্তাহ সময় লাগতে পারে।\n\n" +
      "পৌরসভা বা উন্নয়ন কর্তৃপক্ষের ক্ষেত্রে ড্রয়িং যাচাই, সাইট ইন্সপেকশন ও সভার ওপর নির্ভর করে আরও বেশি সময় লাগতে পারে। প্রকৃত সময় কর্তৃপক্ষের প্রক্রিয়া ও কাগজপত্রের অবস্থার ওপর নির্ভর করে — নির্দিষ্ট সময়ের প্রতিশ্রুতি দেওয়া হয় না।",
    answerEn:
      "If the land documents are in order, Union Parishad plan approval usually may take a few weeks.\n\n" +
      "For a Paurashava or development authority it may take longer, depending on drawing verification, site inspection and meetings. The actual time depends on the authority's process and the state of the documents — no specific time is promised.",
    tagsEn: ["time", "union parishad", "paurashava", "savar"],
    tags: ["সময়", "ইউনিয়ন পরিষদ", "পৌরসভা", "সাভার"],
  },
  {
    id: "unapproved-risks",
    category: "Plan Approval & Legal",
    categoryBn: "প্ল্যান অনুমোদন ও কাগজপত্র",
    question: "অনুমোদন ছাড়া বাড়ি নির্মাণ করলে কী ধরনের আইনি জটিলতা হতে পারে?",
    questionEn: "What are the risks of constructing a building without plan approval?",
    answer:
      "অনুমোদিত নকশা ছাড়া ভবন নির্মাণ করলে ভবিষ্যতে বিভিন্ন গুরুতর সমস্যার সম্মুখীন হতে হয়:\n\n" +
      "১. বিদ্যুৎ ও ইউটিলিটি সংযোগ পেতে জটিলতা বা অস্বীকৃতি\n" +
      "২. ব্যাংক লোন বা হাউজিং ফাইন্যান্স পাওয়ার অযোগ্যতা\n" +
      "৩. পৌরসভা বা স্থানীয় প্রশাসন কর্তৃক কাজ বন্ধের নোটিশ, জরিমানা কিংবা উচ্ছেদের ঝুঁকি\n" +
      "৪. পাশের জমির সীমানা নিয়ে প্রতিবেশীর সাথে দীর্ঘস্থায়ী মামলা-মোকদ্দমা।\n\n" +
      "তাই নির্মাণ শুরুর আগেই যথাযথ অনুমোদন নেওয়া আইনি ঝুঁকি কমাতে সাহায্য করে।",
    answerEn:
      "Constructing a building without an approved design can lead to various serious problems in the future:\n\n" +
      "1. Difficulty or refusal in getting electricity and utility connections\n2. Ineligibility for a bank loan or housing finance\n3. Risk of a work-stop notice, fine or eviction by the Paurashava or local administration\n4. Long-running disputes or litigation with neighbours over the adjoining land boundary.\n\n" +
      "So taking proper approval before starting construction helps reduce legal risk.",
    tagsEn: ["risk", "electricity connection", "bank loan", "fine"],
    tags: ["ঝুঁকি", "বিদ্যুৎ সংযোগ", "ব্যাংক লোন", "জরিমানা"],
  },
  {
    id: "setback-rules",
    category: "Plan Approval & Legal",
    categoryBn: "প্ল্যান অনুমোদন ও কাগজপত্র",
    question: "সেটব্যাক (Setback) বা জমি ছাড়ার সরকারি নিয়ম কী?",
    questionEn: "What are the setback and open space rules according to building code?",
    answer:
      "বাংলাদেশ ন্যাশনাল বিল্ডিং কোড (BNBC) ও স্থানীয় বিল্ডিং বাই-ল অনুযায়ী রাস্তার প্রশস্ততা ও ভবনের উচ্চতা ভেদে সামনে, পেছনে ও দুই পাশে নির্দিষ্ট পরিমাণ জায়গা খালি রাখতে হয়।\n\n" +
      "প্রয়োজনীয় ছাড় এলাকা, রাস্তা ও ভবনের ধরন অনুযায়ী বদলায়। আপনার প্লটের ক্ষেত্রে কোন নিয়ম প্রযোজ্য তা কাগজপত্র ও অবস্থান দেখে যাচাই করে জানানো যাবে। সঠিক সেটব্যাক আলো-বাতাস ও নিরাপত্তার জন্যও জরুরি।",
    answerEn:
      "Under the Bangladesh National Building Code (BNBC) and local building by-laws, a specified amount of space must be left open at the front, back and both sides depending on road width and building height.\n\n" +
      "The required setback varies by area, road and building type. Which rule applies to your plot can be checked and confirmed after seeing the documents and location. Correct setback is also important for light, air and safety.",
    tagsEn: ["setback", "BNBC", "open space", "light and air"],
    tags: ["সেটব্যাক", "BNBC", "জমি ছাড়া", "আলো বাতাস"],
  },

  // ─── 2. Architectural & Structural Design ───
  {
    id: "arch-vs-struct",
    category: "Design & Structural",
    categoryBn: "ডিজাইন ও স্ট্রাকচারাল ড্রয়িং",
    question: "আর্কিটেকচারাল প্ল্যান ও স্ট্রাকচারাল ডিজাইনের মধ্যে পার্থক্য কী?",
    questionEn: "What is the difference between Architectural and Structural design?",
    answer:
      "আর্কিটেকচারাল প্ল্যান হলো ভবনের বাহ্যিক রূপ, রুমের বিন্যাস, দরজা-জানালার মাপ, আলো-বাতাস চলাচল ও নান্দনিক 3D ভিউ।\n\n" +
      "অন্যদিকে স্ট্রাকচারাল ডিজাইন হলো ভবনের 'হাড়গোড় ও শক্তি'। এতে ভবনের লোড ক্যালকুলেশন করে কোন কলামে কত সুতা রড লাগবে, বিমের গভীরতা কত হবে, ফাউন্ডেশন কত শক্তিশালী হবে তা সফটওয়্যার এনালাইসিসের (ETABS, SAFE) মাধ্যমে নির্ধারণ করা হয় যাতে ভবন নির্ধারিত লোড ও ঝুঁকি বিবেচনায় নিরাপদভাবে ডিজাইন করা যায়।",
    answerEn:
      "The architectural plan is the building's external form, room layout, door and window sizes, light and air flow, and the aesthetic 3D view.\n\n" +
      "The structural design, on the other hand, is the building's 'skeleton and strength'. It calculates the building's loads to determine how much reinforcement each column needs, the beam depth, and how strong the foundation must be, through software analysis (ETABS, SAFE), so the building can be designed safely considering the specified loads and risks.",
    tagsEn: ["architecture", "structural", "reinforcement", "column", "loading"],
    tags: ["আর্কিটেকচার", "স্ট্রাকচারাল", "রড", "কলাম", "লোডিং"],
  },
  {
    id: "3d-visualization",
    category: "Design & Structural",
    categoryBn: "ডিজাইন ও স্ট্রাকচারাল ড্রয়িং",
    question: "3D ডিজাইন কেন জরুরি? কাজ শুরুর আগেই কি বাড়ি দেখতে পারব?",
    questionEn: "Why is 3D visualization essential before construction?",
    answer:
      "কাজের পরিধিতে থাকলে কাজ শুরুর আগেই 3D এক্সটেরিয়র/ইন্টেরিয়র ভিউ দেখে নেওয়া যায়।\n\n" +
      "3D ভিউ দেখে আপনি রঙের কম্বিনেশন, ব্যালকনি ডিজাইন, গ্লাস ও টাইলসের বিন্যাস আগেই পছন্দ করতে পারেন। আগে থেকে সিদ্ধান্ত নেওয়া থাকলে নির্মাণ চলাকালীন পরিবর্তন ও অপচয় কমতে পারে।",
    answerEn:
      "If included in the scope of work, 3D exterior/interior views can be seen before work starts.\n\n" +
      "From the 3D view you can choose the colour combination, balcony design, and glass and tile layout in advance. Deciding in advance can reduce changes and waste during construction.",
    tagsEn: ["3D design", "elevation", "render", "interior"],
    tags: ["3D ডিজাইন", "এলিভেশন", "রেন্ডার", "ইন্টেরিয়র"],
  },
  {
    id: "bnbc-compliance",
    category: "Design & Structural",
    categoryBn: "ডিজাইন ও স্ট্রাকচারাল ড্রয়িং",
    question: "আপনারা কি বিএনবিসি (BNBC 2020) কোড অনুসরণ করে ডিজাইন করেন?",
    questionEn: "Do you design strictly adhering to the BNBC 2020 code?",
    answer:
      "স্ট্রাকচারাল ডিজাইনে বাংলাদেশ ন্যাশনাল বিল্ডিং কোড (BNBC) ও প্রযোজ্য স্ট্যান্ডার্ড বিবেচনা করা হয়।\n\n" +
      "এলাকার সিসমিক জোন, উইন্ড লোড, ডেড লোড ও লাইভ লোড বিবেচনা করে স্ট্রাকচারাল স্পেসিফিকেশন ঠিক করা হয়।",
    answerEn:
      "In structural design, the Bangladesh National Building Code (BNBC) and applicable standards are considered.\n\n" +
      "Structural specifications are set considering the area's seismic zone, wind load, dead load and live load.",
    tagsEn: ["BNBC", "earthquake", "code", "safety"],
    tags: ["BNBC", "ভূমিকম্প", "কোড", "নিরাপত্তা"],
  },

  // ─── 3. Soil Test & Foundation ───
  {
    id: "soil-test-necessity",
    category: "Soil Test & Foundation",
    categoryBn: "সয়েল টেস্ট ও ফাউন্ডেশন",
    question: "সয়েল টেস্ট (মাটি পরীক্ষা) করা কি সত্যিই বাধ্যতামূলক?",
    questionEn: "Is soil testing mandatory before constructing a building?",
    answer:
      "খুবই জরুরি। মাটির ভারবহন ক্ষমতা (Bearing Capacity) না জেনে ফাউন্ডেশন বানালে ভবন দেবে যাওয়া, হেলে পড়া বা ক্র্যাক ধরার মারাত্মক ঝুঁকি থাকে।\n\n" +
      "সয়েল টেস্ট রিপোর্টের ভিত্তিতেই স্ট্রাকচারাল ইঞ্জিনিয়ার সিদ্ধান্ত নেন অগভীর ফাউন্ডেশন (Isolated/Mat Footing) হবে নাকি গভীর পাইল (Cast-in-situ Pile) প্রয়োজন। সঠিক সয়েল টেস্ট অপ্রয়োজনীয় খরচ এড়াতেও সাহায্য করতে পারে।",
    answerEn:
      "Very important. Building a foundation without knowing the soil's bearing capacity carries a serious risk of the building settling, tilting or cracking.\n\n" +
      "Based on the soil test report, the structural engineer decides whether a shallow foundation (isolated/mat footing) will do or a deep pile (cast-in-situ pile) is needed. A proper soil test can also help avoid unnecessary cost.",
    tagsEn: ["soil test", "foundation", "pile"],
    tags: ["সয়েল টেস্ট", "মাটি পরীক্ষা", "ফাউন্ডেশন", "পাইল"],
  },
  {
    id: "borehole-count",
    category: "Soil Test & Foundation",
    categoryBn: "সয়েল টেস্ট ও ফাউন্ডেশন",
    question: "কত কাঠা জমিতে কয়টি বোরহোল (Borehole) টেস্ট করতে হয়?",
    questionEn: "How many boreholes are required for a building plot?",
    answer:
      "বোরহোলের সংখ্যা প্লটের আকার, ভবনের ধরন ও মাটির অবস্থা অনুযায়ী ঠিক করা হয় — ছোট আবাসিক প্লটে সাধারণত একাধিক বোরহোল করা হয় যাতে বিভিন্ন প্রান্তের মাটির চরিত্র জানা যায়।\n\n" +
      "বোরহোলের গভীরতাও সম্ভাব্য তলা ও মাটির স্তর অনুযায়ী নির্ধারিত হয়।",
    answerEn:
      "The number of boreholes is set according to plot size, building type and soil condition — for a small residential plot, multiple boreholes are usually done so the soil character at different ends is known.\n\n" +
      "Borehole depth is also determined by the likely number of floors and the soil layers.",
    tagsEn: ["borehole", "depth", "katha", "SPT"],
    tags: ["বোরহোল", "গভীরতা", "কাঠা", "এসপিটি"],
  },
  {
    id: "filled-soil-foundation",
    category: "Soil Test & Foundation",
    categoryBn: "সয়েল টেস্ট ও ফাউন্ডেশন",
    question: "ভরাট বা নরম জমিতে বাড়ি নির্মাণের ক্ষেত্রে কী সতর্কতা প্রয়োজন?",
    questionEn: "What precautions are needed when building on filled or soft soil?",
    answer:
      "ভরাট বা ডোবা-নালা ভরাট করা জমিতে মাটির উপরিভাগ অত্যন্ত নরম থাকে। এমন জমিতে সয়েল টেস্ট ছাড়া অগভীর ফাউন্ডেশন দেওয়া অত্যন্ত ঝুঁকিপূর্ণ।\n\n" +
      "টেস্ট রিপোর্টের ওপর ভিত্তি করে পাইল ফাউন্ডেশন, স্যান্ড পাইলিং অথবা ম্যাট/রাফ্ট ফাউন্ডেশন ডিজাইন করা হয়। ইঞ্জিনিয়ারের তদারকি ছাড়া ভরাট জমিতে কোনোভাবেই কলাম বসানো উচিত নয়।",
    answerEn:
      "On filled land or filled ponds and ditches, the surface soil is very soft. Giving a shallow foundation on such land without a soil test is extremely risky.\n\n" +
      "Based on the test report, a pile foundation, sand piling, or mat/raft foundation is designed. Columns should never be placed on filled land without an engineer's supervision.",
    tagsEn: ["filled land", "pile", "mat foundation", "soft soil"],
    tags: ["ভরাট জমি", "পাইল", "ম্যাট ফাউন্ডেশন", "নরম মাটি"],
  },

  // ─── 4. Cost, BOQ & Estimation ───
  {
    id: "boq-importance",
    category: "Cost & BOQ",
    categoryBn: "বাজেট ও নির্মাণ খরচ (BOQ)",
    question: "BOQ বা কস্ট এস্টিমেশন কেন জরুরি? ঠিকাদাররা কি বেশি বিল করতে পারে?",
    questionEn: "Why is BOQ estimation critical and how does it prevent contractor over-billing?",
    answer:
      "BOQ (Bill of Quantities) হলো পুরো ভবনে মোট কত ব্যাগ সিমেন্ট, কত টন রড, কত সিএফটি বালু ও খোয়া লাগবে তার পাই-টু-পাই হিসাব।\n\n" +
      "BOQ থাকলে ঠিকাদারের দাবি যাচাই করা সহজ হয় এবং ধাপে ধাপে রানিং বিল নিয়ন্ত্রণে রাখা যায়।",
    answerEn:
      "A BOQ (Bill of Quantities) is a detailed account of how many bags of cement, how many tonnes of reinforcement, and how much sand and brick chips the whole building will need.\n\n" +
      "With a BOQ, a contractor's claims are easier to verify and stage-wise running bills can be kept under control.",
    tagsEn: ["BOQ", "estimation", "contractor", "cost saving"],
    tags: ["BOQ", "এস্টিমেশন", "ঠিকাদার", "খরচ সাশ্রয়"],
  },
  {
    id: "approx-cost-per-sqft",
    category: "Cost & BOQ",
    categoryBn: "বাজেট ও নির্মাণ খরচ (BOQ)",
    question: "সাভার ও ঢাকায় বর্তমানে প্রতি স্কয়ার ফুট ভবন নির্মাণে কত খরচ হয়?",
    questionEn: "What is the approximate building construction cost per sq ft in Savar/Dhaka?",
    answer:
      "খরচ মালামালের বাজারদর, ফিনিশিংয়ের মান, তলা ও এলাকা অনুযায়ী বদলায় — তাই নির্দিষ্ট দর আগাম বলা ঠিক নয়।\n\n" +
      "ওয়েবসাইটের 'Cost Estimator' টুলে প্রাথমিক ধারণা নিতে পারেন, অথবা জমির মাপ WhatsApp-এ পাঠালে প্রকল্প অনুযায়ী আলোচনা করা যাবে।",
    answerEn:
      "Cost varies with material market prices, finishing quality, number of floors and area — so stating a fixed rate in advance would not be right.\n\n" +
      "You can get an initial idea from the website's 'Cost Estimator' tool, or send your land measurements on WhatsApp to discuss according to your project.",
    tagsEn: ["square foot", "cost", "budget", "savar"],
    tags: ["স্কয়ার ফুট", "খরচ", "বাজেট", "সাভার"],
  },
  {
    id: "hf-design-fee",
    category: "Cost & BOQ",
    categoryBn: "বাজেট ও নির্মাণ খরচ (BOQ)",
    question: "এইচএফ ইঞ্জিনিয়ারিংয়ের ডিজাইন ও ড্রয়িং ফি কীভাবে নির্ধারণ করা হয়?",
    questionEn: "How are your architectural and structural design fees calculated?",
    answer:
      "সব সার্ভিস ফি চুক্তিভিত্তিক (contractual)। ভবনের মোট আয়তন, তলার সংখ্যা এবং প্রয়োজনীয় সেবার পরিধি ঠিক হওয়ার পর ফি নির্ধারণ করা হয়।\n\n" +
      "কাজ শুরুর আগে লিখিত কোটেশনে ফি জানিয়ে দেওয়া হয়।",
    answerEn:
      "All service fees are contractual. The fee is set after the building's total area, number of floors and required scope of services are fixed.\n\n" +
      "The fee is stated in a written quotation before work starts.",
    tagsEn: ["fee", "rate", "quotation", "cost"],
    tags: ["ফি", "রেট", "কোটেশন", "খরচ"],
  },

  // ─── 5. Site Supervision & Quality Control ───
  {
    id: "supervision-checklist",
    category: "Site Supervision",
    categoryBn: "সাইট ভিজিট ও তদারকি",
    question: "সাইট সুপারভিশনে ইঞ্জিনিয়ার কোন কোন বিষয় গভীরভাবে পরীক্ষা করেন?",
    questionEn: "What specific items do civil engineers inspect during on-site supervision?",
    answer:
      "সাইট ভিজিটে সাধারণত নিম্নলিখিত বিষয়গুলো চেক করা হয়:\n\n" +
      "• রডের সাইজ, গ্রেড, স্পেসিং ও ল্যাপিং লেন্থ (Lapping Length & Clear Cover)\n" +
      "• কলাম ও বিমের সংযোগস্থলে টাই রডের সঠিক বিন্যাস\n" +
      "• সেন্টারিং ও সাটারিংয়ের লেভেল ও স্ট্যাবিলিটি\n" +
      "• কংক্রিট মিক্সিং রেশিও (সিমেন্ট:বালু:খোয়া) ও ওয়াটার-সিমেন্ট রেশিও\n" +
      "• সঠিক ভাইব্রেটর প্রয়োগ এবং ঢালাইয়ের কিউরিং (Curing) নির্দেশিকা।",
    answerEn:
      "On a site visit, the following items are usually checked:\n\n" +
      "• Reinforcement size, grade, spacing and lapping length (lapping length & clear cover)\n• Correct arrangement of tie bars at column and beam junctions\n• Level and stability of centering and shuttering\n• Concrete mixing ratio (cement:sand:brick chips) and water-cement ratio\n• Proper vibrator use and concrete curing guidance.",
    tagsEn: ["supervision", "reinforcement binding", "shuttering", "concrete"],
    tags: ["সুপারভিশন", "রড বাইন্ডিং", "সাটারিং", "কংক্রিট"],
  },
  {
    id: "casting-presence",
    category: "Site Supervision",
    categoryBn: "সাইট ভিজিট ও তদারকি",
    question: "ছাদ ঢালাই বা ফাউন্ডেশনের সময় ইঞ্জিনিয়ারের উপস্থিতি কেন অপরিহার্য?",
    questionEn: "Why is civil engineer supervision critical during roof casting and foundation pouring?",
    answer:
      "ঢালাইয়ের সময় করা একটি মাত্র ছোট ভুল (যেমন রড বাঁকা হওয়া, ক্লিয়ার কভার না থাকা বা অতিরিক্ত পানি মেশানো) সারা জীবনের জন্য ভবনে ফাটল বা ড্যাম তৈরির কারণ হয়। ঢালাই একবার হয়ে গেলে ভেতরের ত্রুটি চোখে দেখা যায় না।\n\n" +
      "তদারকিতে ঢালাই হলে ডিজাইন অনুযায়ী কাজ হচ্ছে কিনা যাচাই করা যায় এবং ভুল ধরা পড়লে তখনই সংশোধন করা সম্ভব হয়।",
    answerEn:
      "A single small mistake during casting (such as bent reinforcement, missing clear cover, or excess water mixed in) can cause cracks or damp in the building for life. Once casting is done, internal defects cannot be seen.\n\n" +
      "With supervised casting, whether the work follows the design can be verified, and if a mistake is caught it can be corrected right then.",
    tagsEn: ["roof casting", "foundation", "quality control", "engineer"],
    tags: ["ছাদ ঢালাই", "ফাউন্ডেশন", "মান নিয়ন্ত্রণ", "ইঞ্জিনিয়ার"],
  },

  // ─── 6. Working Process & Methodology ───
  {
    id: "initial-consultation",
    category: "Process & Consultation",
    categoryBn: "কাজের প্রক্রিয়া ও পরামর্শ",
    question: "প্রাথমিক ড্রয়িং পরামর্শ কীভাবে নেব?",
    questionEn: "How do I get an initial drawing consultation?",
    answer:
      "ফোন বা WhatsApp-এ জমির মাপ ও প্রয়োজন জানান। কাজের ধরন অনুযায়ী পরবর্তী ধাপ ও খরচ আগে জানিয়ে দেওয়া হবে।",
    answerEn:
      "Share your land measurements and requirements by phone or WhatsApp. The next steps and cost will be told in advance according to the type of work.",
    tagsEn: ["consultation", "phone", "WhatsApp", "Hasmot Ali"],
    tags: ["পরামর্শ", "ফোন", "WhatsApp", "হাসমত আলী"],
  },
  {
    id: "delivery-timeline",
    category: "Process & Consultation",
    categoryBn: "কাজের প্রক্রিয়া ও পরামর্শ",
    question: "একটি পূর্ণাঙ্গ ড্রয়িং প্যাকেজ হাতে পেতে কতদিন সময় লাগে?",
    questionEn: "How long does a complete design package delivery take?",
    answer:
      "সময় নির্ভর করে প্রকল্পের আকার, প্রয়োজনীয় ড্রয়িংয়ের সংখ্যা ও সংশোধনের ওপর। কাজ শুরুর আগে আনুমানিক সময়সূচি আলোচনা করে জানিয়ে দেওয়া হয়।",
    answerEn:
      "Time depends on project size, the number of drawings required and revisions. An estimated schedule is discussed and told before work starts.",
    tagsEn: ["delivery", "time", "drawing package"],
    tags: ["ডেলিভারি", "সময়", "ড্রয়িং প্যাকেজ"],
  },
  {
    id: "payment-milestones",
    category: "Process & Consultation",
    categoryBn: "কাজের প্রক্রিয়া ও পরামর্শ",
    question: "পেমেন্ট কীভাবে পরিশোধ করতে হয়? কিস্তির সুবিধা আছে কি?",
    questionEn: "What are your payment terms and milestone installments?",
    answer:
      "সব ফি চুক্তিভিত্তিক এবং কাজের পরিধি ঠিক হওয়ার পর লিখিত কোটেশনে জানানো হয়।\n\n" +
      "কাজ শুরুর আগে অ্যাডভান্স পরিশোধ করতে হয়। বাকি টাকা লিখিত অ্যাগ্রিমেন্টে ঠিক করা ধাপ (milestone) অনুযায়ী চূড়ান্ত ডেলিভারি পর্যন্ত পরিশোধ করা হয়। পেমেন্ট বিকাশ ও নগদে নেওয়া হয়।",
    answerEn:
      "All fees are contractual and are stated in a written quotation after the scope of work is fixed.\n\n" +
      "An advance must be paid before work starts. The remaining amount is paid by the stages (milestones) fixed in the written agreement, up to final delivery. Payment is taken via bKash and Nagad.",
    tagsEn: ["payment", "installment", "booking", "transparency"],
    tags: ["পেমেন্ট", "কিস্তি", "বুকিং", "স্বচ্ছতা"],
  },
];

const CATEGORIES = [
  { id: "all", labelEn: "All Questions", labelBn: "সবগুলো প্রশ্ন", icon: Sparkles },
  { id: "Plan Approval & Legal", labelEn: "Plan Approval", labelBn: "প্ল্যান অনুমোদন ও আইন", icon: FileText },
  { id: "Design & Structural", labelEn: "Design & Structural", labelBn: "ডিজাইন ও স্ট্রাকচারাল", icon: Building2 },
  { id: "Soil Test & Foundation", labelEn: "Soil & Foundation", labelBn: "সয়েল টেস্ট ও ফাউন্ডেশন", icon: Layers },
  { id: "Cost & BOQ", labelEn: "Cost & BOQ", labelBn: "বাজেট ও খরচ হিসাব", icon: Calculator },
  { id: "Site Supervision", labelEn: "Site Supervision", labelBn: "সাইট ভিজিট ও ঢালাই", icon: HardHat },
  { id: "Process & Consultation", labelEn: "Process & Timeline", labelBn: "প্রক্রিয়া ও পরামর্শ", icon: Clock },
];

const QUICK_CHIPS = [
  { label: "প্ল্যান অনুমোদন", labelEn: "Plan approval", query: "অনুমোদন", queryEn: "approval" },
  { label: "কাগজপত্র", labelEn: "Documents", query: "কাগজপত্র", queryEn: "documents" },
  { label: "সয়েল টেস্ট", labelEn: "Soil test", query: "সয়েল টেস্ট", queryEn: "soil test" },
  { label: "নির্মাণ খরচ (BOQ)", labelEn: "Construction cost (BOQ)", query: "খরচ", queryEn: "cost" },
  { label: "3D ডিজাইন", labelEn: "3D design", query: "3D", queryEn: "3D" },
  { label: "ছাদ ঢালাই", labelEn: "Roof casting", query: "ঢালাই", queryEn: "casting" },
  { label: "BNBC কোড", labelEn: "BNBC code", query: "BNBC", queryEn: "BNBC" },
];

export default function FaqPage() {
  const { locale, tr } = useLanguage();
  const [faqs, setFaqs] = useState(DEFAULT_FAQS);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set([DEFAULT_FAQS[0].id]));
  const [openAll, setOpenAll] = useState(false);

  // Fetch admin-published FAQs from DB and merge ahead of the defaults.
  useEffect(() => {
    fetch("/api/faqs")
      .then((res) => res.json())
      .then((json) => {
        if (json && Array.isArray(json.faqs) && json.faqs.length > 0) {
          const dynamicItems: typeof DEFAULT_FAQS = [];
          json.faqs.forEach(
            (group: {
              category: string;
              items: Array<{ _id: string; question: string; answer: string; category?: string }>;
            }) => {
              if (Array.isArray(group.items)) {
                group.items.forEach((item) => {
                  dynamicItems.push({
                    id: item._id,
                    category: group.category || "General",
                    categoryBn: group.category || "সাধারণ",
                    question: item.question,
                    questionEn: item.question,
                    answer: item.answer,
                    answerEn: item.answer,
                    tagsEn: [group.category || "General"],
                    tags: [group.category || "General"],
                  });
                });
              }
            }
          );
          if (dynamicItems.length > 0) {
            const seen = new Set(dynamicItems.map((f) => f.question.trim().toLowerCase()));
            setFaqs([
              ...dynamicItems,
              ...DEFAULT_FAQS.filter((f) => !seen.has(f.question.trim().toLowerCase())),
            ]);
          }
        }
      })
      .catch(() => {
        // Fall back to the default FAQs.
      });
  }, []);

  // Known categories plus any extra category coming from the DB, so
  // admin-published questions stay reachable through the filter.
  const categories = useMemo(() => {
    const known = new Set(CATEGORIES.map((c) => c.id.toLowerCase()));
    const extra: typeof CATEGORIES = [];
    faqs.forEach((f) => {
      if (!known.has(f.category.toLowerCase())) {
        known.add(f.category.toLowerCase());
        extra.push({ id: f.category, labelEn: f.category, labelBn: f.categoryBn || f.category, icon: HelpCircle });
      }
    });
    return [...CATEGORIES, ...extra];
  }, [faqs]);

  const filteredFaqs = useMemo(() => {
    return faqs.filter((item) => {
      const matchCategory =
        activeCategory === "all" || item.category.toLowerCase() === activeCategory.toLowerCase();
      if (!search.trim()) return matchCategory;
      const q = search.toLowerCase();
      const matchSearch =
        item.question.toLowerCase().includes(q) ||
        (item.questionEn && item.questionEn.toLowerCase().includes(q)) ||
        item.answer.toLowerCase().includes(q) ||
        (item.answerEn && item.answerEn.toLowerCase().includes(q)) ||
        (item.tagsEn && item.tagsEn.some((tag) => tag.toLowerCase().includes(q))) ||
        item.category.toLowerCase().includes(q) ||
        (item.categoryBn && item.categoryBn.toLowerCase().includes(q)) ||
        (item.tags && item.tags.some((tag) => tag.toLowerCase().includes(q)));
      return matchCategory && matchSearch;
    });
  }, [faqs, activeCategory, search]);

  const getCategoryCount = (catId: string) =>
    catId === "all"
      ? faqs.length
      : faqs.filter((f) => f.category.toLowerCase() === catId.toLowerCase()).length;

  const toggleItem = (id: string) => {
    if (openAll) {
      setOpenAll(false);
      setOpenIds(new Set());
      return;
    }
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const waUrl = (text: string) =>
    `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  const telHref = `tel:+88${SITE_CONFIG.phone.replace(/\D/g, "")}`;
  const activeCat = categories.find(
    (c) => c.id.toLowerCase() === activeCategory.toLowerCase()
  );
  const activeLabel =
    activeCategory === "all"
      ? tr("All questions", "সব প্রশ্ন")
      : (locale === "bn" ? activeCat?.labelBn : activeCat?.labelEn) ?? activeCategory;

  return (
    <div className="min-h-screen bg-[#eef2f8]">
      <SEOHead
        title={tr("FAQ", "সাধারণ জিজ্ঞাসা")}
        description={tr(
          "Essential questions and answers on building plan approval, design, soil test, BOQ and site supervision. HF Design & Engineering Solutions.",
          "ভবন নির্মাণের প্ল্যান অনুমোদন, ডিজাইন, সয়েল টেস্ট, BOQ ও সাইট তদারকি সংক্রান্ত প্রয়োজনীয় প্রশ্নোত্তর। HF Design & Engineering Solutions।"
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: DEFAULT_FAQS.slice(0, 10).map((f) => ({
              "@type": "Question",
              name: locale === "bn" ? f.question : f.questionEn || f.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: (locale === "bn" ? f.answer : f.answerEn || f.answer).replace(/\n+/g, " "),
              },
            })),
          }),
        }}
      />

      {/* Hero + search */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 py-10 text-center sm:px-6 sm:py-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/15 px-3 py-1 text-xs font-bold text-accent">
            <HelpCircle className="h-3.5 w-3.5" /> {tr("FAQ", "সাধারণ জিজ্ঞাসা")}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            {tr("Clear answers to", "আপনার প্রশ্নের")}{" "}
            <span className="text-accent">{tr("your questions", "স্পষ্ট")}</span>
            {tr("", " উত্তর")}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
            {tr(
              "Answers to the most-asked questions on approval, design, soil test, cost and work process, all in one place.",
              "অনুমোদন, ডিজাইন, সয়েল টেস্ট, খরচ ও কাজের প্রক্রিয়া নিয়ে সবচেয়ে বেশি জিজ্ঞাসা করা প্রশ্নগুলোর উত্তর এক জায়গায়।"
            )}
          </p>

          <div className="relative mx-auto mt-6 max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tr(
                "Search by question or topic... (e.g. soil test, cost)",
                "প্রশ্ন বা বিষয় লিখে খুঁজুন... (যেমন: সয়েল টেস্ট, খরচ)"
              )}
              aria-label={tr("Search FAQs", "FAQ খুঁজুন")}
              className="h-12 w-full rounded-2xl border-2 border-white/20 bg-white pl-12 pr-11 text-[15px] text-foreground shadow-lg outline-none placeholder:text-muted-foreground focus:border-accent"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label={tr("Clear search", "অনুসন্ধান মুছুন")}
                className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-muted text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-semibold text-primary-foreground/70">{tr("Popular:", "জনপ্রিয়:")}</span>
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => setSearch(locale === "bn" ? chip.query : chip.queryEn)}
                className={`min-h-9 rounded-full border px-3.5 text-[13px] font-semibold transition-colors ${
                  search === (locale === "bn" ? chip.query : chip.queryEn)
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-white/25 bg-white/10 text-primary-foreground hover:bg-white/20"
                }`}
              >
                {locale === "bn" ? chip.label : chip.labelEn}
              </button>
            ))}
          </div>

          <p className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-1 text-[13px] font-semibold text-primary-foreground/85">
            <span>
              <strong className="text-accent">{faqs.length}</strong>
              {tr(" questions", "টি প্রশ্ন")}
            </span>
            <span>
              <strong className="text-accent">{categories.length - 1}</strong>
              {tr(" categories", "টি বিভাগ")}
            </span>
            <span>
              {tr("First consultation", "প্রথম পরামর্শ")}{" "}
              <strong className="text-accent">{tr("free", "ফ্রি")}</strong>
            </span>
          </p>
        </div>
      </section>

      {/* Category rail / chips + accordion */}
      <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[270px_1fr] lg:py-8">
        <aside className="space-y-4 lg:sticky lg:top-24">
          <nav aria-label={tr("FAQ categories", "FAQ বিভাগ")} className="lg:rounded-2xl lg:border lg:border-border lg:bg-card lg:p-3 lg:shadow-sm">
            <h2 className="mb-2 hidden px-2 text-xs font-bold uppercase tracking-wide text-muted-foreground lg:block">
              {tr("Browse by category", "বিভাগ অনুযায়ী দেখুন")}
            </h2>
            <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory.toLowerCase() === cat.id.toLowerCase();
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    aria-pressed={isActive}
                    className={`flex min-h-10 max-w-full items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-left text-[13px] font-semibold transition-colors lg:w-full lg:items-start lg:rounded-xl lg:border-0 lg:px-3 lg:py-2.5 lg:text-[13px] ${
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground/80 hover:bg-muted/60"
                    }`}
                  >
                    <span
                      className={`hidden h-7 w-7 shrink-0 place-items-center rounded-lg lg:grid ${
                        isActive ? "bg-accent/25 text-accent" : "bg-muted text-primary"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1 leading-snug break-words">
                      {locale === "bn" ? cat.labelBn : cat.labelEn}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        isActive ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {getCategoryCount(cat.id)}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="hidden rounded-2xl bg-primary p-5 text-primary-foreground shadow-sm lg:block">
            <h3 className="font-heading text-base font-bold">{tr("Can't find your answer?", "উত্তর খুঁজে পাচ্ছেন না?")}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-primary-foreground/85">
              {tr(
                "Discuss your land and plan directly. The first consultation is free, with no obligation.",
                "আপনার জমি ও পরিকল্পনা নিয়ে সরাসরি আলোচনা করুন। প্রথম পরামর্শ ফ্রি, কোনো বাধ্যবাধকতা নেই।"
              )}
            </p>
            <div className="mt-4 space-y-2">
              <a
                href={telHref}
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-bold text-accent-foreground hover:bg-accent/90"
              >
                <Phone className="h-4 w-4" /> {tr("Call now", "কল করুন")}
              </a>
              <a
                href={waUrl(
                  tr(
                    "Assalamu alaikum, I would like a free consultation.",
                    "আসসালামু আলাইকুম, ফ্রি পরামর্শ নিতে চাই।"
                  )
                )}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-bold text-white hover:bg-[#20bd5a]"
              >
                <MessageCircle className="h-4 w-4" /> {tr("Message on WhatsApp", "WhatsApp করুন")}
              </a>
            </div>
            <p className="mt-3 text-center font-mono text-[13px] text-primary-foreground/85">
              {SITE_CONFIG.phone} · {SITE_CONFIG.phoneSecondary}
            </p>
          </div>
        </aside>

        <section>
          <div className="mb-3 flex items-center gap-3 px-1">
            <h2 className="font-heading text-lg font-bold">{activeLabel}</h2>
            <span className="text-[13px] font-semibold text-muted-foreground">
              {filteredFaqs.length}
              {tr(" questions", "টি প্রশ্ন")}
            </span>
            {filteredFaqs.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setOpenAll((v) => !v);
                  setOpenIds(new Set());
                }}
                className="ml-auto min-h-9 px-2 text-[13px] font-bold text-primary hover:text-accent"
              >
                {openAll ? tr("Close all", "সব বন্ধ করুন") : tr("Open all", "সব খুলুন")}
              </button>
            )}
          </div>

          {search && (
            <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2.5 text-[13px]">
              <span>
                “<strong>{search}</strong>” — {filteredFaqs.length}
                {tr(" results", "টি ফলাফল")}
              </span>
              <button
                type="button"
                onClick={() => setSearch("")}
                className="min-h-8 shrink-0 font-bold text-primary hover:underline"
              >
                {tr("Clear filter", "ফিল্টার মুছুন")}
              </button>
            </div>
          )}

          {filteredFaqs.length > 0 ? (
            <div className="space-y-2.5">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openAll || openIds.has(faq.id);
                return (
                  <div
                    key={faq.id}
                    className={`overflow-hidden rounded-2xl border bg-card shadow-sm transition-colors ${
                      isOpen ? "border-accent/70" : "border-border"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(faq.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-14 w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-muted/40 sm:px-5"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/15 text-[13px] font-black text-accent-foreground">
                        {idx + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                          {locale === "bn" ? faq.categoryBn || faq.category : faq.category}
                        </span>
                        <span className="block font-heading text-[15px] font-bold leading-snug sm:text-base">
                          {locale === "bn" ? faq.question : faq.questionEn || faq.question}
                        </span>
                      </span>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform ${
                          isOpen ? "rotate-180 bg-accent text-accent-foreground" : "bg-muted text-primary"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-border/60 px-4 py-4 sm:pl-[60px] sm:pr-5">
                        <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                          {locale === "bn" ? faq.answer : faq.answerEn || faq.answer}
                        </p>
                        <a
                          href={waUrl(
                            tr(
                              `Assalamu alaikum, I want to know about this: ${faq.questionEn || faq.question}`,
                              `আসসালামু আলাইকুম, এই বিষয়ে জানতে চাই: ${faq.question}`
                            )
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-flex min-h-9 items-center gap-1.5 text-[13px] font-bold text-emerald-700 hover:underline dark:text-emerald-400"
                        >
                          <MessageCircle className="h-4 w-4" /> {tr("Ask about this", "এই বিষয়ে জিজ্ঞাসা করুন")}
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-border bg-card px-6 py-12 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent">
                <Search className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold">{tr("No matching questions", "কোনো প্রশ্ন মিললো না")}</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                {tr(
                  `Nothing found for “${search}”. Try another word, or ask directly — the first consultation is free.`,
                  `“${search}” দিয়ে কিছু পাওয়া যায়নি। অন্য শব্দে খুঁজুন, অথবা সরাসরি জিজ্ঞাসা করুন — প্রথম পরামর্শ ফ্রি।`
                )}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("all");
                  }}
                  className="min-h-11 rounded-xl border border-border bg-card px-5 text-sm font-bold hover:bg-muted/60"
                >
                  {tr("Show all questions", "সব প্রশ্ন দেখুন")}
                </button>
                <a
                  href={waUrl(
                    tr(
                      `Assalamu alaikum, I want to know about this: ${search}`,
                      `আসসালামু আলাইকুম, আমি এই বিষয়ে জানতে চাই: ${search}`
                    )
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-bold text-white hover:bg-[#20bd5a]"
                >
                  <MessageCircle className="h-4 w-4" /> {tr("Ask on WhatsApp", "WhatsApp-এ জিজ্ঞাসা করুন")}
                </a>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/25 blur-3xl" />
          <div className="relative flex flex-wrap items-center gap-6">
            <div className="min-w-[240px] flex-1">
              <h2 className="font-heading text-2xl font-extrabold leading-tight">
                {tr("Want to know more?", "আরও কিছু জানতে চান?")}{" "}
                <span className="text-accent">{tr("Get a free consultation", "ফ্রি পরামর্শ নিন")}</span>
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-primary-foreground/85">
                {tr(
                  "Discuss your land documents, sketch or plan. Work fees are contractual — stated in advance in a written quotation according to the scope.",
                  "জমির কাগজপত্র, স্কেচ বা পরিকল্পনা নিয়ে আলোচনা করুন। কাজের ফি চুক্তিভিত্তিক — পরিধি অনুযায়ী লিখিত কোটেশনে আগেই জানিয়ে দেওয়া হয়।"
                )}
              </p>
              <p className="mt-3 text-xs text-primary-foreground/70">
                {tr(
                  "The final approval decision rests with the concerned authority.",
                  "অনুমোদনের চূড়ান্ত সিদ্ধান্ত সংশ্লিষ্ট কর্তৃপক্ষের।"
                )}
              </p>
            </div>
            <div className="w-full space-y-2 sm:w-64">
              <Link
                href="/sketch-upload"
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-bold text-accent-foreground hover:bg-accent/90"
              >
                <PenLine className="h-4 w-4" /> {tr("Send a sketch", "স্কেচ পাঠান")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/cost-estimator"
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/30 px-4 text-sm font-bold hover:bg-white/10"
              >
                <Calculator className="h-4 w-4" /> {tr("Get a construction cost idea", "নির্মাণ খরচের ধারণা নিন")}
              </Link>
              <p className="text-center font-mono text-[13px] text-primary-foreground/85">
                {SITE_CONFIG.phone} · {SITE_CONFIG.phoneSecondary}
              </p>
            </div>
          </div>
        </div>
      </section>
      <InternalLinkSection title="Related services, guides & calculators" titleBn="সম্পর্কিত সেবা, গাইড ও ক্যালকুলেটর" links={FAQ_LINKS} />
    </div>
  );
}
