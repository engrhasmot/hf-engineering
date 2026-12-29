"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import PageTransitionLoader from "@/components/shared/PageTransitionLoader";
import { Suspense, useEffect, useState } from "react";

const FloatingWhatsApp = dynamic(() => import("@/components/shared/FloatingWhatsApp"), { ssr: false });
const ChatBot = dynamic(() => import("@/components/shared/ChatBot"), { ssr: false });
const AnalyticsTracker = dynamic(() => import("@/components/shared/AnalyticsTracker"), { ssr: false });

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  // Chat + analytics are not needed for first paint; mount them when the
  // browser is idle so they never compete with hero/LCP rendering on
  // throttled mobile connections.
  const [deferredReady, setDeferredReady] = useState(false);
  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(() => setDeferredReady(true), { timeout: 3500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setDeferredReady(true), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Suspense fallback={null}>
        <PageTransitionLoader />
      </Suspense>
      <Navbar />
      <div className="flex flex-col min-h-screen pt-[106px] lg:pt-[100px]">
        {children}
      </div>
      <Footer />
      {/* Spacer so mobile bottom nav never covers footer content */}
      <div aria-hidden="true" className="lg:hidden" style={{ height: "calc(4.25rem + env(safe-area-inset-bottom, 0px))" }} />
      <FloatingWhatsApp />
      {deferredReady && (
        <>
          <ChatBot />
          <AnalyticsTracker />
        </>
      )}
    </>
  );
}
