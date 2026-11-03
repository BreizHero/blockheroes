#!/bin/sh
# Hébergement BlockHeroes sur le routeur (TP-Link M7350 + Rayhunter). Usage : blockheroes-web.sh start|stop
#  - jeu            : busybox httpd, port 8081, dossier /media/card/www
#  - portail captif : lighttpd, port 8082, redirige tout vers le jeu (les tests de connexion des
#                     systèmes, en HTTP, tombent dessus et ouvrent la page d'accueil)
#  - pare-feu       : le HTTP (port 80) des clients du Wi-Fi qui ne vise pas le routeur est envoyé
#                     sur le portail ; la règle est revérifiée toutes les 20 s (le routeur peut
#                     réinitialiser ses règles quand la 4G se connecte)
# Désactiver le portail seul : touch /media/card/sans-portail (puis relancer).
WWW=/media/card/www
REGLE="PREROUTING -i bridge0 -p tcp --dport 80 ! -d 192.168.0.1 -j REDIRECT --to-ports 8082"
D="start-stop-daemon -S -b --make-pidfile"

case "$1" in
start)
  [ -d "$WWW" ] || exit 0
  $D --pidfile /tmp/bhweb.pid --startas /bin/busybox -- httpd -f -p 8081 -h "$WWW"
  [ -e /media/card/sans-portail ] && exit 0
  cat > /tmp/bhportail.conf <<EOC
server.modules = ( "mod_setenv", "mod_redirect" )
server.document-root = "$WWW"
server.port = 8082
setenv.add-response-header = ( "Cache-Control" => "no-store, no-cache, max-age=0" )
url.redirect = ( "^/(.*)\$" => "http://192.168.0.1:8081/" )
EOC
  $D --pidfile /tmp/bhportail.pid --startas /usr/sbin/lighttpd -- -D -f /tmp/bhportail.conf
  $D --pidfile /tmp/bhfw.pid --startas /bin/sh -- -c "while true; do iptables -t nat -C $REGLE 2>/dev/null || iptables -t nat -I $REGLE; sleep 20; done"
  ;;
stop)
  for p in bhfw bhportail bhweb; do start-stop-daemon -K -p /tmp/$p.pid 2>/dev/null; done
  iptables -t nat -D $REGLE 2>/dev/null
  ;;
*)
  echo "Usage : $0 start|stop" >&2; exit 1 ;;
esac
exit 0
