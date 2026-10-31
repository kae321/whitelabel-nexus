import { useRef, useState } from "react";
import {
  Users,
  Target,
  BarChart3,
  Mail,
  KanbanSquare,
  ShieldCheck,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type AppFeature = {
  id: string;
  title: string;
  description: string;
  colorClass: string;
  icon: LucideIcon;
  image: string;
};

const FEATURES: AppFeature[] = [
  {
    id: "customer",
    title: "Customer Management",
    description:
      "Keep all customer data organized with 360° contact profiles, interaction history, and smart segmentation.",
    colorClass: "card-color-customer",
    icon: Users,
    image:
      "https://vibe.filesafe.space/1793126053009197612/assets/bdbf817d-53d9-4b62-946a-14eeac832804.png",
  },
  {
    id: "marketing",
    title: "Marketing Automation",
    description:
      "Create targeted campaigns with automated workflows, email sequences, and lead nurturing journeys.",
    colorClass: "card-color-marketing",
    icon: Target,
    image:
      "https://vibe.filesafe.space/1793126053009197612/assets/e48c53f1-72f0-4f12-a759-d87d3013b1ab.png",
  },
  {
    id: "analytics",
    title: "Advanced Analytics",
    description:
      "Get actionable insights with real-time dashboards, custom reports, and predictive sales forecasting.",
    colorClass: "card-color-analytics",
    icon: BarChart3,
    image:
      "https://vibe.filesafe.space/1793126053009197612/assets/39c4363e-be64-4dd1-908a-bb8199de493e.png",
  },
  {
    id: "email",
    title: "Email Integration",
    description:
      "Seamlessly sync with your email, track opens and clicks, and engage customers at the perfect moment.",
    colorClass: "card-color-email",
    icon: Mail,
    image:
      "https://vibe.filesafe.space/1793126053009197612/assets/bb6fadd8-df14-4c17-bbb2-acc4c9751043.png",
  },
  {
    id: "pipeline",
    title: "Sales Pipeline",
    description:
      "Visualize and optimize your sales process with drag-and-drop deal management and automated follow-ups.",
    colorClass: "card-color-pipeline",
    icon: KanbanSquare,
    image:
      "https://vibe.filesafe.space/1793126053009197612/assets/091d7210-486e-487f-8280-2995ba6acef0.png",
  },
  {
    id: "security",
    title: "Enterprise Security",
    description:
      "Bank-level encryption, role-based access control, and compliance with GDPR, SOC 2, and ISO standards.",
    colorClass: "card-color-security",
    icon: ShieldCheck,
    image:
      "https://vibe.filesafe.space/1793126053009197612/assets/56b97803-1a2c-419f-836f-06d8a808dcd5.png",
  },
];

const SCROLL_STEP = 404; // 384px card + 20px gap

export function AppScroller() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeFeature = FEATURES.find((f) => f.id === activeId) ?? null;

  const scrollByCards = (direction: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollBy({ left: direction * SCROLL_STEP, behavior: "smooth" });
  };

  if (activeFeature) {
    return (
      <div className="app-section-advanced">
        <div className="app-detail-view detail-view-constrained">
          <div className="detail-nav">
            <button type="button" className="detail-back-btn" onClick={() => setActiveId(null)}>
              <ChevronLeft className="h-4 w-4" />
              {activeFeature.title}
            </button>
            <a href="#trial" className="learn-more-btn">
              Learn More <ChevronRight className="inline-block h-3.5 w-3.5" />
            </a>
          </div>
          <div className="detail-video-wrapper">
            <div className="detail-video-placeholder">
              <span className="play-ring">
                <Play className="h-5 w-5" />
              </span>
              <span className="detail-title">{activeFeature.title} demo</span>
              <span className="detail-note">Add your video embed code here</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-section-advanced">
      <div className="app-scroller-main">
        <h2>Try our apps</h2>

        <div ref={scrollerRef} className="scroller-wrapper-advanced" id="app-scroller-advanced">
          <div className="scroller-inner-advanced">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className={`app-card-advanced ${feature.colorClass}`}
                  onClick={() => setActiveId(feature.id)}
                >
                  <div className="card-content-wrapper">
                    <div className="card-header">
                      <h3>{feature.title}</h3>
                      <div className="card-icon-wrapper">
                        <Icon />
                      </div>
                    </div>
                    <p>{feature.description}</p>
                  </div>
                  <div className="card-image-bottom">
                    <img
                      src={feature.image}
                      alt={`${feature.title} product preview`}
                      loading="lazy"
                      className="card-image-inner"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="navigation-controls-advanced">
          <button
            type="button"
            className="nav-btn-advanced"
            aria-label="Scroll left"
            onClick={() => scrollByCards(-1)}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="nav-btn-advanced"
            aria-label="Scroll right"
            onClick={() => scrollByCards(1)}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
