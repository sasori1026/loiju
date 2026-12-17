#!/usr/bin/env python3
"""
Lanzador de ventana de escritorio nativa para EDT Sonora Montana.
Requiere pywebview:
    pip install pywebview
Uso:
    python app_desktop.py
"""
import os
import sys

def main():
    try:
        import webview
    except ImportError:
        print("\n[!] Falta instalar pywebview.")
        print("    Ejecuta en tu terminal: pip install pywebview\n")
        sys.exit(1)

    html_file = ""
    if os.path.exists("dist-standalone/index.html"):
        html_file = os.path.abspath("dist-standalone/index.html")
    elif os.path.exists("dist/index.html"):
        html_file = os.path.abspath("dist/index.html")
    else:
        print("[*] No se encontró el archivo compilado. Ejecutando compilación...")
        os.system("npm run build:standalone")
        html_file = os.path.abspath("dist-standalone/index.html")

    print(f"[*] Lanzando ventana de escritorio con: {html_file}")
    webview.create_window(
        title="EDT & Diccionario Técnico - Sonora Montana Etapa 1",
        url=html_file,
        width=1380,
        height=880,
        resizable=True,
        min_size=(960, 640)
    )
    webview.start()

if __name__ == "__main__":
    main()
