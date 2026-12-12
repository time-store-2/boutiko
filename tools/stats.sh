#!/usr/bin/env bash
# Nombre de téléchargements de l'APK Boutiko, par version (source : GitHub Releases).
# Les visites du site sont dans Cloudflare → Web Analytics.
gh api repos/time-store-2/boutiko/releases --jq '.[] | "\(.tag_name)\t\(.published_at[:10])\t\([.assets[] | select(.name|endswith(".apk")) | .download_count] | add // 0) téléchargements"'
echo "Total : $(gh api repos/time-store-2/boutiko/releases --jq '[.[].assets[] | select(.name|endswith(".apk")) | .download_count] | add // 0')"
