// Kurze Merkregeln je Übungsart des Trainers „Hardware wie in der Prüfung“. Ausführlich steht alles im Lernplan (AP1-17).

export const SPICKZETTEL = {
  pcteile:
    '- **Riegel passt?** Gleiche DDR-Generation, richtige Bauform, der langsamste bestimmt das Tempo\n- **Dual Channel:** Handbuch, je Kanal ein Riegel, gleich groß\n- **Prozessor:** Markierung ausrichten, keine Gewalt, dann Wärmeleitpaste (gleicht Unebenheiten aus)\n- **Vor dem Öffnen:** ausschalten, vom Strom trennen, ESD-Schutz\n- **Defekter Riegel:** einzeln testen, danach den Steckplatz prüfen',
  datentraeger:
    '- **RAM** ist flüchtig, der **Datenträger** behält alles\n- **SSD:** schneller, lautlos, stoßfest, sparsam, klein. **HDD:** je Gigabyte günstiger\n- **M.2** = Bauform, **NVMe** = schnelles Protokoll. M.2 gibt es auch mit SATA\n- Bei der Auswahl: Wie viel, wie oft, wird das Gerät bewegt, was passt hinein?',
  anschluesse:
    '- **HDMI:** zwei schräge Ecken. **DisplayPort:** eine\n- **USB-A:** Rechteck. **USB-C:** klein, Enden rund, beidseitig steckbar\n- **RJ45:** fast quadratisch, acht Kontakte. **DVI:** breit, außen zwei Schraubbuchsen\n- **Symbole:** Bögen = WLAN, kantiges B = Bluetooth, Dreizack = USB, Blitz an USB-C = Thunderbolt\n- **Daisy Chaining:** PC → Monitor 1 → Monitor 2, über DisplayPort oder Thunderbolt mit MST',
  geraetewahl:
    '- Wahl **und** Grund aus dem Fall: Wer arbeitet wo und womit?\n- **Thin Client:** Programme laufen auf dem Server, ohne Netz geht nichts\n- **QR-Code:** billig, braucht freie Sicht. **RFID:** ohne Sicht, mehrere auf einmal, teurer\n- **Tablet:** kleiner Bildschirm, keine getrennte Tastatur, wenige Anschlüsse\n- **Werte vergleichen:** Ein Wert, der überall gleich ist, entscheidet nichts\n- **CE:** Erklärung des Herstellers, Pflicht. **GS:** unabhängig geprüft, freiwillig. **IP54:** erste Ziffer Staub, zweite Wasser',
  ergonomie:
    '- Zu jeder Maßnahme sagen, **was sie bringt**\n- **Bildschirm:** Oberkante höchstens auf Augenhöhe, Fenster seitlich\n- **Notebook:** eigener Bildschirm, getrennte Tastatur und Maus, Dockingstation\n- **Beurteilen:** Mangel, Folge, Abhilfe\n- **Barrierefrei:** Was kann die Person gut? Sehen, hören, tasten, sprechen?',
  umwelt:
    '- **Strom sparen:** Steckdosenleiste nach Feierabend, Energiesparmodus in Pausen, sparsame Geräte beim Kauf\n- **Ökologisch** heißt Umwelt, nicht Geld: Betrieb gegen Herstellung und Entsorgung abwägen\n- **Aufrüsten** statt neu kaufen schont Rohstoffe\n- **80 PLUS:** Wirkungsgrad des Netzteils. **EU-Energielabel:** Klassen A (beste) bis G',
};
