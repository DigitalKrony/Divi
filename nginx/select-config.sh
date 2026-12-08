#!/bin/sh

set -eu

certificate=/etc/letsencrypt/live/divi.funedikly.com/fullchain.pem
private_key=/etc/letsencrypt/live/divi.funedikly.com/privkey.pem

if [ -s "$certificate" ] && [ -s "$private_key" ]; then
    cp /etc/nginx/configs/nginx.tls.conf /etc/nginx/conf.d/default.conf
    echo "Let's Encrypt certificate found; enabling HTTPS."
else
    cp /etc/nginx/configs/nginx.http.conf /etc/nginx/conf.d/default.conf
    echo "Let's Encrypt certificate not found; starting HTTP for ACME setup."
fi
