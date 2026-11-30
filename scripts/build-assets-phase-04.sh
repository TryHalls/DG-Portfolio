#!/usr/bin/env bash
# Rebuilds the public derivatives from the private source folder. Originals never enter the repository.
# Needs ffmpeg and python3. The landing capture has its own script (capture-landing.mjs).
# Usage: scripts/build-assets-phase-04.sh ~/Proyectos/DG-Brand-Source
set -euo pipefail

SRC=${1:?Falta la ruta de la carpeta privada de materiales}
ROOT=$(cd "$(dirname "$0")/.." && pwd)
OUT=$ROOT/src/assets/trabajos
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

ff() { ffmpeg -hide_banner -loglevel error -y "$@"; }
webp() { # input output filter [input options...]
  local in=$1 out=$2 filter=$3; shift 3
  ff "$@" -i "$in" -frames:v 1 -vf "$filter" -map_metadata -1 -c:v libwebp -quality 82 -compression_level 6 "$out"
}
mkdir -p "$OUT"/{identidad-dg,pausa-cafe,error-404,calculated-motion,anuncio-de-boligrafos,videocurriculum,perfil}

echo 'Identidad DG'
ID=$SRC/01_Identidad_DG/recursos_extraidos
ff -i "$ID/05_Favicon_DG_64.png" -map_metadata -1 "$OUT/identidad-dg/favicon-64.png"
ff -i "$ID/05_Favicon_DG_256.png" -vf scale=180:180:flags=lanczos -map_metadata -1 "$OUT/identidad-dg/favicon-180.png"
webp "$ID/dylan_foto_personal.png" "$OUT/perfil/retrato.webp" scale=720:-2:flags=lanczos

echo 'Pausa Café'
PC=$SRC/02_Pausa_Cafe/recursos_extraidos
webp "$PC/1.png" "$OUT/pausa-cafe/logo.webp" scale=900:900:flags=lanczos
webp "$PC/2.png" "$OUT/pausa-cafe/cartel.webp" scale=990:1400:flags=lanczos
CLIP=$PC/Espresso_pouring_into_cup_c2c7baf0.mp4
ff -i "$CLIP" -map_metadata -1 -vf scale=540:960:flags=lanczos -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p \
  -c:a aac -b:a 96k -movflags +faststart "$OUT/pausa-cafe/clip-espresso.mp4"
webp "$CLIP" "$OUT/pausa-cafe/clip-espresso-poster.webp" scale=540:960:flags=lanczos -ss 4.2

echo 'Masterclass (tres partes, sin fragmentos de terceros)'
MC="$SRC/04_Masterclass_IA/recursos_extraidos/WhatsApp Video 2026-11-30 at 4.10.06 PM.mp4"
# Ranges kept, in seconds of the original. Left out: 171.1-177.6 (cartoon title card and film clip),
# 424.7-445.0 (meme, film credits, countdown and clapperboard graphic) and 472.6-end (cartoon).
twopass() { # name start end video_kbps audio_kbps
  local common=(-ss "$2" -to "$3" -i "$MC" -map_metadata -1 -vf scale=640:360:flags=lanczos,fps=24
    -c:v libx264 -preset slower -b:v "$4k" -pix_fmt yuv420p -passlogfile "$TMP/$1")
  ff "${common[@]}" -pass 1 -an -f null /dev/null
  ff "${common[@]}" -pass 2 -c:a aac -ac 1 -b:a "$5k" -movflags +faststart "$OUT/pausa-cafe/$1.mp4"
}
twopass masterclass-1 0 171.1 222 48
twopass masterclass-2 177.6 424.7 144 40
ff -ss 445.0 -to 472.6 -i "$MC" -map_metadata -1 -c:v libx264 -preset slower -crf 24 -pix_fmt yuv420p \
  -c:a aac -b:a 96k -movflags +faststart "$OUT/pausa-cafe/masterclass-3.mp4"
webp "$MC" "$OUT/pausa-cafe/masterclass-1-poster.webp" scale=640:360:flags=lanczos -ss 90
webp "$MC" "$OUT/pausa-cafe/masterclass-2-poster.webp" scale=640:360:flags=lanczos -ss 308
webp "$MC" "$OUT/pausa-cafe/masterclass-3-poster.webp" scale=848:478:flags=lanczos -ss 462

echo 'Error 404'
python3 -I "$ROOT/scripts/pdf-jpeg-extract.py" "$SRC/05_Error_404/02_Cuento_Ilustrado_Error404_DG.pdf" "$TMP"
# File order matches the story: 01 cover/chapter 1, 05 chapter 5, 08 chapter 8.
# The 16 px inset removes the white rounded corners baked into the artwork (and a white rule under the cover).
webp "$TMP/img-01.jpg" "$OUT/error-404/plano-t01.webp" crop=1156:1434:16:16,scale=720:-2:flags=lanczos
webp "$TMP/img-05.jpg" "$OUT/error-404/plano-t05.webp" crop=iw-32:ih-32:16:16,scale=720:-2:flags=lanczos
webp "$TMP/img-08.jpg" "$OUT/error-404/plano-t06.webp" crop=iw-32:ih-32:16:16,scale=720:-2:flags=lanczos

echo 'Calculated Motion'
ff -i "$SRC/06_Branding_sonoro/Calculated_Motion.mp3" -map 0:a -map_metadata -1 -c:a copy -id3v2_version 0 \
  "$OUT/calculated-motion/calculated-motion.mp3"

echo 'Anuncio de bolígrafos (sin el tramo 30,9-41,12 s: material con correo y usuario de terceros)'
AD="$SRC/03_Anuncio_boligrafos/recursos_extraidos/Anuncio Boligrafo.mp4"
ff -i "$AD" -filter_complex "\
[0:v]trim=0:30.9,setpts=PTS-STARTPTS[v0];[0:a]atrim=0:30.9,asetpts=PTS-STARTPTS[a0];\
[0:v]trim=start=41.12,setpts=PTS-STARTPTS[v1];[0:a]atrim=start=41.12,asetpts=PTS-STARTPTS[a1];\
[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" -map '[v]' -map '[a]' -map_metadata -1 \
  -c:v libx264 -preset slow -crf 25 -maxrate 440k -bufsize 880k -pix_fmt yuv420p \
  -c:a aac -b:a 96k -movflags +faststart "$OUT/anuncio-de-boligrafos/anuncio.mp4"
webp "$AD" "$OUT/anuncio-de-boligrafos/fotograma-1.webp" null -ss 13.0
webp "$AD" "$OUT/anuncio-de-boligrafos/fotograma-2.webp" null -ss 29.2
webp "$AD" "$OUT/anuncio-de-boligrafos/fotograma-3.webp" null -ss 79.5

echo 'Videocurrículum: solo los fotogramas 01 (apertura) y 03 (cierre). El vídeo no se publica.'
CV=$SRC/07_Videocurriculum/VideoCV_Dylan_Gil_Londono_Final.mp4
webp "$CV" "$OUT/videocurriculum/fotograma-apertura.webp" scale=1280:720:flags=lanczos -ss 2.0
webp "$CV" "$OUT/videocurriculum/fotograma-cierre.webp" scale=1280:720:flags=lanczos -ss 58.0

echo 'Límites: imagen 2 MB, vídeo y audio 6 000 000 bytes'
fail=0
while IFS= read -r -d '' file; do
  size=$(stat -c %s "$file")
  case $file in *.mp4|*.mp3) limit=6000000 ;; *) limit=2000000 ;; esac
  printf '%9d  %s\n' "$size" "${file#"$ROOT"/}"
  if (( size > limit )); then echo "SUPERA EL LÍMITE: $file" >&2; fail=1; fi
done < <(find "$OUT" -type f -print0 | sort -z)
exit $fail
