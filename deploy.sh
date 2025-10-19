#!/bin/bash

# Script de déploiement pour le portfolio de Lucie Thiebault

echo "🚀 Déploiement du portfolio de Lucie Thiebault..."

# Construction du projet
echo "📦 Construction du projet..."
npm run build

# Vérification que la construction s'est bien passée
if [ $? -eq 0 ]; then
    echo "✅ Construction réussie!"
    echo "📁 Les fichiers sont dans le dossier 'dist/'"
    echo ""
    echo "🌐 Pour déployer:"
    echo "   1. Uploadez le contenu du dossier 'dist/' sur votre serveur"
    echo "   2. Ou utilisez un service comme Netlify, Vercel, ou GitHub Pages"
    echo ""
    echo "📊 Taille du build:"
    du -sh dist/
else
    echo "❌ Erreur lors de la construction"
    exit 1
fi
