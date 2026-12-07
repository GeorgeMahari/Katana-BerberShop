#!/usr/bin/env bash
# Regenerează fonturile woff2 subset din _src/fonts. Rulează din rădăcina proiectului.
set -e
PY=tools/.venv/Scripts/python
S=_src/fonts; O=assets/fonts
LATIN="U+0020-007E,U+00A0-00FF,U+0100-017F,U+0218-021B,U+2010-2027,U+2030-203A,U+2190-2193,U+20AC,U+2116"
CYR="U+0400-045F,U+0490-0491,U+2116"
JP="カタナ刀居合武器変身師範道場侍"
sub(){ $PY -m fontTools.subset "$1" --output-file="$2" --flavor=woff2 --layout-features='*' --no-hinting --desubroutinize "${@:3}"; }
sub $S/Anton-Regular.ttf $O/anton-latin.woff2 --unicodes="$LATIN"
sub $S/Archivo.ttf       $O/archivo-latin.woff2 --unicodes="$LATIN"
$PY -m fontTools.varLib.instancer $S/Oswald.ttf wght=700 -o $S/Oswald-Bold.ttf -q
sub $S/Oswald-Bold.ttf        $O/oswald-cyr.woff2 --unicodes="$CYR"
sub $S/Golos.ttf         $O/golos-cyr.woff2 --unicodes="$CYR"
sub $S/DelaGothicOne-Regular.ttf $O/dela-jp.woff2 --text="$JP"
ls -la $O
