import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";
import BottomNav from "@/components/BottomNav";
import VoiceButton from "@/components/VoiceButton";
import { motion } from "framer-motion";
import { ArrowLeft, TreeDeciduous, Coins, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockHistory = [
  { month: "Jan 2026", co2: 120, o2: 95, credits: 45 },
  { month: "Feb 2026", co2: 150, o2: 110, credits: 55 },
  { month: "Mar 2026", co2: 180, o2: 140, credits: 65 },
  { month: "Apr 2026", co2: 200, o2: 160, credits: 80 },
];

export default function CarbonCredits() {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const totalCredits = mockHistory.reduce((s, h) => s + h.credits, 0);
  const rewardAmount = totalCredits * 12; // ₹12 per credit

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-earth text-earth-foreground p-4 pb-6 rounded-b-3xl">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2 mb-3 opacity-80">
          <ArrowLeft size={20} />
          <span className="text-sm font-bold">{t("back", lang)}</span>
        </button>
        <h1 className="text-xl font-extrabold flex items-center gap-2">
          <TreeDeciduous size={24} /> {t("carbonCredits", lang)}
        </h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Total Credits */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card rounded-2xl p-5 shadow-md text-center"
        >
          <Coins size={32} className="mx-auto mb-2 text-sun" />
          <div className="text-sm font-bold text-muted-foreground">{t("creditPoints", lang)}</div>
          <div className="text-4xl font-extrabold text-sun">{totalCredits}</div>
        </motion.div>

        {/* CO2 and O2 summary */}
        <div className="grid grid-cols-2 gap-3">
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="bg-card rounded-2xl p-4 shadow-md text-center">
            <div className="text-2xl mb-1">🌍</div>
            <div className="text-xs font-bold text-muted-foreground">{t("co2Absorbed", lang)}</div>
            <div className="text-2xl font-extrabold text-primary">{mockHistory.reduce((s, h) => s + h.co2, 0)} kg</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="bg-card rounded-2xl p-4 shadow-md text-center">
            <div className="text-2xl mb-1">💨</div>
            <div className="text-xs font-bold text-muted-foreground">{t("o2Released", lang)}</div>
            <div className="text-2xl font-extrabold text-leaf">{mockHistory.reduce((s, h) => s + h.o2, 0)} kg</div>
          </motion.div>
        </div>

        {/* Government Reward */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-accent rounded-2xl p-4 shadow-md"
        >
          <div className="flex items-center gap-3">
            <Award size={28} className="text-accent-foreground" />
            <div>
              <div className="text-sm font-bold text-accent-foreground/70">{t("govReward", lang)}</div>
              <div className="text-2xl font-extrabold text-accent-foreground">₹{rewardAmount.toLocaleString()}</div>
              <div className="text-xs text-accent-foreground/60">Based on {totalCredits} credits × ₹12</div>
            </div>
          </div>
        </motion.div>

        {/* History */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-muted-foreground px-1">📊 Monthly History</h2>
          {mockHistory.map((h, i) => (
            <motion.div
              key={h.month}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="bg-card rounded-xl p-3 shadow-sm flex justify-between items-center"
            >
              <span className="font-bold text-sm">{h.month}</span>
              <div className="flex gap-3 text-xs font-semibold">
                <span className="text-primary">CO₂: {h.co2}kg</span>
                <span className="text-leaf">O₂: {h.o2}kg</span>
                <span className="text-sun font-bold">💎 {h.credits}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <VoiceButton />
      <BottomNav />
    </div>
  );
}
