"""Génère les fichiers audio avec Piper (voix neuronale hors ligne, sans quota) :
   PYTHONPATH=<piper> python3 tools/voix/generer_piper.py <modele.onnx> <langue>
Les phrases viennent de phrases.mjs ; chaque fichier est src/voix/<langue>/<empreinte>.mp3 (mono, 32 kbps). Reprend là où il s'est arrêté."""
import json, os, subprocess, sys, wave
from piper import PiperVoice

modele, code = sys.argv[1], sys.argv[2]
racine = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
dossier = os.path.join(racine, "src", "voix", code)
os.makedirs(dossier, exist_ok=True)
phrases = json.loads(subprocess.check_output(["node", "-e", f"import('./tools/voix/phrases.mjs').then(async m=>console.log(JSON.stringify(await m.phrases('{code}'))))"], cwd=racine))
voix = PiperVoice.load(modele)
a_faire = [p for p in phrases if not os.path.exists(os.path.join(dossier, p["fichier"]))]
print(f"{code} : {len(a_faire)} phrases à générer", flush=True)
for i, p in enumerate(a_faire, 1):
    wav = os.path.join(dossier, p["fichier"] + ".wav")
    with wave.open(wav, "wb") as f:
        voix.synthesize_wav(p["texte"], f)
    subprocess.run(["ffmpeg", "-loglevel", "quiet", "-y", "-i", wav, "-ac", "1", "-b:a", "32k", os.path.join(dossier, p["fichier"])], check=True)
    os.remove(wav)
    if i % 25 == 0: print(f"{i}/{len(a_faire)}", flush=True)
print("terminé", flush=True)
