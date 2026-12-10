@echo off
REM QROrder client demo - LAN server (phone + PC)
cd /d "%~dp0"
echo Starting QROrder demo on port 8322 ...
echo.
echo  PC browser:  http://localhost:8322/showcase.html   (4 designs side by side)
echo  Customer:    http://localhost:8322/index.html
echo  Admin:       http://localhost:8322/admin.html
echo  Phone se:    http://YOUR-PC-LAN-IP:8322/showcase.html   (ipconfig se IP lo)
echo.
echo  LIVE SYNC demo: index.html (customer) + admin.html (admin) DO ALE tabs kholo.
echo  Customer order place karo - admin me turant dikhega. Admin status badlo -
echo  customer ki progress bar live update hogi.
echo.
python -m http.server 8322
pause
