#!/bin/sh
# Hébergement BlockHeroes sur le routeur (TP-Link M7350 + Rayhunter). Usage : blockheroes-web.sh start|stop
#  - jeu            : busybox httpd, port 8081, dossier /media/card/www
#  - portail captif : lighttpd, port 8082, redirige tout vers le jeu (les tests de connexion des
#                     systèmes, en HTTP, tombent dessus et ouvrent la page d'accueil)
#  - pare-feu       : le HTTP (port 80) des clients du Wi-Fi qui ne vise pas le routeur est envoyé
#                     sur le portail
#  - DNS hors ligne : sans connexion mobile (rmnet_data0 sans adresse), le routeur ne résout rien et
#                     les systèmes n'atteignent jamais leur adresse de test. Un 2e dnsmasq (port 5353)
#                     répond alors 10.255.255.1 à tous les noms, et le DNS des clients lui est envoyé.
#                     Avec une connexion mobile, ce détournement est retiré automatiquement.
# Une boucle revérifie les règles toutes les 20 s (le routeur peut les réinitialiser).
# Désactiver le portail seul : touch /media/card/sans-portail (puis relancer).
WWW=/media/card/www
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
  $D --pidfile /tmp/bhdns.pid --startas /usr/bin/dnsmasq -- -k --conf-file=/dev/null --pid-file= \
     --port=5353 --listen-address=192.168.0.1 --bind-interfaces --no-resolv --no-hosts \
     --address=/#/10.255.255.1 --address=/tplinkmifi.net/192.168.0.1 --address=/tplinkwifi.net/192.168.0.1
  cat > /tmp/bhfw.sh <<'EOS'
HTTP="PREROUTING -i bridge0 -p tcp --dport 80 ! -d 192.168.0.1 -j REDIRECT --to-ports 8082"
while true; do
  iptables -t nat -C $HTTP 2>/dev/null || iptables -t nat -I $HTTP
  for pr in udp tcp; do
    DNS="PREROUTING -i bridge0 -p $pr --dport 53 -j REDIRECT --to-ports 5353"
    if ifconfig rmnet_data0 2>/dev/null | grep -q "inet addr"; then
      iptables -t nat -D $DNS 2>/dev/null
    else
      iptables -t nat -C $DNS 2>/dev/null || iptables -t nat -I $DNS
    fi
  done
  # HTTPS vers l'adresse fictive : refus immédiat (le navigateur n'attend pas un délai et retombe sur le HTTP)
  iptables -C FORWARD -i bridge0 -d 10.255.255.1 -p tcp --dport 443 -j REJECT --reject-with tcp-reset 2>/dev/null || iptables -I FORWARD -i bridge0 -d 10.255.255.1 -p tcp --dport 443 -j REJECT --reject-with tcp-reset
  iptables -C FORWARD -i bridge0 -d 10.255.255.1 -p udp --dport 443 -j REJECT --reject-with icmp-port-unreachable 2>/dev/null || iptables -I FORWARD -i bridge0 -d 10.255.255.1 -p udp --dport 443 -j REJECT --reject-with icmp-port-unreachable
  sleep 20
done
EOS
  $D --pidfile /tmp/bhfw.pid --startas /bin/sh -- /tmp/bhfw.sh
  ;;
stop)
  for p in bhfw bhdns bhportail bhweb; do start-stop-daemon -K -p /tmp/$p.pid 2>/dev/null; done
  iptables -t nat -D PREROUTING -i bridge0 -p tcp --dport 80 ! -d 192.168.0.1 -j REDIRECT --to-ports 8082 2>/dev/null
  for pr in udp tcp; do iptables -t nat -D PREROUTING -i bridge0 -p $pr --dport 53 -j REDIRECT --to-ports 5353 2>/dev/null; done
  iptables -D FORWARD -i bridge0 -d 10.255.255.1 -p tcp --dport 443 -j REJECT --reject-with tcp-reset 2>/dev/null
  iptables -D FORWARD -i bridge0 -d 10.255.255.1 -p udp --dport 443 -j REJECT --reject-with icmp-port-unreachable 2>/dev/null
  ;;
*)
  echo "Usage : $0 start|stop" >&2; exit 1 ;;
esac
exit 0
