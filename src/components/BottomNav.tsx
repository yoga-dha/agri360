import { useLocation, useNavigate } from "react-router-dom";
import { Home, Leaf, Cloud, Sprout, User } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";

const navItems = [
  { path: "/dashboard", icon: Home, labelKey: "dashboard" },
  { path: "/soil", icon: Leaf, labelKey: "soilAnalysis" },
  { path: "/climate", icon: Cloud, labelKey: "climate" },
  { path: "/crop-planning", icon: Sprout, labelKey: "cropPlanning" },
  { path: "/profile", icon: User, labelKey: "profile" },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { lang } = useLanguage();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg">
      <div className="flex justify-around items-center py-2 px-1 max-w-lg mx-auto">
        {navItems.map(({ path, icon: Icon, labelKey }) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all min-w-[56px] ${
                active
                  ? "text-primary bg-primary/10 scale-105"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 2} />
              <span className="text-[10px] font-semibold leading-tight truncate max-w-[56px]">
                {t(labelKey, lang)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
