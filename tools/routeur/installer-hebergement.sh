#!/bin/sh
# Héberge BlockHeroes sur le routeur (TP-Link M7350 + Rayhunter) : ajoute un serveur web
# (busybox httpd, port 8081, dossier /media/card/www) au script de démarrage de Rayhunter.
# Idempotent : à relancer après une mise à jour de Rayhunter (qui réécrit ce script).
# Retour en arrière : cp /data/rayhunter_daemon.orig /etc/init.d/rayhunter_daemon
F=${1:-/etc/init.d/rayhunter_daemon}
ORIG=${ORIG:-/data/rayhunter_daemon.orig}
T=/tmp/rayhunter_daemon.new

[ -f "$F" ] || { echo "Introuvable : $F"; exit 1; }
if grep -q blockheroes-web "$F"; then echo "Déjà installé."; exit 0; fi
[ -f "$ORIG" ] || cp "$F" "$ORIG"
cp "$F" "$T"

busybox sed -i '/^start)/,/;;/ s|^\( *\)echo "done"|\1# blockheroes-web\n\1start-stop-daemon -S -b --make-pidfile --pidfile /tmp/bhweb.pid --startas /bin/busybox -- httpd -f -p 8081 -h /media/card/www\n\1echo "done"|' "$T"
busybox sed -i '/^  stop)/,/;;/ s|^\( *\)echo "done"|\1# blockheroes-web\n\1start-stop-daemon -K -p /tmp/bhweb.pid\n\1echo "done"|' "$T"

grep -c blockheroes-web "$T" | grep -q '^2$' || { echo "Modification inattendue, rien n'est changé."; exit 1; }
sh -n "$T" || { echo "Erreur de syntaxe, rien n'est changé."; exit 1; }
cat "$T" > "$F" && rm -f "$T"
echo "Installé. Relance : $F restart"
