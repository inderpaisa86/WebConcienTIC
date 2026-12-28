"""Genera los audios de las cápsulas de TutorIA con Microsoft Azure AI Speech.

Qué hace: lee guion-locucion.json y crea un MP3 por intervención con la voz
es-CO-GonzaloNeural (Guardianes masculinos) o es-CO-SalomeNeural (Detective DQ y Emi).
Al final escribe audio/manifest.json, que el prototipo lee para reproducir los audios.

Cómo usarlo (lo ejecuta quien administra la cuenta de Azure):
  1. Crear un recurso «Speech» en el portal de Azure (el plan gratuito F0 alcanza).
  2. En la terminal, guardar la clave y la región como variables de entorno.
     La clave nunca se escribe en este archivo ni se comparte por chat:
        export AZURE_SPEECH_KEY="..."      (Windows: set AZURE_SPEECH_KEY=...)
        export AZURE_SPEECH_REGION="eastus"
  3. Ejecutar:  python generar_audios_azure.py
  4. Subir la carpeta audio/ junto al prototipo (index.html).

Volumen: unos 8.000 caracteres para las 3 cápsulas listas; el plan gratuito
de Azure incluye 0,5 millones de caracteres de voz neuronal al mes.
Solo usa la librería estándar de Python 3.
"""
import json
import os
import sys
import time
import urllib.request
from xml.sax.saxutils import escape

KEY = os.environ.get("AZURE_SPEECH_KEY")
REGION = os.environ.get("AZURE_SPEECH_REGION")
if not KEY or not REGION:
    sys.exit("Falta AZURE_SPEECH_KEY o AZURE_SPEECH_REGION en las variables de entorno.")

URL = f"https://{REGION}.tts.speech.microsoft.com/cognitiveservices/v1"
BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, "audio")
os.makedirs(OUT, exist_ok=True)

with open(os.path.join(BASE, "guion-locucion.json"), encoding="utf-8") as f:
    guion = json.load(f)

manifest = {}
for i, item in enumerate(guion, 1):
    destino = os.path.join(BASE, item["archivo"])
    if not os.path.exists(destino):
        ssml = (
            "<speak version='1.0' xml:lang='es-CO'>"
            f"<voice name='{item['voz']}'><prosody rate='0%'>{escape(item['texto'])}</prosody></voice>"
            "</speak>"
        )
        req = urllib.request.Request(
            URL,
            data=ssml.encode("utf-8"),
            headers={
                "Ocp-Apim-Subscription-Key": KEY,
                "Content-Type": "application/ssml+xml",
                "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
                "User-Agent": "tutoria-concientic",
            },
        )
        for intento in range(3):
            try:
                with urllib.request.urlopen(req, timeout=60) as r, open(destino, "wb") as out:
                    out.write(r.read())
                break
            except Exception as e:  # noqa: BLE001
                if intento == 2:
                    sys.exit(f"No se pudo generar {item['clave']}: {e}")
                time.sleep(2 + intento * 3)
        time.sleep(0.3)
    manifest[item["clave"]] = item["archivo"]
    print(f"{i}/{len(guion)}  {item['personaje']:<13} {item['archivo']}")

with open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=1)
print(f"Listo: {len(manifest)} audios y audio/manifest.json")
