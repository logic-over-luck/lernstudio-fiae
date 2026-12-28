// Feste Aufgaben, die ohne Zeichnung auskommen: Code lesen, Fehler finden, Wissen anwenden.
// Je Modus eine Datei; die Oberfläche teilen sie sich mit dem Trainer „Modellieren“ (FesteAufgaben.jsx).

import pruefungsnah from './code.js';
import erklaeren from './fehler.js';
import sprachen from './sprachen.js';
import datenbank from './datenbank.js';
import { RECHNEN } from './rechnen/index.js';
import { SICHERHEIT } from './sicherheit/index.js';
import { NETZWERK } from './netzwerk/index.js';
import { SOFTWARE } from './software/index.js';
import { PROJEKT } from './projekt/index.js';
import { HARDWARE } from './hardware/index.js';
import { KUNDE } from './kunde/index.js';
import { PRUEFUNGSTECHNIK } from './pruefungstechnik/index.js';
import { ZUSATZ } from './zusatz/index.js';

export const FESTE = { pruefungsnah, erklaeren, sprachen, datenbank, ...RECHNEN, ...SICHERHEIT, ...NETZWERK, ...SOFTWARE, ...PROJEKT, ...HARDWARE, ...KUNDE, ...PRUEFUNGSTECHNIK, ...ZUSATZ };
