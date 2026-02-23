import { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";
import BottomNav from "@/components/BottomNav";
import VoiceButton from "@/components/VoiceButton";
import { motion } from "framer-motion";
import { ArrowLeft, Leaf, Droplets, FlaskConical, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

type SoilResult = {
  healthScore: number;
  fertilizer: string;
  urea: string;
};

export default function SoilAnalysis() {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [ph, setPh] = useState("");
  const [moisture, setMoisture] = useState("");
  const [results, setResults] = useState<SoilResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    const phVal = parseFloat(ph);
    const moistVal = parseFloat(moisture);

    if (isNaN(phVal) || isNaN(moistVal) || phVal < 0 || phVal > 14 || moistVal < 0 || moistVal > 100) {
      alert("Enter valid pH (0–14) and moisture (0–100)");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/analyze-soil", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ph: phVal, moisture: moistVal })
      });

      const data = await res.json();
      setResults(data);
    } catch (err) {
      alert("Backend connect ஆகல 😢. Backend running-ல இருக்கா check பண்ணு.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const scoreColor = results
    ? results.healthScore >= 75 ? "text-leaf" : results.healthScore >= 50 ? "text-sun" : "text-destructive"
    : "";

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-leaf text-leaf-foreground p-4 pb-6 rounded-b-3xl">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2 mb-3 opacity-80">
          <ArrowLeft size={20} />
          <span className="text-sm font-bold">{t("back", lang)}</span>
        </button>
        <h1 className="text-xl font-extrabold flex items-center gap-2">
          <Leaf size={24} /> {t("soilAnalysis", lang)}
        </h1>
      </div>

      <div className="p-4 space-y-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-card rounded-2xl p-4 shadow-md">
          <label className="text-sm font-bold text-muted-foreground flex items-center gap-2 mb-2">
            <FlaskConical size={18} /> {t("soilPH", lang)}
          </label>
          <input
            type="number"
            min="0"
            max="14"
            step="0.1"
            placeholder={t("enterPH", lang)}
            value={ph}
            onChange={(e) => setPh(e.target.value)}
            className="w-full bg-muted rounded-xl px-4 py-3 text-lg font-bold outline-none focus:ring-2 focus:ring-primary"
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-2xl p-4 shadow-md">
          <label className="text-sm font-bold text-muted-foreground flex items-center gap-2 mb-2">
            <Droplets size={18} /> {t("moisture", lang)}
          </label>
          <input
            type="number"
            min="0"
            max="100"
            placeholder={t("enterMoisture", lang)}
            value={moisture}
            onChange={(e) => setMoisture(e.target.value)}
            className="w-full bg-muted rounded-xl px-4 py-3 text-lg font-bold outline-none focus:ring-2 focus:ring-primary"
          />
        </motion.div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full py-4 bg-primary text-primary-foreground rounded-2xl text-lg font-extrabold shadow-lg disabled:opacity-60"
        >
          🔬 {loading ? "Analyzing..." : t("analyze", lang)}
        </motion.button>

        {results && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
            <div className="bg-card rounded-2xl p-5 shadow-md text-center">
              <Heart size={28} className={`mx-auto mb-2 ${scoreColor}`} />
              <div className="text-sm font-bold text-muted-foreground">{t("healthScore", lang)}</div>
              <div className={`text-4xl font-extrabold ${scoreColor}`}>
                {results.healthScore}
                <span className="text-lg">/100</span>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-4 shadow-md">
              <div className="text-sm font-bold text-muted-foreground mb-1">🧪 {t("fertilizer", lang)}</div>
              <div className="text-base font-bold">{results.fertilizer}</div>
            </div>

            <div className="bg-card rounded-2xl p-4 shadow-md">
              <div className="text-sm font-bold text-muted-foreground mb-1">🌿 {t("ureaNeeded", lang)}</div>
              <div className="text-base font-bold">{results.urea}</div>
            </div>
          </motion.div>
        )}
      </div>

      <VoiceButton onResult={(text) => {
        const num = parseFloat(text.replace(/[^\d.]/g, ""));
        if (!isNaN(num)) {
          if (!ph) setPh(String(Math.min(14, num)));
          else if (!moisture) setMoisture(String(Math.min(100, num)));
        }
      }} />
      <BottomNav />
    </div>
  );
}