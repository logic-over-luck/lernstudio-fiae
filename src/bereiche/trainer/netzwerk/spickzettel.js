// Kurze Merkregeln je Übungsart des Trainers „Netzwerk wie in der Prüfung“. Ausführlich steht alles im Lernplan (AP1-14).

export const SPICKZETTEL = {
  osi:
    '- **1 Bitübertragung** (Physical): Kabel, Buchse\n- **2 Sicherung** (Data Link): Ethernet, MAC-Adresse\n- **3 Vermittlung** (Network): IP, IP-Adresse\n- **4 Transport:** TCP, UDP, Port\n- **7 Anwendung** (Application): DNS, DHCP, HTTP, HTTPS\n- **SSH** (Port 22) ist verschlüsselt, Telnet und Serial nicht\n- **Ports:** 80 HTTP, 443 HTTPS, 53 DNS, 25 SMTP, 143 IMAP, 110 POP3, 21 FTP, 23 Telnet, 3389 RDP\n- **TCP:** Verbindung und Bestätigung, zuverlässig. **UDP:** ohne beides, schnell',
  netzgeraete:
    '- **Switch:** verbindet Geräte im selben Netz. **Router:** verbindet verschiedene Netze\n- **Access Point:** bringt WLAN-Geräte ins Netz. **Firewall:** lässt nur erlaubten Verkehr durch\n- **PSK (Personal):** ein Schlüssel für alle. **Enterprise:** jeder meldet sich einzeln an, geprüft vom RADIUS-Server\n- **2,4 GHz** reicht weiter, **5 und 6 GHz** sind schneller',
  kabel:
    '- **S** Geflecht, **F** Folie, **U** ohne. Vor dem Schrägstrich: ganzes Kabel, danach: jedes Paar, **TP** = Twisted Pair\n- **1 Gbit/s:** Cat 5e. **10 Gbit/s** auf 100 m: Cat 6a\n- **Lichtwellenleiter:** weite Strecken, keine Störung durch Strom\n- Günstigstes Kabel: erst prüfen, was **alle** Bedingungen erfüllt, dann der Preis',
  ipv4:
    '- **Blockgröße** = 256 − letzte Zahl der Maske\n- **Netzadresse:** Anfang des Blocks. **Broadcast:** letzte Adresse des Blocks\n- **Nutzbar:** Blockgröße − 2\n- /24 = .0, /25 = .128, /26 = .192, /27 = .224, /28 = .240, /29 = .248, /30 = .252\n- **Privat:** 10.x.x.x, 172.16.x.x bis 172.31.x.x, 192.168.x.x\n- **Teilen:** 1 Bit mehr im Präfix = 2 Teilnetze, 2 Bit = 4, 3 Bit = 8. Jedes Bit halbiert die Blockgröße',
  ipv6adressen:
    '- **128 Bit**, acht Blöcke zu vier Hexadezimalziffern, jeder Block 16 Bit\n- **Ausschreiben:** fehlende Blöcke bei `::` mit 0000 füllen, jeden Block vorn auf vier Ziffern\n- **Kürzen:** führende Nullen weg, die längste Nullfolge einmal durch `::` ersetzen\n- **/64:** die ersten vier Blöcke sind das Netz\n- **fe80** = Link-Local, **::1** = Loopback\n- **2** oder **3** am Anfang = global, **fd** = Unique Local (nur in der Firma), **ff** = Multicast',
  dhcparp:
    '- **MAC-Adresse:** 48 Bit, erste Hälfte vom Hersteller. „Physische Adresse“ in `ipconfig /all`\n- **DHCP** vergibt IP-Adresse, Maske, Gateway, DNS-Server\n- **Ablauf (DORA):** Discover, Offer, Request, Acknowledge\n- **169.254.x.x:** Es kam keine Adresse vom DHCP-Server\n- **ARP** findet zur IP-Adresse die MAC-Adresse, `arp -a` zeigt die Liste\n- Neue Adresse unter Windows: `ipconfig /release`, dann `ipconfig /renew`',
  netzfehler:
    '- **Reihenfolge:** Kabel und LED → eigene Adresse → Gateway → Adresse im Internet → Name → Anwendung\n- Der Fehler liegt zwischen dem letzten Test, der klappt, und dem ersten, der scheitert\n- `ipconfig` eigene Adresse, `ping` erreichbar?, `tracert` Weg, `nslookup` Name\n- **ping deuten:** Verlust, hohe oder stark schwankende Zeiten, dazu die **Folge** nennen\n- Zu jedem Fehler: Woran sehe ich ihn? Was tue ich dagegen?',
};
