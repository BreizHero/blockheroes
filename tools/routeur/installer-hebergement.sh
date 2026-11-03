#!/bin/sh
# Héberge BlockHeroes sur le routeur (TP-Link M7350 + Rayhunter) : le script de démarrage de
# Rayhunter appelle /media/card/blockheroes-web.sh (jeu, portail captif, pare-feu).
# Idempotent : à relancer après une mise à jour de Rayhunter (qui réécrit ce script de démarrage).
# Retour en arrière : cp /data/rayhunter_daemon.orig /etc/init.d/rayhunter_daemon
F=${1:-/etc/init.d/rayhunter_daemon}
ORIG=${ORIG:-/data/rayhunter_daemon.orig}
T=/tmp/rayhunter_daemon.new
WEB=/media/card/blockheroes-web.sh

[ -f "$F" ] || { echo "Introuvable : $F"; exit 1; }
if grep -q blockheroes-web "$F"; then
  # déjà modifié : on repart de l'original pour mettre à jour les lignes ajoutées
  [ -f "$ORIG" ] || { echo "Sauvegarde $ORIG introuvable, rien n'est changé."; exit 1; }
  cp "$ORIG" "$T"
else
  [ -f "$ORIG" ] || cp "$F" "$ORIG"
  cp "$F" "$T"
fi

busybox sed -i '/^start)/,/;;/ s@^\( *\)echo "done"@\1# blockheroes-web\n\1[ -f '$WEB' ] \&\& sh '$WEB' start || true\n\1echo "done"@' "$T"
busybox sed -i '/^  stop)/,/;;/ s@^\( *\)echo "done"@\1# blockheroes-web\n\1[ -f '$WEB' ] \&\& sh '$WEB' stop || true\n\1echo "done"@' "$T"

grep -c '# blockheroes-web' "$T" | grep -q '^2$' || { echo "Modification inattendue, rien n'est changé."; exit 1; }
sh -n "$T" || { echo "Erreur de syntaxe, rien n'est changé."; exit 1; }
cat "$T" > "$F" && rm -f "$T"
echo "Installé. Pour l'appliquer sans redémarrer : sh $WEB start"
