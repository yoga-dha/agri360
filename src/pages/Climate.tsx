import { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";
import BottomNav from "@/components/BottomNav";
import VoiceButton from "@/components/VoiceButton";
import { motion } from "framer-motion";
import { ArrowLeft, Cloud, MapPin, Thermometer, CloudRain, AlertTriangle, Wheat } from "lucide-react";
import { useNavigate } from "react-router-dom";







const mockWeather = {
  location: "Thanjavur, Tamil Nadu",
  temp: 32,
  humidity: 78,
  rainfall: 65,
  forecast: [
    { day: "Today", icon: "🌤️", temp: 32, rain: 10 },
    { day: "Tomorrow", icon: "🌦️", temp: 30, rain: 60 },
    { day: "Wed", icon: "⛈️", temp: 28, rain: 85 },
    { day: "Thu", icon: "🌧️", temp: 27, rain: 70 },
    { day: "Fri", icon: "☀️", temp: 33, rain: 5 },
  ],
  alerts: [
    { type: "warning", text: "Heavy rainfall expected on Wednesday" },
    { type: "info", text: "Good conditions for rice transplanting this week" },
  ],
  suggestedCrops: ["Rice (Paddy)", "Sugarcane", "Banana", "Groundnut"],
};

export default function Climate() {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [village, setVillage] = useState("Thanjavur");

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-sky text-sky-foreground p-4 pb-6 rounded-b-3xl">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2 mb-3 opacity-80">
          <ArrowLeft size={20} />
          <span className="text-sm font-bold">{t("back", lang)}</span>
        </button>
        <h1 className="text-xl font-extrabold flex items-center gap-2">
          <Cloud size={24} /> {t("climate", lang)}
        </h1>
        <div className="flex items-center gap-2 mt-2 bg-sky-foreground/10 rounded-xl px-3 py-2">
          <MapPin size={16} />
          <input
            value={village}
            onChange={(e) => setVillage(e.target.value)}
            placeholder={t("village", lang)}
            className="bg-transparent flex-1 outline-none text-sm font-bold placeholder:text-sky-foreground/50"
          />
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Current weather */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: <Thermometer size={20} />, label: t("temperature", lang), value: `${mockWeather.temp}°C` },
            { icon: <CloudRain size={20} />, label: t("rainfall", lang), value: `${mockWeather.rainfall}mm` },
            { icon: <Cloud size={20} />, label: "Humidity", value: `${mockWeather.humidity}%` },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-3 shadow-md text-center">
              <div className="text-sky mx-auto mb-1 flex justify-center">{item.icon}</div>
              <div className="text-lg font-extrabold">{item.value}</div>
              <div className="text-[10px] font-bold text-muted-foreground">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* 5-day forecast */}
        <div className="bg-card rounded-2xl p-4 shadow-md">
          <h2 className="text-sm font-bold text-muted-foreground mb-3">📅 5-Day Forecast</h2>
          <div className="flex justify-between">
            {mockWeather.forecast.map((d, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05 }}
                className="text-center">
                <div className="text-xs font-bold text-muted-foreground">{d.day}</div>
                <div className="text-2xl my-1">{d.icon}</div>
                <div className="text-sm font-extrabold">{d.temp}°</div>
                <div className="text-[10px] text-water font-bold">💧{d.rain}%</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-muted-foreground px-1">⚠️ {t("alerts", lang)}</h2>
          {mockWeather.alerts.map((alert, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
              className={`rounded-xl p-3 flex items-start gap-2 ${
                alert.type === "warning" ? "bg-sun/15 border border-sun/30" : "bg-sky/10 border border-sky/30"
              }`}>
              <AlertTriangle size={16} className={alert.type === "warning" ? "text-sun mt-0.5" : "text-sky mt-0.5"} />
              <span className="text-sm font-semibold">{alert.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Suggested crops */}
        <div className="bg-card rounded-2xl p-4 shadow-md">
          <h2 className="text-sm font-bold text-muted-foreground mb-3 flex items-center gap-2">
            <Wheat size={16} /> {t("suggestedCrops", lang)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {mockWeather.suggestedCrops.map((crop) => (
              <span key={crop} className="bg-primary/10 text-primary px-3 py-1.5 rounded-xl text-sm font-bold">
                🌾 {crop}
              </span>
            ))}
          </div>
        </div>
      </div>

      <VoiceButton onResult={(text) => setVillage(text)} />
      <BottomNav />
    </div>
  );
}
