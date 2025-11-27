#!/bin/bash

echo "🔧 Ativando ambiente virtual..."
source venv/bin/activate

echo "📦 Instalando dependências (se necessário)..."
pip install -r requirements.txt

echo "🚀 Iniciando o servidor Flask..."
python app.py
