import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";
import LanguageSelector from "@/components/LanguageSelector";
import BottomNav from "@/components/BottomNav";
import VoiceButton from "@/components/VoiceButton";
import { motion } from "framer-motion";
import { Leaf, TreeDeciduous, Cloud, Sprout, Coins, User } from "lucide-react";

const tiles = [
  { path: "/soil", icon: Leaf, labelKey: "soilAnalysis", color: "bg-leaf text-leaf-foreground" },
  { path: "/carbon", icon: TreeDeciduous, labelKey: "carbonCredits", color: "bg-earth text-earth-foreground" },
  { path: "/climate", icon: Cloud, labelKey: "climate", color: "bg-sky text-sky-foreground" },
  { path: "/crop-planning", icon: Sprout, labelKey: "cropPlanning", color: "bg-primary text-primary-foreground" },
  { path: "/profile", icon: User, labelKey: "profile", color: "bg-secondary text-secondary-foreground" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-xl font-extrabold">🌾 {t("dashboard", lang)}</h1>
            <p className="text-primary-foreground/70 text-sm font-medium">Smart Soil & Climate</p>
          </div>
          <LanguageSelector />
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-2 mt-2">
          {[
            { label: t("healthScore", lang), value: "78/100", emoji: "🌱" },
            { label: t("creditPoints", lang), value: "245", emoji: "💎" },
            { label: t("rainfall", lang), value: "65mm", emoji: "🌧️" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-3 text-center"
            >
              <div className="text-xl">{stat.emoji}</div>
              <div className="text-lg font-extrabold">{stat.value}</div>
              <div className="text-[10px] font-semibold opacity-80 leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Feature tiles */}
      <div className="p-4 grid grid-cols-2 gap-3">
        {tiles.map(({ path, icon: Icon, labelKey, color }, i) => (
          <motion.button
            key={path}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(path)}
            className={`${color} rounded-2xl p-5 flex flex-col items-center gap-3 shadow-md hover:shadow-lg transition-shadow min-h-[120px] justify-center`}
          >
            <Icon size={36} strokeWidth={2} />
            <span className="text-sm font-bold text-center leading-tight">{t(labelKey, lang)}</span>
          </motion.button>
        ))}
      </div>

      <VoiceButton />
      <BottomNav />
    </div>
  );
}