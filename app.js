
const languages = [
  { id: "ja", name: "Japonés", flag: "🇯🇵" },
  { id: "en", name: "Inglés", flag: "🇺🇸" },
  { id: "ko", name: "Coreano", flag: "🇰🇷" },
  { id: "zh", name: "Mandarín", flag: "🇨🇳" },
  { id: "fr", name: "Francés", flag: "🇫🇷" },
  { id: "de", name: "Alemán", flag: "🇩🇪" },
  { id: "it", name: "Italiano", flag: "🇮🇹" },
  { id: "pt", name: "Portugués", flag: "🇧🇷" },
  { id: "ru", name: "Ruso", flag: "🇷🇺" },
  { id: "ar", name: "Árabe", flag: "🇸🇦" },
  { id: "es", name: "Español", flag: "🇪🇸" },
  { id: "tr", name: "Turco", flag: "🇹🇷" }
];

function selectLanguage(languageId) {
  const language = languages.find(
    item => item.id === languageId
  );

  if (!language) return;

  alert(
    `¡Excelente elección! Has seleccionado ${language.name}.`
  );
}

document.addEventListener("DOMContentLoaded", () => {
  console.log("LinguaBaby está funcionando.");
});

