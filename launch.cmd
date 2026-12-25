@echo off
setlocal
cd /d "%~dp0"

if not exist "node_modules\electron\dist\electron.exe" (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 goto :fail
  if not exist "node_modules\electron\dist\electron.exe" (
    node node_modules\electron\install.js
    if errorlevel 1 goto :fail
  )
)

if not exist "host\bin\jelly-host.exe" (
  echo Audio engine missing. Building host...
  set "LLVM_BIN=D:\VS\VC\Tools\Llvm\x64\bin"
  set "PATH=D:\VS\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin;D:\VS\Common7\IDE\CommonExtensions\Microsoft\CMake\Ninja;%PATH%"
  call npm run host:build
  if errorlevel 1 goto :fail
)

call npm run dev
if errorlevel 1 goto :fail
exit /b 0

:fail
echo.
echo Strudel Jelly failed to start.
pause
exit /b 1
