@echo off
chcp 65001 > nul
echo ========================================================
echo   Iniciando EDT Sonora Montana - Etapa 1
echo ========================================================
echo.

if exist "public\EDT_Sonora_Montana_Offline.html" (
    echo Abriendo versión autónoma sin dependencias en tu navegador...
    start "" "public\EDT_Sonora_Montana_Offline.html"
    exit /b
)

if exist "dist-standalone\EDT_Sonora_Montana_Standalone.html" (
    echo Abriendo versión autónoma sin dependencias en tu navegador...
    start "" "dist-standalone\EDT_Sonora_Montana_Standalone.html"
    exit /b
)

if exist "EDT_Sonora_Montana_Offline.html" (
    echo Abriendo versión autónoma sin dependencias en tu navegador...
    start "" "EDT_Sonora_Montana_Offline.html"
    exit /b
)

echo Buscando Python para iniciar servidor local...
python servidor_local.py
if errorlevel 1 (
    echo.
    echo No se detecto Python configurado. Abriendo index.html...
    start "" "dist\index.html"
)
pause
