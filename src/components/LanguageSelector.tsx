import { useLanguage } from "@/lib/language-context";
import { Language, languageNames } from "@/lib/i18n";

// Only 4 languages
const langs: Language[] = ["en", "ta", "hi", "kn"];

export default function LanguageSelector() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex gap-1">
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${
            lang === l
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          {languageNames[l]}
        </button>
      ))}
    </div>
  );
}