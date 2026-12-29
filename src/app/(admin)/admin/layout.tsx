"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, FolderKanban, FileText, LogOut, Loader2, Menu, Star, Users, HelpCircle, Inbox, BarChart3, ImageIcon, Newspaper, History, Globe, Banknote, Calculator, MapPin, ClipboardList, Settings, Receipt, Scroll, ClipboardCheck, Hammer, Compass, BellRing, FlaskConical, Package, Users2, KanbanSquare, HardHat, Ruler, Layers, Award, Megaphone, Scale, Crown, UserCheck, ChevronDown, Search, Bell, X, MoreHorizontal, CalendarRange } from "lucide-react";
import { useState, useEffect, useMemo, useRef } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

const allNavItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/for-hasu", label: "For Hasu", icon: Crown },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/admin/team", label: "Team", icon: Users },
  { href: "/admin/testimonials", label: "Testimonials", icon: Star },
  { href: "/admin/faqs", label: "FAQ", icon: HelpCircle },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/admin/quotations", label: "Quotations", icon: Calculator },
  { href: "/admin/material-calculator", label: "Material Estimator", icon: Hammer },
  { href: "/admin/cost-estimator-pro", label: "Cost Estimator Pro", icon: Calculator },
  { href: "/admin/agreements", label: "Agreements", icon: Scroll },
  { href: "/admin/inspections", label: "Inspections", icon: ClipboardCheck },
  { href: "/admin/site-visits", label: "Site Visits", icon: MapPin },
  { href: "/admin/work-orders", label: "Work Orders", icon: ClipboardList },
  { href: "/admin/plan-tracker", label: "Plan Tracker", icon: Compass },
  { href: "/admin/files", label: "Plan Files", icon: FileText },
  { href: "/admin/clients", label: "Clients", icon: UserCheck },
  { href: "/admin/payments", label: "Payments", icon: Banknote },
  { href: "/admin/expenses", label: "Expenses", icon: Receipt },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/activity-log", label: "Activity Log", icon: History },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  // --- Site & QC Tools ---
  { href: "/admin/payment-reminders", label: "Payment Reminders", icon: BellRing },
  { href: "/admin/casting-qc", label: "Casting QC", icon: FlaskConical },
  { href: "/admin/site-inventory", label: "Site Inventory", icon: Package },
  { href: "/admin/site-hazira", label: "Site Hazira", icon: Users2 },
  { href: "/admin/tasks", label: "Tasks", icon: KanbanSquare },
  { href: "/admin/contractors", label: "Contractors", icon: HardHat },
  { href: "/admin/pile-calculator", label: "Pile Calculator", icon: Ruler },
  { href: "/admin/soil-test", label: "Soil Test", icon: Layers },
  { href: "/admin/completion-certificate", label: "Certificates", icon: Award },
  { href: "/admin/notices", label: "Notice Board", icon: BellRing },
  { href: "/admin/broadcast", label: "Broadcast", icon: Megaphone },
  { href: "/admin/bid-analyzer", label: "Bid Analyzer", icon: Scale },
];

// Every item above appears in exactly one group (36 items, none lost).
const navGroups: { label: string; hrefs: string[] }[] = [
  { label: "Overview", hrefs: ["/admin/dashboard", "/admin/for-hasu", "/admin/analytics"] },
  { label: "Content", hrefs: ["/admin/projects", "/admin/blog", "/admin/media", "/admin/team", "/admin/testimonials", "/admin/faqs", "/admin/notices", "/admin/broadcast"] },
  { label: "Clients & Work", hrefs: ["/admin/inquiries", "/admin/clients", "/admin/quotations", "/admin/agreements", "/admin/inspections", "/admin/site-visits", "/admin/work-orders", "/admin/plan-tracker", "/admin/files", "/admin/contractors", "/admin/tasks", "/admin/completion-certificate"] },
  { label: "Money", hrefs: ["/admin/payments", "/admin/expenses", "/admin/payment-reminders"] },
  { label: "Tools", hrefs: ["/admin/material-calculator", "/admin/cost-estimator-pro", "/admin/casting-qc", "/admin/site-inventory", "/admin/site-hazira", "/admin/pile-calculator", "/admin/soil-test", "/admin/bid-analyzer"] },
  { label: "System", hrefs: ["/admin/settings", "/admin/activity-log"] },
];

const allowedHrefsByRole: Record<string, string[]> = {
  admin: allNavItems.map((i) => i.href),
  editor: [
    "/admin/dashboard",
    "/admin/for-hasu",
    "/admin/projects",
    "/admin/blog",
    "/admin/team",
    "/admin/testimonials",
    "/admin/faqs",
    "/admin/material-calculator",
    "/admin/plan-tracker",
    "/admin/files",
    "/admin/clients",
    "/admin/media",
    "/admin/analytics",
    "/admin/casting-qc",
    "/admin/site-inventory",
    "/admin/site-hazira",
    "/admin/tasks",
    "/admin/contractors",
    "/admin/pile-calculator",
    "/admin/soil-test",
    "/admin/completion-certificate",
    "/admin/notices",
    "/admin/broadcast",
    "/admin/bid-analyzer",
  ],
};

const COUNT_LABELS: Record<string, string> = {
  "/admin/inquiries": "New inquiries",
  "/admin/site-visits": "Pending site visits",
  "/admin/work-orders": "Pending work orders",
  "/admin/testimonials": "Pending testimonials",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [navSearch, setNavSearch] = useState("");
  const [jumpSearch, setJumpSearch] = useState("");
  const [jumpOpen, setJumpOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const jumpRef = useRef<HTMLDivElement>(null);
  const bellRef = useRef<HTMLDivElement>(null);

  const isLogin = pathname === "/admin/login";

  useEffect(() => {
    try {
      const saved = localStorage.getItem("hf-admin-nav-collapsed");
      if (saved) setCollapsed(JSON.parse(saved));
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    if (isLogin) return;
    fetch("/api/admin/me")
      .then(async (res) => {
        if (res.status === 401) { router.replace("/admin/login"); return null; }
        return res.ok ? res.json() : null;
      })
      .then((data) => {
        if (data?.role) setUserRole(data.role);
        if (data?.email) setUserEmail(data.email);
      })
      .catch(() => {});

    const fetchCounts = () => {
      fetch("/api/admin/counts")
        .then((res) => {
          if (res.status === 401) { router.replace("/admin/login"); return null; }
          return res.ok ? res.json() : null;
        })
        .then((data) => { if (data?.counts) setCounts(data.counts); })
        .catch(() => {});
    };
    fetchCounts();
    const interval = setInterval(() => { if (!document.hidden) fetchCounts(); }, 30000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLogin]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (jumpRef.current && !jumpRef.current.contains(e.target as Node)) setJumpOpen(false);
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) setBellOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const allowedItems = useMemo(
    () => (userRole ? allNavItems.filter((item) => allowedHrefsByRole[userRole]?.includes(item.href)) : []),
    [userRole]
  );
  const byHref = useMemo(() => new Map(allowedItems.map((i) => [i.href, i])), [allowedItems]);
  const searching = navSearch.trim().length > 0;
  const visibleGroups = navGroups
    .map((g) => ({
      label: g.label,
      items: g.hrefs
        .map((h) => byHref.get(h))
        .filter(Boolean)
        .filter((i) => i!.label.toLowerCase().includes(navSearch.trim().toLowerCase())) as typeof allNavItems,
    }))
    .filter((g) => g.items.length > 0);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const activeItem = [...allowedItems].sort((a, b) => b.href.length - a.href.length).find((i) => isActive(i.href));
  const pageTitle = activeItem?.label ?? "Admin";
  const pendingTotal = Object.values(counts).reduce((s, n) => s + (n || 0), 0);
  const jumpResults = jumpSearch.trim()
    ? allowedItems.filter((i) => i.label.toLowerCase().includes(jumpSearch.trim().toLowerCase())).slice(0, 8)
    : [];

  const toggleGroup = (label: string) => {
    setCollapsed((prev) => {
      const next = { ...prev, [label]: !prev[label] };
      try { localStorage.setItem("hf-admin-nav-collapsed", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  if (isLogin) {
    return <>{children}<Toaster position="bottom-right" /></>;
  }

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("Logged out successfully");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast.error("Failed to logout");
    } finally {
      setLoggingOut(false);
    }
  };

  const bottomItems = [
    byHref.get("/admin/dashboard"),
    byHref.get("/admin/projects"),
    byHref.get("/admin/site-visits") ?? byHref.get("/admin/blog"),
  ].filter(Boolean) as typeof allNavItems;

  return (
    <div id="admin-layout-root" className="flex h-screen overflow-hidden bg-[#F8FAFC] print:h-auto print:overflow-visible print:bg-white print:block">
      {/* Sidebar / mobile drawer */}
      <aside
        id="admin-sidebar"
        className={`fixed md:static inset-y-0 left-0 z-40 w-64 shrink-0 bg-gradient-to-b from-[#0B2A4A] to-[#08203A] text-white transform transition-transform duration-200 ease-in-out flex flex-col print:hidden no-print print-hide ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="px-4 py-3.5 border-b border-white/10 flex items-center gap-3">
          <Image src="/images/logo.png" alt="HF Design & Engineering Solutions" width={44} height={44} className="h-10 w-10 object-contain shrink-0 rounded-lg bg-white/95 p-0.5" />
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-xs font-black tracking-tight leading-tight truncate">HF Design &amp; Engineering</span>
            <span className="text-[10px] text-[#F2A900] uppercase tracking-widest font-bold">Admin Portal</span>
          </div>
          <button type="button" aria-label="Close menu" onClick={() => setSidebarOpen(false)} className="md:hidden p-1.5 rounded-md hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-3 pt-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-white/50" />
            <input value={navSearch} onChange={(e) => setNavSearch(e.target.value)} placeholder="Search menu…"
              aria-label="Search admin menu"
              className="w-full rounded-lg border border-white/15 bg-white/10 pl-8 pr-3 py-2 text-sm text-white placeholder:text-white/50 outline-none focus:border-[#F2A900]/70 focus:bg-white/15" />
          </div>
        </div>

        <nav className="flex-1 px-3 py-3 overflow-y-auto" aria-label="Admin">
          {visibleGroups.length === 0 && (
            <p className="px-2 py-6 text-sm text-white/60 text-center">{userRole ? "No menu matches." : "Loading menu…"}</p>
          )}
          {visibleGroups.map((group) => {
            const groupActive = group.items.some((i) => isActive(i.href));
            const open = searching || groupActive || !collapsed[group.label];
            return (
              <div key={group.label} className="mb-1.5">
                <button type="button" onClick={() => toggleGroup(group.label)} aria-expanded={open}
                  className="w-full flex items-center justify-between px-2 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/50 hover:text-white/80">
                  <span>{group.label}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? "" : "-rotate-90"}`} />
                </button>
                {open && (
                  <div className="space-y-0.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = isActive(item.href);
                      const count = counts[item.href];
                      return (
                        <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                            active
                              ? "bg-[#F2A900] text-[#0B2A4A] font-bold shadow-sm"
                              : "text-white/75 hover:bg-white/10 hover:text-white"
                          }`}>
                          <Icon className="w-[18px] h-[18px] shrink-0" />
                          <span className="flex-1 truncate">{item.label}</span>
                          {count !== undefined && count > 0 && (
                            <span className={`inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold leading-none rounded-full ${active ? "bg-[#0B2A4A] text-white" : "bg-red-500 text-white"}`}>
                              {count > 99 ? "99+" : count}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-0.5">
          <Link href="/" className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-white/75 hover:bg-white/10 hover:text-white transition-colors">
            <Globe className="w-[18px] h-[18px]" /> Visit Website
          </Link>
          <button type="button" onClick={handleLogout} disabled={loggingOut}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-white/75 hover:bg-red-500/15 hover:text-red-200 transition-colors disabled:opacity-60">
            {loggingOut ? <Loader2 className="w-[18px] h-[18px] animate-spin" /> : <LogOut className="w-[18px] h-[18px]" />}
            Logout
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 md:hidden print:hidden no-print print-hide" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0 print:block">
        <header className="sticky top-0 z-20 h-14 shrink-0 bg-white/95 backdrop-blur border-b border-[#E2E8F0] flex items-center gap-2 px-3 md:px-5 print:hidden no-print print-hide">
          <button type="button" aria-label="Open menu" onClick={() => setSidebarOpen(true)} className="md:hidden p-2 rounded-lg hover:bg-slate-100">
            <Menu className="w-5 h-5 text-[#0B2A4A]" />
          </button>
          <h2 className="text-base md:text-lg font-bold text-[#0B2A4A] truncate">{pageTitle}</h2>

          <div ref={jumpRef} className="relative hidden sm:block ml-3 w-56 lg:w-72">
            <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={jumpSearch}
              onChange={(e) => { setJumpSearch(e.target.value); setJumpOpen(true); }}
              onFocus={() => setJumpOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && jumpResults[0]) { router.push(jumpResults[0].href); setJumpSearch(""); setJumpOpen(false); }
                if (e.key === "Escape") setJumpOpen(false);
              }}
              placeholder="Quick jump to page…" aria-label="Quick jump to admin page"
              className="w-full rounded-lg border border-[#E2E8F0] bg-slate-50 pl-8 pr-3 py-1.5 text-sm outline-none focus:border-[#F2A900] focus:bg-white" />
            {jumpOpen && jumpSearch.trim() && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[#E2E8F0] rounded-xl shadow-lg overflow-hidden z-30">
                {jumpResults.length === 0 ? (
                  <p className="px-3 py-2.5 text-sm text-slate-500">No page matches.</p>
                ) : jumpResults.map((i) => (
                  <button key={i.href} type="button"
                    onClick={() => { router.push(i.href); setJumpSearch(""); setJumpOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-left hover:bg-amber-50">
                    <i.icon className="w-4 h-4 text-[#0B2A4A]" /> {i.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex-1" />

          <div ref={bellRef} className="relative">
            <button type="button" aria-label={`Pending items: ${pendingTotal}`} onClick={() => setBellOpen((v) => !v)}
              className="relative p-2 rounded-lg hover:bg-slate-100">
              <Bell className="w-5 h-5 text-[#0B2A4A]" />
              {pendingTotal > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {pendingTotal > 99 ? "99+" : pendingTotal}
                </span>
              )}
            </button>
            {bellOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-64 bg-white border border-[#E2E8F0] rounded-xl shadow-lg overflow-hidden z-30">
                <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">Pending</p>
                {Object.keys(COUNT_LABELS).filter((h) => byHref.has(h)).map((h) => (
                  <Link key={h} href={h} onClick={() => setBellOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 text-sm hover:bg-amber-50">
                    <span>{COUNT_LABELS[h]}</span>
                    <span className={`px-1.5 py-0.5 rounded-full text-[11px] font-bold ${(counts[h] || 0) > 0 ? "bg-red-500 text-white" : "bg-slate-100 text-slate-500"}`}>{counts[h] || 0}</span>
                  </Link>
                ))}
                {Object.keys(COUNT_LABELS).every((h) => !byHref.has(h)) && (
                  <p className="px-3 py-3 text-sm text-slate-500">Nothing pending.</p>
                )}
              </div>
            )}
          </div>

          <Link href="/" className="hidden md:inline-flex items-center h-8 px-3 rounded-lg border border-[#0B2A4A]/25 text-sm font-semibold text-[#0B2A4A] hover:bg-[#0B2A4A] hover:text-white transition-colors">
            <Globe className="w-4 h-4 mr-1.5" /> View Site
          </Link>

          <div className="flex items-center gap-2 pl-1">
            <span className="w-8 h-8 rounded-full bg-[#0B2A4A] text-[#F2A900] font-bold text-sm flex items-center justify-center uppercase">
              {(userEmail || userRole || "A").charAt(0)}
            </span>
            <span className="hidden lg:flex flex-col leading-tight max-w-[160px]">
              <span className="text-xs font-semibold text-[#0B2A4A] truncate">{userEmail || "Admin"}</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-500">{userRole || ""}</span>
            </span>
          </div>
        </header>

        <main id="admin-main-content" className="flex-1 overflow-y-auto relative print:overflow-visible print:bg-white print:p-0 print:m-0 print:w-full print:block">
          <div className="p-4 md:p-6 pb-24 md:pb-6 max-w-7xl mx-auto print:p-0 print:m-0 print:max-w-none">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav aria-label="Admin quick navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E2E8F0] grid grid-cols-4 print:hidden no-print print-hide"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        {bottomItems.map((item) => {
          const Icon = item.href === "/admin/site-visits" ? CalendarRange : item.icon;
          const active = isActive(item.href);
          const label = item.href === "/admin/site-visits" ? "Bookings" : item.label;
          return (
            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${active ? "text-[#B97E00]" : "text-slate-500"}`}>
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
        <button type="button" onClick={() => setSidebarOpen(true)}
          className="flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-slate-500">
          <MoreHorizontal className="w-5 h-5" />
          More
        </button>
      </nav>

      <div className="print:hidden no-print print-hide">
        <Toaster position="bottom-right" />
      </div>
    </div>
  );
}
