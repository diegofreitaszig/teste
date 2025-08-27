#!/bin/bash

EDITOR_CMD="code --wait"  # Troque para seu editor preferido

# Busca arquivos .js dentro de src, ignorando style.js e styles.js
mapfile -t files < <(find src -type f -name "*.js" ! -name "style.js" ! -name "styles.js")

if [ ${#files[@]} -eq 0 ]; then
  echo "⚠️  Nenhum arquivo .js (exceto style.js/styles.js) encontrado em src/"
  exit 0
fi

while true; do
  echo ""
  echo "📂 Lista de arquivos .js (exceto style.js/styles.js):"
  
  # Lista os arquivos numerados
  for i in "${!files[@]}"; do
    echo "[$((i+1))] ${files[i]}"
  done

  echo ""
  read -p "Digite o número do arquivo para abrir no editor (ou 'q' para sair): " choice < /dev/tty
  choice=$(echo "$choice" | tr -d '[:space:]' | tr '[:upper:]' '[:lower:]')

  if [[ "$choice" == "q" ]]; then
    echo "👋 Saindo..."
    break
  fi

  # Verifica se é número válido
  if ! [[ "$choice" =~ ^[0-9]+$ ]]; then
    echo "❌ Entrada inválida. Digite um número ou 'q' para sair."
    continue
  fi

  if (( choice < 1 || choice > ${#files[@]} )); then
    echo "❌ Número fora do intervalo. Tente novamente."
    continue
  fi

  filepath="${files[$((choice-1))]}"
  echo "🔓 Abrindo: $filepath"
  $EDITOR_CMD "$filepath"
done

echo "🎉 Fim."
