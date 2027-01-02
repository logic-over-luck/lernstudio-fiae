// Kurze Merkregeln je Übungsart des Trainers „Projekt wie in der Prüfung“. Ausführlich steht alles im Lernplan (AP1-15).

export const SPICKZETTEL = {
  projektstart:
    '- **Projekt:** Ziel, Anfang und Ende, begrenzte Mittel, einmalig, komplex, eigenes Team\n- **SMART:** spezifisch, messbar, akzeptiert, realistisch, terminiert\n- **Stakeholder:** Gruppe nennen **und** was sie bewirken kann\n- **Risiko** = Wahrscheinlichkeit × Schaden, das größte zuerst behandeln\n- **Gegenmaßnahme:** vermeiden, vermindern, übertragen, akzeptieren. Sag, was jemand tut',
  vorgehen:
    '- **Ist** = heute, **Soll** = künftig\n- **Wasserfall:** eine Phase nach der anderen, gut planbar, aber unflexibel\n- **Scrum:** kurze Runden (Sprints), jede mit nutzbarem Ergebnis\n- **Product Owner** ordnet das Product Backlog, **Scrum Master** hilft bei Scrum und Hindernissen, **Developers** bauen\n- **Review** = Produkt ansehen, **Retrospective** = Zusammenarbeit verbessern',
  netzplanrechnen:
    '- **Vorwärts:** FAZ = größter FEZ der Vorgänger, `FEZ = FAZ + Dauer`, Start bei 0\n- **Rückwärts:** SEZ = kleinster SAZ der Nachfolger, `SAZ = SEZ − Dauer`\n- `GP = SAZ − FAZ`, `FP = kleinster FAZ der Nachfolger − FEZ`\n- **Kritischer Weg:** überall GP 0, vom ersten bis zum letzten Vorgang\n- **Verzögerung:** Das Projektende verschiebt sich um Verzögerung − GP',
  zeitplan:
    '- **PSP:** was ist zu tun. **Gantt:** wann läuft es. **Netzplan:** was hängt wovon ab\n- **Balken:** Start = Tag nach dem letzten Vorgänger, `Endtag = Starttag + Dauer − 1`\n- **Puffer im Gantt-Diagramm:** freie Tage bis zum Nachfolger zählen\n- **Meilenstein:** Zeitpunkt, an dem ein Zwischenergebnis fertig sein soll\n- **Rückwärts vom Endtermin:** nur Arbeitstage zählen, der Endtag zählt mit\n- **Termin verfehlt:** Ursache klären, Zeitplan anpassen, Kunden früh informieren',
  team: '- **Teamphasen:** Forming (Kennenlernen), Storming (Streit), Norming (Regeln), Performing (Leistung), Adjourning (Auflösung)\n- **Feedback:** konkret, zeitnah, zum Verhalten, als Ich-Botschaft\n- **Lessons Learned:** Was lief gut, was nicht, was machen wir nächstes Mal anders? Aufschreiben\n- **Abweichung** = Ist − Soll, in Prozent geteilt durch das **Soll**',
  qualitaet:
    '- **PDCA:** Plan (Ziel und Weg), Do (umsetzen), Check (messen und vergleichen), Act (anpassen oder als Standard festlegen)\n- **Qualitätsplanung:** Ist-Zustand ermitteln, Ziel festlegen. **Qualitätslenkung:** umsetzen, überwachen, gegensteuern\n- **Qualitätsziel:** Kennzahl, Zielwert und Termin nennen\n- **Testprotokoll:** Testfall, erwartetes Ergebnis, tatsächliches Ergebnis, bestanden oder nicht',
};
