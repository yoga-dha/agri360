import { useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";

interface VoiceButtonProps {
  onResult?: (text: string) => void;
}

export default function VoiceButton({ onResult }: VoiceButtonProps) {
  const [listening, setListening] = useState(false);
  const { lang } = useLanguage();

  const langMap = { en: "en-IN", ta: "ta-IN", hi: "hi-IN" };

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Voice not supported in this browser");
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = langMap[lang];
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      onResult?.(text);
    };
    recognition.onerror = () => setListening(false);
    recognition.start();
  };

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={startListening}
      className={`fixed bottom-20 right-4 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-colors ${
        listening
          ? "bg-destructive text-destructive-foreground"
          : "bg-primary text-primary-foreground"
      }`}
    >
      <AnimatePresence mode="wait">
        {listening ? (
          <motion.div
            key="off"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            <MicOff size={24} />
          </motion.div>
        ) : (
          <motion.div
            key="on"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            <Mic size={24} />
          </motion.div>
        )}
      </AnimatePresence>
      {listening && (
        <motion.span
          className="absolute -top-8 bg-foreground text-background text-xs px-2 py-1 rounded-lg font-semibold"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t("listening", lang)}
        </motion.span>
      )}
    </motion.button>
  );
}
