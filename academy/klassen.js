/* ======================================================================
   KLASSEN-ACADEMIES – welche Klasse welche Missionen sieht
   Link für die Klasse:  https://marc-noering.github.io/academy/?k=CODE
   (QR-Codes und Links stehen in der Lehrkraft-Übersicht „Meine Academies“: /academy-klassen/)

   - Der CODE hat absichtlich einen schwer zu erratenden Zusatz (z. B. 11a-7k3m),
     damit Lernende nicht einfach die Academy einer anderen Klasse aufrufen.
   - Wer einmal über den Klassen-Link kam, landet auf diesem Gerät immer wieder in seiner Klassen-Academy
     (auch über die Zurück-Knöpfe der Escape Rooms).
   - Missionen werden über ihre Adresse (href aus missionen.js) freigegeben. Die Lehrkraft kann sie später
     in „Meine Academies“ per Auswahlmenü / ✕ ändern – das wird im Google-Script gespeichert.
   - Optional  bild: "GI-3"  (nur mit neuem Design): festes Kachelbild aus /galaxie-v2/assets/academy-….webp
   - Neue Klasse: einfach einen weiteren Eintrag anlegen. Code nachträglich ändern = alter Link geht nicht mehr.
   Nur Klassennamen eintragen, keine Namen von Lernenden. ACA_ALLE = alle Missionen aus missionen.js.
   ====================================================================== */
const ACA_ALLE = [
  "/grand-theft-doener-3/",
  "/grand-theft-doener-4/",
  "/grand-theft-doener-5/",
  "/grand-theft-doener-6/",
  "/slay-the-dragon/",
  "/short-story-lab/",
  "/gottesbilder/",
  "/doom-loop/",
  "/whats-yours-is-mine/",
  "/christmas-carol/",
  "/passive-voice/",
  "/simple-past-quest/",
  "/tense-quest/",
  "/engineering-lab/",
  "/academy/textanalyse/",
  "/academy/cartoon/",
  "/operatoren-dojo/",
  "/academy/listening/",
  "/academy/vokabeln/",
  "/vokabel-duell/",
];
window.ACA_KLASSEN = {
  "gi24b-sb5n": { name: "GI24B", stufe: "", bild: "gi-1", missionen: [...ACA_ALLE] },
  "mtb24-7qs6": { name: "MTB24", stufe: "", bild: "gi-4", missionen: [...ACA_ALLE] },
  "mtb25-e5j6": { name: "MTB25", stufe: "", bild: "gi-3", missionen: [...ACA_ALLE] },
  "mtb26-bctt": { name: "MTB26", stufe: "", bild: "gi-5", missionen: [...ACA_ALLE] },
  "ita24-qjfw": { name: "ITA24", stufe: "", bild: "eis", missionen: [...ACA_ALLE] },
  "ita26-7kb6": { name: "ITA26", stufe: "", bild: "klassen", missionen: [...ACA_ALLE] },
  "mtf26-wuxd": { name: "MTF26", stufe: "", bild: "gi-2", missionen: [...ACA_ALLE] },
  "gggi26-f3w2": { name: "GG/GI26", stufe: "", bild: "gg-2", missionen: [...ACA_ALLE] },
  "tt26-bsc2": { name: "TT26", stufe: "", bild: "gg-4", missionen: [...ACA_ALLE] },
  "hbi26-rw8q": { name: "HBI26", stufe: "", bild: "vokabeln", missionen: [...ACA_ALLE] },
  "hbih25-z2ep": { name: "HBIH25", stufe: "", bild: "dschungel", missionen: [...ACA_ALLE] },
  "avt26-taks": { name: "AVT26", stufe: "", bild: "gg-3", missionen: [...ACA_ALLE] },
};
