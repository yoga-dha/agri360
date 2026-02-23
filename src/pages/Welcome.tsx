import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";
import LanguageSelector from "@/components/LanguageSelector";
import { motion } from "framer-motion";
import { Sprout } from "lucide-react";
import farmHero from "@/assets/farm-hero.jpg";

export default function Welcome() {
  const navigate = useNavigate();
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${farmHero})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-foreground/20" />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Language selector */}
        <div className="flex justify-end p-4">
          <LanguageSelector />
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="p-6 pb-10 flex flex-col items-center gap-6"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-xl"
          >
            <Sprout size={32} className="text-primary-foreground" />
          </motion.div>

          <div className="text-center">
            <h1 className="text-2xl font-extrabold text-primary-foreground leading-tight mb-2">
              {t("welcome", lang)}
            </h1>
            <p className="text-primary-foreground/70 text-sm font-medium">
              🌱 Smart Agriculture • Climate Adaptive • Carbon Credits
            </p>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="w-full max-w-xs py-4 rounded-2xl bg-primary text-primary-foreground text-lg font-extrabold shadow-xl hover:shadow-2xl transition-all active:scale-95"
          >
            {t("getStarted", lang)} →
          </button>
        </motion.div>
      </div>
    </div>
  );
}
