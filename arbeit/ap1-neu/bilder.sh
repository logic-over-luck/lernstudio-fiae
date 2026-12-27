#!/bin/bash
# Bilder der Übungen je Thema: bilder.sh C7 C9
cd /home/claude/lernstudio-fiae; export LERNSTUDIO_AUS=/tmp/galerie_build.html; node tools/build.mjs >/dev/null || exit 1
declare -A M=([C4]=anwendungsfall [C5]=klasse [C6]=aktivitaet [C7]=er [C8]=datenbank [C9]=masken)
for c in "$@"; do m=${M[$c]}; [ -z "$m" ] && continue; rm -rf /home/claude/arbeit/uebungen/$c; node tools/modell-galerie.mjs $m ap1 /home/claude/arbeit/uebungen/$c | wc -l; done
