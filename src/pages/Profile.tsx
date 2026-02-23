import { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";
import BottomNav from "@/components/BottomNav";
import LanguageSelector from "@/components/LanguageSelector";
import { motion } from "framer-motion";
import { ArrowLeft, User, MapPin, Wheat, Leaf, Coins } from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockProfile = {
  name: "YOGA DHARSHINI.R",
  village: "DINDIGUL",
  district: "Tamil Nadu",
  crops: ["Rice", "Sugarcane", "Groundnut"],
  landSize: "5 acres",
  carbonCredits: 245,
  soilReports: 8,
};

export default function Profile() {
  const { lang } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-secondary text-secondary-foreground p-4 pb-6 rounded-b-3xl">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2 mb-3 opacity-80">
          <ArrowLeft size={20} />
          <span className="text-sm font-bold">{t("back", lang)}</span>
        </button>
        <h1 className="text-xl font-extrabold flex items-center gap-2">
          <User size={24} /> {t("profile", lang)}
        </h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Avatar & Name */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-5 shadow-md flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground">
            <User size={32} />
          </div>
          <div>
            <div className="text-xl font-extrabold">{mockProfile.name}</div>
            <div className="text-sm text-muted-foreground flex items-center gap-1">
              <MapPin size={14} /> {mockProfile.village}, {mockProfile.district}
            </div>
            <div className="text-xs text-muted-foreground">🏞️ {mockProfile.landSize}</div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard icon={<Coins size={22} className="text-sun" />} label={t("creditPoints", lang)} value={String(mockProfile.carbonCredits)} />
          <StatCard icon={<Leaf size={22} className="text-leaf" />} label="Soil Reports" value={String(mockProfile.soilReports)} />
        </div>

        {/* Crops */}
        <div className="bg-card rounded-2xl p-4 shadow-md">
          <h2 className="text-sm font-bold text-muted-foreground mb-3 flex items-center gap-2">
            <Wheat size={16} /> {t("crops", lang)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {mockProfile.crops.map((crop) => (
              <span key={crop} className="bg-primary/10 text-primary px-3 py-1.5 rounded-xl text-sm font-bold">
                🌾 {crop}
              </span>
            ))}
          </div>
        </div>

        {/* Language */}
        <div className="bg-card rounded-2xl p-4 shadow-md">
          <h2 className="text-sm font-bold text-muted-foreground mb-3">🌐 Language / மொழி / भाषा</h2>
          <LanguageSelector />
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
      className="bg-card rounded-2xl p-4 shadow-md text-center">
      <div className="flex justify-center mb-1">{icon}</div>
      <div className="text-2xl font-extrabold">{value}</div>
      <div className="text-[10px] font-bold text-muted-foreground">{label}</div>
    </motion.div>
  );
}
