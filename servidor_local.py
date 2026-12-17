#!/usr/bin/env python3
"""
Servidor HTTP local rápido para la aplicación EDT Sonora Montana.
Uso:
    python servidor_local.py
"""
import http.server
import socketserver
import os
import webbrowser

PORT = 8000
DIRECTORY = "dist-standalone" if os.path.exists("dist-standalone") else "dist"

if not os.path.exists(DIRECTORY):
    print("Generando compilación previa...")
    os.system("npm run build:standalone")
    DIRECTORY = "dist-standalone"

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

print("=" * 60)
print(" Servidor Local - EDT Sonora Montana - Etapa 1")
print(f" Sirviendo archivos desde: ./{DIRECTORY}")
print(f" Abriendo navegador en: http://localhost:{PORT}")
print(" Presiona Ctrl + C en la terminal para finalizar.")
print("=" * 60)

try:
    webbrowser.open(f"http://localhost:{PORT}")
except Exception:
    pass

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido con éxito.")
