/* German (de) localization overlay for all 52 taxonomy topics. */
(() => {
  "use strict";
  const TAIL = " Diese Seite ordnet das Thema in seinen Zusammenhang ein und stellt zugehörige Begriffe sowie zentrale Schwerpunkte zum Weiterlesen vor. Für technische, rechtliche oder finanzielle Entscheidungen konsultieren Sie bitte die offizielle Dokumentation und Fachquellen.";
  const GROUPS = {
    "Core concepts": "Grundbegriffe",
    "Companies & brands": "Unternehmen und Marken",
    "Hardware & devices": "Hardware und Geräte",
    "Support & compatibility": "Support und Kompatibilität",
    "Software by use": "Software nach Einsatzzweck",
    "Systems & editions": "Systeme und Editionen",
    "Artificial intelligence": "Künstliche Intelligenz",
    "Economics & markets": "Wirtschaft und Märkte",
    "Natural sciences": "Naturwissenschaften",
    "Education & disciplines": "Bildung und Fachgebiete",
    "Geography & places": "Geografie und Orte",
    "Industry & products": "Industrie und Produkte",
    "Sports & entertainment": "Sport und Unterhaltung"
  };
  const BY_ID = {
    "scientific-terminology": ["Wissenschaftliche Terminologie", "Begriffe zur Beschreibung von Phänomenen, Prinzipien und Prozessen in den verschiedenen Wissenschaftsdisziplinen.", "Grundbegriffe"],
    "technical-concepts": ["Technische Konzepte", "Begriffe, die erklären, wie digitale Systeme, Geräte und Dienste funktionieren.", "Grundbegriffe"],
    "economic-terms": ["Wirtschaftsbegriffe", "Konzepte zum Verständnis von Märkten, Produktion, Preisen und Wirtschaftspolitik.", "Grundbegriffe"],
    "legal-concepts": ["Rechtsbegriffe", "Einführender Überblick über rechtliche Prinzipien und Begriffe; für verbindliche Auslegungen gilt das jeweilige Gesetz.", "Grundbegriffe"],
    "samsung": ["Samsung", "Technologieunternehmen mit Schwerpunkt auf Elektronik, Geräten und digitalen Diensten.", "Unternehmen und Marken"],
    "apple": ["Apple", "Technologieunternehmen, das Geräte, Software und digitale Dienste in einem integrierten Ökosystem entwickelt.", "Unternehmen und Marken"],
    "hp": ["HP", "Technologiemarke, bekannt für Computer, Drucklösungen und Arbeitsplatzsysteme.", "Unternehmen und Marken"],
    "microsoft": ["Microsoft", "Unternehmen für Software, Cloud-Dienste und Geräte, insbesondere bekannt durch Windows.", "Unternehmen und Marken"],
    "cpu-processor": ["CPU-Prozessor", "Einheit, die Befehle ausführt und Daten in Computern und digitalen Geräten verarbeitet.", "Hardware und Geräte"],
    "computer-printer": ["Drucker", "Gerät zur Erstellung von Papierausdrucken aus digitalen Dokumenten oder Bildern.", "Hardware und Geräte"],
    "scanner": ["Scanner", "Gerät zur digitalen Erfassung von Papierdokumenten oder Fotos zur Archivierung und Weiterverarbeitung.", "Hardware und Geräte"],
    "router": ["Router", "Gerät zur Weiterleitung von Datenverkehr zwischen Netzwerken und verbundenen Endgeräten.", "Hardware und Geräte"],
    "printer-drivers": ["Druckertreiber", "Software, über die das Betriebssystem mit einem Drucker kommuniziert und Druckaufträge übermittelt.", "Support und Kompatibilität"],
    "audio-drivers": ["Audiotreiber", "Softwarekomponenten, die dem Betriebssystem die Nutzung von Audiohardware und Tonausgaben ermöglichen.", "Support und Kompatibilität"],
    "network-drivers": ["Netzwerktreiber", "Ermöglichen dem Betriebssystem die Steuerung von Netzwerkkarten sowie kabelgebundene und drahtlose Kommunikation.", "Support und Kompatibilität"],
    "firmware": ["Firmware", "Systemnahe Software zur Steuerung grundlegender Funktionen innerhalb elektronischer Geräte.", "Support und Kompatibilität"],
    "design-software": ["Designsoftware", "Anwendungen zum Erstellen von Grafiken, Layouts und publikationsfertigen Medien.", "Software nach Einsatzzweck"],
    "photo-editing": ["Bildbearbeitung", "Werkzeuge zum Retuschieren von Bildern, Verbessern der Qualität sowie Verwalten von Farben, Ebenen und Exportformaten.", "Software nach Einsatzzweck"],
    "video-editing": ["Videobearbeitung", "Software zum Schneiden und Zusammenfügen von Clips, Bearbeiten von Ton sowie Hinzufügen von Effekten und Titeln.", "Software nach Einsatzzweck"],
    "developer-tools": ["Entwicklerwerkzeuge", "Umgebungen und Hilfsprogramme zum Schreiben, Testen, Verwalten und Überwachen von Software.", "Software nach Einsatzzweck"],
    "windows-11": ["Windows 11", "Desktop-Betriebssystem mit verschiedenen Editionen, Hardwareanforderungen und regelmäßigen Updates.", "Systeme und Editionen"],
    "macos": ["macOS", "Betriebssystem von Apple für Mac-Computer mit enger Integration von Hardware und Software.", "Systeme und Editionen"],
    "linux": ["Linux", "Betriebssystemfamilie auf Basis des Linux-Kernels mit einer großen Vielfalt an Distributionen.", "Systeme und Editionen"],
    "android-ios": ["Android und iOS", "Zwei führende mobile Betriebssysteme mit jeweils eigenen App-Ökosystemen, Updates und Funktionen.", "Systeme und Editionen"],
    "artificial-intelligence": ["Künstliche Intelligenz", "Fachgebiet zur Entwicklung von Systemen, die Aufgaben ausführen, die mit menschlichen kognitiven Fähigkeiten verbunden sind.", "Künstliche Intelligenz"],
    "machine-learning": ["Maschinelles Lernen", "Teilbereich der KI, in dem Modelle Muster aus Daten erlernen, um bestimmte Aufgaben auszuführen.", "Künstliche Intelligenz"],
    "cloud-computing": ["Cloud-Computing", "Bedarfsgerechte Bereitstellung von Rechenleistung, Speicherplatz und Netzwerkressourcen über das Internet.", "Künstliche Intelligenz"],
    "cybersecurity": ["Cybersicherheit", "Verfahren und Technologien zum Schutz von Systemen, Netzwerken und Daten vor digitalen Bedrohungen.", "Künstliche Intelligenz"],
    "economic-inflation": ["Inflation", "Allgemeiner und anhaltender Anstieg des Preisniveaus im Zeitverlauf.", "Wirtschaft und Märkte"],
    "currency-exchange": ["Wechselkurs", "Wert einer Währung im Verhältnis zu einer anderen, beeinflusst durch Wirtschafts- und Marktfaktoren.", "Wirtschaft und Märkte"],
    "stocks": ["Aktien", "Wertpapiere, die einen Eigentumsanteil an einem Unternehmen gemäß dem geltenden Rechtsrahmen verbriefen.", "Wirtschaft und Märkte"],
    "accounting": ["Buchhaltung", "System zur Erfassung, Gliederung, Zusammenfassung und Berichterstattung finanzieller Geschäftsvorfälle.", "Wirtschaft und Märkte"],
    "physics": ["Physik", "Lehre von Materie, Energie, Bewegung, Kräften und den Gesetzmäßigkeiten natürlicher Phänomene.", "Naturwissenschaften"],
    "chemistry": ["Chemie", "Lehre von Aufbau, Eigenschaften und Umwandlungen von Stoffen sowie ihren Reaktionen.", "Naturwissenschaften"],
    "biology": ["Biologie", "Lehre von Lebewesen, ihrem Aufbau, ihren Funktionen, ihrer Entwicklung und ihren Lebensräumen.", "Naturwissenschaften"],
    "astronomy": ["Astronomie", "Lehre von Himmelskörpern, dem Weltraum und Phänomenen außerhalb der Erdatmosphäre.", "Naturwissenschaften"],
    "university-majors": ["Studiengänge", "Akademische Fachrichtungen, die Hochschulen in verschiedenen Studienverläufen und Abschlüssen anbieten.", "Bildung und Fachgebiete"],
    "academic-degrees": ["Akademische Grade", "Hochschulabschlüsse, die nach erfolgreichem Abschluss eines strukturierten Studienprogramms verliehen werden.", "Bildung und Fachgebiete"],
    "scientific-method": ["Wissenschaftliche Methode", "Systematisches Vorgehen aus Fragestellung, Hypothesenbildung, Überprüfung und Auswertung von Ergebnissen.", "Bildung und Fachgebiete"],
    "inventions": ["Erfindungen", "Neue Lösungen, Werkzeuge oder Verfahren zur Lösung eines Problems oder Erfüllung einer bestimmten Funktion.", "Bildung und Fachgebiete"],
    "countries-capitals": ["Länder und Hauptstädte", "Überblick über Staaten, ihre Hauptstädte, Lage und geografischen Merkmale.", "Geografie und Orte"],
    "continents": ["Kontinente", "Große geografische Landmassen der Erde, deren Abgrenzung je nach Modell variieren kann.", "Geografie und Orte"],
    "oceans-seas": ["Ozeane und Meere", "Salzwassergewässer, die sich nach Fläche, Tiefe und geografischen Merkmalen unterscheiden.", "Geografie und Orte"],
    "rivers": ["Flüsse und Ströme", "Natürliche Fließgewässer auf den Kontinenten mit großer Bedeutung für Ökosysteme und Siedlungen.", "Geografie und Orte"],
    "3d-printing": ["3D-Druck", "Fertigungsverfahren, bei denen Objekte schichtweise aus digitalen Modellen aufgebaut werden.", "Industrie und Produkte"],
    "raw-materials": ["Rohstoffe", "Grundmaterialien, die in der Herstellung oder Verarbeitung zur Produktion weiterer Güter eingesetzt werden.", "Industrie und Produkte"],
    "industrial-machines": ["Industriemaschinen", "Anlagen zur Fertigung, Formgebung, Montage und Handhabung von Materialien.", "Industrie und Produkte"],
    "technical-specifications": ["Technische Spezifikationen", "Angaben zu Merkmalen, Leistungswerten und Nutzungsanforderungen eines Produkts oder Geräts.", "Industrie und Produkte"],
    "olympic-sports": ["Olympische Sportarten", "Überblick über die im olympischen Programm vertretenen Sportarten, Disziplinen und Grundregeln.", "Sport und Unterhaltung"],
    "football-rules": ["Fußballregeln", "Einführung in die allgemeinen Regeln des Fußballs, die Schiedsrichterleitung und den Spielablauf.", "Sport und Unterhaltung"],
    "sports-equipment": ["Sportausrüstung", "Ausrüstung für Training und Wettkampf, abgestimmt auf die jeweilige Sportart und Leistungsklasse.", "Sport und Unterhaltung"],
    "video-games": ["Videospiele", "Interaktive Spiele für Computer, Konsolen, Mobilgeräte oder Cloud-Plattformen.", "Sport und Unterhaltung"]
  };
  const payload = Object.freeze({
    groups: Object.freeze(GROUPS),
    byId: Object.freeze(Object.fromEntries(
      Object.entries(BY_ID).map(([id, [title, summary, group]]) => [
        id,
        Object.freeze({ title, summary, group, content: summary + TAIL })
      ])
    ))
  });
  window.FUNCTIVO_TAXONOMY_DE = payload;
  if (Array.isArray(window.FUNCTIVO_TAXONOMY?.topics)) {
    for (const topic of window.FUNCTIVO_TAXONOMY.topics) {
      const de = payload.byId[topic.id];
      if (de) {
        topic.titleDe = de.title;
        topic.summaryDe = de.summary;
        topic.groupDe = de.group;
        topic.contentDe = de.content;
      }
    }
  }
})();
