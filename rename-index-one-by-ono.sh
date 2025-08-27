#!/bin/bash

# Script para renomear cada index.js para index.jsx dentro da pasta src/

echo "🔍 Procurando arquivos index.js dentro de src/..."

# Encontra os arquivos em src/
find src -type f -name "index.js" | while read filepath; do
  echo ""
  echo "📄 Encontrado: $filepath"
  
  # Novo nome com .jsx
  newpath="${filepath%.js}.jsx"

  echo "🔁 Renomeando para: $newpath"
  mv "$filepath" "$newpath"

  echo "✅ Renomeado com sucesso."
done

echo ""
echo "🎉 Todos os arquivos em src/ foram processados!"
