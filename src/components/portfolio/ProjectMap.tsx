"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { useLanguage, type Locale } from "@/context/LanguageContext";

interface Project {
  title: string;
  location: string;
  lat?: number;
  lng?: number;
  category: string;
}

const COLORS: Record<string, string> = {
  "2d-plan": "#d4a017",
  "3d-exterior": "#3b82f6",
  "3d-interior": "#8b5cf6",
  construction: "#10b981",
  "complete-building-design": "#e11d48",
};

// Client-side display labels only: shared category seed/API labels stay
// untouched (admin uses them too); known slugs get a Bangla name in BN mode.
const LEGEND: { key: string; label: Record<Locale, string> }[] = [
  { key: "2d-plan", label: { en: "2D Plan", bn: "২ডি প্ল্যান" } },
  { key: "3d-exterior", label: { en: "3D Exterior", bn: "৩ডি এক্সটেরিয়র" } },
  { key: "3d-interior", label: { en: "3D Interior", bn: "৩ডি ইন্টেরিয়র" } },
  { key: "construction", label: { en: "Construction", bn: "নির্মাণ" } },
  { key: "complete-building-design", label: { en: "Complete Building Design", bn: "সম্পূর্ণ বিল্ডিং ডিজাইন" } },
];

function categoryLabel(slug: string, locale: Locale) {
  return (
    LEGEND.find((item) => item.key === slug)?.label[locale] ||
    slug.replace(/-/g, " ")
  );
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch] as string));
}

export default function ProjectMap({ projects }: { projects?: Project[] }) {
  const { locale, tr } = useLanguage();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const localeRef = useRef(locale);
  localeRef.current = locale;
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Real published DB projects with saved coordinates only.
  const displayProjects = useMemo(
    () =>
      (projects || []).filter(
        (p: Project) => Number.isFinite(p.lat) && Number.isFinite(p.lng)
      ),
    [projects]
  );

  useEffect(() => {
    if (!mapRef.current) return;

    // Load Leaflet dynamically
    const loadLeaflet = async () => {
      if (typeof window === "undefined") return;

      // Check if already loaded
      if ((window as any).L) {
        initMap((window as any).L);
        return;
      }

      // Inject Leaflet CSS
      if (!document.getElementById("leaflet-css")) {
        const link = document.createElement("link");
        link.id = "leaflet-css";
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);
      }

      // Inject Leaflet JS
      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = () => initMap((window as any).L);
      document.head.appendChild(script);
    };

    const initMap = (L: any) => {
      if (!mapRef.current || (mapRef.current as any)._leaflet_id) return;

      const first = displayProjects[0];
      const map = L.map(mapRef.current, {
        center: [first.lat, first.lng],
        zoom: 10,
        zoomControl: true,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      displayProjects.forEach((project: Project) => {
        if (!project.lat || !project.lng) return;

        const color = COLORS[project.category] || "#d4a017";

        const icon = L.divIcon({
          className: "",
          html: `<div style="
            width:32px;height:32px;
            background:${color};
            border:3px solid white;
            border-radius:50% 50% 50% 0;
            transform:rotate(-45deg);
            box-shadow:0 4px 12px rgba(0,0,0,0.3);
            cursor:pointer;
          "></div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
          popupAnchor: [0, -36],
        });

        const marker = L.marker([project.lat, project.lng], { icon })
          .addTo(map)
          .bindPopup(`
            <div style="min-width:180px;font-family:system-ui,sans-serif;">
              <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${escapeHtml(project.title)}</div>
              <div style="font-size:12px;color:#666;margin-bottom:6px;">📍 ${escapeHtml(project.location)}</div>
              <span style="
                display:inline-block;
                background:${color}20;
                color:${color};
                border:1px solid ${color}40;
                border-radius:4px;
                padding:2px 8px;
                font-size:11px;
                font-weight:600;
                text-transform:uppercase;
              ">${escapeHtml(categoryLabel(project.category, localeRef.current))}</span>
            </div>
          `, { maxWidth: 240 });

        marker.on("mouseover", () => marker.openPopup());
      });

      mapInstanceRef.current = map;
      setMapLoaded(true);
    };

    loadLeaflet();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        setMapLoaded(false);
      }
    };
    // locale: rebuild markers/popups so their labels follow the language.
  }, [displayProjects, locale]);

  if (displayProjects.length === 0) {
    return (
      <div className="flex min-h-[240px] flex-col items-center justify-center bg-muted/40 px-6 text-center">
        <MapPin className="mb-3 h-10 w-10 text-muted-foreground" />
        <p className="font-bold text-foreground">{tr("No project locations published yet", "এখনো কোনো প্রজেক্টের অবস্থান প্রকাশিত হয়নি")}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {tr("Published projects will appear here only after their real map coordinates are saved.", "প্রকাশিত প্রজেক্ট এখানে শুধুমাত্র তাদের আসল মানচিত্রের স্থানাঙ্ক সংরক্ষিত হওয়ার পরেই দেখা যাবে।")}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Legend */}
      <div className="flex flex-wrap gap-3 justify-center">
        {LEGEND.map(item => (
          <div key={item.key} className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
            <div className="w-3 h-3 rounded-full" style={{ background: COLORS[item.key] }} />
            {item.label[locale]}
          </div>
        ))}
      </div>

      {/* Map Container */}
      <div className="relative rounded-2xl overflow-hidden border border-border shadow-lg">
        <div ref={mapRef} style={{ height: "420px", width: "100%" }} className="z-10" />
        {!mapLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted z-20">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-accent mx-auto mb-2 animate-bounce" />
              <p className="text-muted-foreground text-sm">{tr("Loading Map...", "মানচিত্র লোড হচ্ছে...")}</p>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-center text-muted-foreground">
        {tr(
          `Map data © OpenStreetMap contributors · ${displayProjects.length} projects shown`,
          `মানচিত্রের তথ্য © OpenStreetMap অবদানকারীগণ · ${displayProjects.length.toLocaleString("bn-BD")}টি প্রজেক্ট দেখানো হচ্ছে`
        )}
      </p>
    </div>
  );
}
