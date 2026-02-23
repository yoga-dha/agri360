import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";
import BottomNav from "@/components/BottomNav";
import VoiceButton from "@/components/VoiceButton";
import { motion } from "framer-motion";
import { ArrowLeft, Sprout, RefreshCw, Droplets, TreePine, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";

const rotationPlan = [
  { season: "Kharif (Jun-Oct)", crop: "Rice", icon: "🌾" },
  { season: "Rabi (Nov-Mar)", crop: "Wheat / Mustard", icon: "🌿" },
  { season: "Zaid (Mar-Jun)", crop: "Watermelon / Cucumber", icon: "🍉" },
];

const irrigationSchedule = [
  { crop: "Rice", frequency: "Every 3 days", method: "Flood irrigation", moisture: "70-80%" },
  { crop: "Sugarcane", frequency: "Every 7 days", method: "Drip irrigation", moisture: "60-70%" },
  { crop: "Groundnut", frequency: "Every 5 days", method: "Sprinkler", moisture: "50-60%" },
];

const trees = [
  { name: "Neem", benefit: "Pest control, shade", icon: "🌳" },
  { name: "Moringa", benefit: "Nutrition, fast-growing", icon: "🌿" },
  { name: "Teak", benefit: "Timber value, 15yr", icon: "🪵" },
  { name: "Coconut", benefit: "Year-round income", icon: "🥥" },
];

const calendar = [
  { month: "Jan-Feb", activity: "Land preparation, soil testing", icon: "🏗️" },
  { month: "Mar-Apr", activity: "Summer plowing, seed selection", icon: "🌱" },
  { month: "May-Jun", activity: "Sowing Kharif crops", icon: "🌾" },
  { month: "Jul-Aug", activity: "Weeding, fertilizer application", icon: "🧪" },
  { month: "Sep-Oct", activity: "Pest management, harvest prep", icon: "🐛" },
  { month: "Nov-Dec", activity: "Rabi sowing, post-harvest storage", icon: "📦" },
];

export default function CropPlanning() {
  const { lang } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-primary text-primary-foreground p-4 pb-6 rounded-b-3xl">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2 mb-3 opacity-80">
          <ArrowLeft size={20} />
          <span className="text-sm font-bold">{t("back", lang)}</span>
        </button>
        <h1 className="text-xl font-extrabold flex items-center gap-2">
          <Sprout size={24} /> {t("cropPlanning", lang)}
        </h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Crop Rotation */}
        <Section icon={<RefreshCw size={18} />} title={t("cropRotation", lang)}>
          {rotationPlan.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 p-3 bg-muted rounded-xl">
              <span className="text-2xl">{r.icon}</span>
              <div>
                <div className="font-bold text-sm">{r.crop}</div>
                <div className="text-xs text-muted-foreground">{r.season}</div>
              </div>
            </motion.div>
          ))}
        </Section>

        {/* Irrigation */}
        <Section icon={<Droplets size={18} />} title={t("irrigation", lang)}>
          {irrigationSchedule.map((ir, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-muted rounded-xl p-3">
              <div className="font-bold text-sm">🌾 {ir.crop}</div>
              <div className="text-xs text-muted-foreground mt-1">
                💧 {ir.frequency} • {ir.method} • Moisture: {ir.moisture}
              </div>
            </motion.div>
          ))}
        </Section>

        {/* Agroforestry */}
        <Section icon={<TreePine size={18} />} title={t("agroforestry", lang)}>
          <div className="grid grid-cols-2 gap-2">
            {trees.map((tr, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
                className="bg-muted rounded-xl p-3 text-center">
                <div className="text-2xl mb-1">{tr.icon}</div>
                <div className="font-bold text-sm">{tr.name}</div>
                <div className="text-[10px] text-muted-foreground">{tr.benefit}</div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Calendar */}
        <Section icon={<CalendarDays size={18} />} title={t("calendar", lang)}>
          {calendar.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 p-3 bg-muted rounded-xl">
              <span className="text-xl">{c.icon}</span>
              <div>
                <div className="font-bold text-sm">{c.month}</div>
                <div className="text-xs text-muted-foreground">{c.activity}</div>
              </div>
            </motion.div>
          ))}
        </Section>
      </div>

      <VoiceButton />
      <BottomNav />
    </div>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-card rounded-2xl p-4 shadow-md">
      <h2 className="text-sm font-bold text-muted-foreground mb-3 flex items-center gap-2">
        {icon} {title}
      </h2>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
