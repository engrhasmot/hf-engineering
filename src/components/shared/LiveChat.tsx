"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useLanguage, type Locale } from "@/context/LanguageContext";

interface ChatMessage {
  role: "bot" | "user";
  text: string;
}

const BOT_REPLIES: Record<string, { en: string; bn: string }> = {
  "hello": { en: "Hello! Welcome to HF Design & Engineering Solutions. How can I help you today?", bn: "হ্যালো! এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনসে স্বাগতম। আজ আপনাকে কীভাবে সাহায্য করতে পারি?" },
  "হ্যালো": { en: "Hello! Welcome to HF Design & Engineering Solutions. How can I help you today?", bn: "হ্যালো! এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনসে স্বাগতম। আজ আপনাকে কীভাবে সাহায্য করতে পারি?" },
  "hi": { en: "Hi there! How can we assist you with your construction or engineering needs?", bn: "হাই! আপনার নির্মাণ বা ইঞ্জিনিয়ারিং সংক্রান্ত প্রয়োজনে আমরা কীভাবে সহায়তা করতে পারি?" },
  "cost": { en: "For a preliminary construction budget, use our Cost Estimator at /cost-estimator. Design and other service fees are contractual, with a fixed quotation after scope is agreed and no hidden charges.", bn: "প্রাথমিক নির্মাণ বাজেটের জন্য /cost-estimator-এ আমাদের খরচ ক্যালকুলেটর ব্যবহার করুন। ডিজাইন ও অন্যান্য সেবার ফি চুক্তিভিত্তিক; কাজের পরিধি ঠিক হওয়ার পর নির্দিষ্ট কোটেশন দেওয়া হয় এবং কোনো গোপন খরচ নেই।" },
  "খরচ": { en: "For a preliminary construction budget, use our Cost Estimator at /cost-estimator. Design and other service fees are contractual, with a fixed quotation after scope is agreed and no hidden charges.", bn: "প্রাথমিক নির্মাণ বাজেটের জন্য /cost-estimator-এ আমাদের খরচ ক্যালকুলেটর ব্যবহার করুন। ডিজাইন ও অন্যান্য সেবার ফি চুক্তিভিত্তিক; কাজের পরিধি ঠিক হওয়ার পর নির্দিষ্ট কোটেশন দেওয়া হয় এবং কোনো গোপন খরচ নেই।" },
  "price": { en: "All service fees are contractual. After a free consultation and agreed scope, we give a fixed quotation with no hidden charges. An advance is paid before work begins.", bn: "সব সেবার ফি চুক্তিভিত্তিক। ফ্রি পরামর্শ ও কাজের পরিধি ঠিক হওয়ার পর আমরা নির্দিষ্ট কোটেশন দিই, কোনো গোপন খরচ ছাড়াই। কাজ শুরুর আগে অগ্রিম পরিশোধ করতে হয়।" },
  "দাম": { en: "All service fees are contractual. After a free consultation and agreed scope, we give a fixed quotation with no hidden charges. An advance is paid before work begins.", bn: "সব সেবার ফি চুক্তিভিত্তিক। ফ্রি পরামর্শ ও কাজের পরিধি ঠিক হওয়ার পর আমরা নির্দিষ্ট কোটেশন দিই, কোনো গোপন খরচ ছাড়াই। কাজ শুরুর আগে অগ্রিম পরিশোধ করতে হয়।" },
  "service": { en: "We offer: 2D Plans, 3D Exterior/Interior, Structural Design, BOQ Estimation, Plan Submission Support, and Site Supervision.", bn: "আমরা দিই: 2D প্ল্যান, 3D এক্সটেরিয়র/ইন্টেরিয়র, স্ট্রাকচারাল ডিজাইন, BOQ এস্টিমেশন, প্ল্যান জমা দেওয়ার সহায়তা এবং সাইট সুপারভিশন।" },
  "সেবা": { en: "We offer: 2D Plans, 3D Exterior/Interior, Structural Design, BOQ Estimation, Plan Submission Support, and Site Supervision.", bn: "আমরা দিই: 2D প্ল্যান, 3D এক্সটেরিয়র/ইন্টেরিয়র, স্ট্রাকচারাল ডিজাইন, BOQ এস্টিমেশন, প্ল্যান জমা দেওয়ার সহায়তা এবং সাইট সুপারভিশন।" },
  "contact": { en: "You can reach us at 01631-186218 or 01778-506500 or use hf-engineering.vercel.app/contact", bn: "আপনি 01631-186218 বা 01778-506500 নম্বরে আমাদের সঙ্গে যোগাযোগ করতে পারেন, অথবা hf-engineering.vercel.app/contact ব্যবহার করতে পারেন" },
  "যোগাযোগ": { en: "You can reach us at 01631-186218 or 01778-506500 or use hf-engineering.vercel.app/contact", bn: "আপনি 01631-186218 বা 01778-506500 নম্বরে আমাদের সঙ্গে যোগাযোগ করতে পারেন, অথবা hf-engineering.vercel.app/contact ব্যবহার করতে পারেন" },
  "phone": { en: "Call us: 01631-186218 or 01778-506500", bn: "আমাদের কল করুন: 01631-186218 বা 01778-506500" },
  "ফোন": { en: "Call us: 01631-186218 or 01778-506500", bn: "আমাদের কল করুন: 01631-186218 বা 01778-506500" },
  "track": { en: "To track your plan status, visit /track-plan and enter your File ID or phone number.", bn: "আপনার প্ল্যানের অবস্থা ট্র্যাক করতে /track-plan-এ যান এবং আপনার ফাইল আইডি বা ফোন নম্বর দিন।" },
  "ট্র্যাক": { en: "To track your plan status, visit /track-plan and enter your File ID or phone number.", bn: "আপনার প্ল্যানের অবস্থা ট্র্যাক করতে /track-plan-এ যান এবং আপনার ফাইল আইডি বা ফোন নম্বর দিন।" },
  "appointment": { en: "Book a free consultation at /book-appointment", bn: "/book-appointment-এ ফ্রি পরামর্শ বুক করুন" },
  "অ্যাপয়েন্টমেন্ট": { en: "Book a free consultation at /book-appointment", bn: "/book-appointment-এ ফ্রি পরামর্শ বুক করুন" },
  "team": { en: "We have a team of experienced engineers and architects. Visit /team to learn more.", bn: "আমাদের অভিজ্ঞ ইঞ্জিনিয়ার ও আর্কিটেক্টদের একটি দল রয়েছে। বিস্তারিত জানতে /team দেখুন।" },
  "টিম": { en: "We have a team of experienced engineers and architects. Visit /team to learn more.", bn: "আমাদের অভিজ্ঞ ইঞ্জিনিয়ার ও আর্কিটেক্টদের একটি দল রয়েছে। বিস্তারিত জানতে /team দেখুন।" },
  "bye": { en: "Thank you for reaching out! Feel free to message us anytime. Have a great day!", bn: "যোগাযোগ করার জন্য ধন্যবাদ! যেকোনো সময় আমাদের বার্তা পাঠাতে পারেন। আপনার দিনটি ভালো কাটুক!" },
  "বিদায়": { en: "Thank you for reaching out! Feel free to message us anytime. Have a great day!", bn: "যোগাযোগ করার জন্য ধন্যবাদ! যেকোনো সময় আমাদের বার্তা পাঠাতে পারেন। আপনার দিনটি ভালো কাটুক!" },
};

function getBotReply(msg: string, locale: Locale): string {
  const lower = msg.toLowerCase();
  for (const [key, reply] of Object.entries(BOT_REPLIES)) {
    if (lower.includes(key)) return locale === "bn" ? reply.bn : reply.en;
  }
  return locale === "bn"
    ? "আপনার বার্তার জন্য ধন্যবাদ। আমাদের দল শীঘ্রই আপনার সঙ্গে যোগাযোগ করবে। তাৎক্ষণিক সহায়তার জন্য অনুগ্রহ করে 01631-186218 বা 01778-506500 নম্বরে কল করুন।"
    : "Thank you for your message. Our team will get back to you shortly. For immediate assistance, please call 01631-186218 or 01778-506500.";
}

export default function LiveChat() {
  const { locale, tr } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);

    await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));

    const reply = getBotReply(userMsg, locale);
    setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    setLoading(false);
  };

  return (
    <>
      {/* Chat bubble button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-5 z-50 w-14 h-14 rounded-full bg-accent text-primary-foreground shadow-xl hover:bg-accent/90 transition-all duration-300 flex items-center justify-center hover:scale-110"
        aria-label={tr("Live Chat", "লাইভ চ্যাট")}
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-40 right-5 z-50 w-[360px] max-w-[calc(100vw-40px)] bg-background border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-accent text-primary-foreground px-5 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center p-1 shrink-0 overflow-hidden shadow-xs">
              <img src="/images/logo.png" alt={tr("HF Design & Engineering Solutions logo", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনসের লোগো")} className="w-full h-full object-contain" />
            </div>
            <div>
              <p className="font-bold text-sm">{tr("HF Design & Engineering Solutions", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস")}</p>
              <p className="text-xs text-primary-foreground/80">{tr("Typically replies in a few minutes", "সাধারণত কয়েক মিনিটের মধ্যে উত্তর দেওয়া হয়")}</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[350px] min-h-[250px]">
            <div className="flex justify-start">
              <div className="max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed bg-secondary text-foreground rounded-bl-md">
                {tr("👋 Welcome to HF Design & Engineering Solutions! How can we help you?", "👋 এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনসে স্বাগতম! আমরা আপনাকে কীভাবে সাহায্য করতে পারি?")}
              </div>
            </div>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-accent text-primary-foreground rounded-br-md"
                      : "bg-secondary text-foreground rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-secondary text-foreground px-4 py-2.5 rounded-2xl rounded-bl-md text-sm flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> {tr("Typing...", "লিখছে...")}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !loading) handleSend(); }}
              placeholder={tr("Type your message...", "আপনার বার্তা লিখুন...")}
              className="flex-1 h-10 text-sm"
            />
            <Button size="icon" className="h-10 w-10 shrink-0" onClick={handleSend} disabled={loading || !input.trim()} aria-label={tr("Send message", "বার্তা পাঠান")}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
