@echo off
setlocal
set "CODE=0"
title Virshow blog
cd /d "%~dp0"
if not exist "package.json" goto :norepo

echo [check] Node.js version
node "scripts\check-node.mjs" 22.23.0
if errorlevel 1 goto :badnode

where pnpm >nul 2>nul
if errorlevel 1 goto :nopnpm

rem keep pnpm from switching to the pinned packageManager version, which fails on some Windows setups
set "npm_config_manage_package_manager_versions=false"

if exist "node_modules" goto :installed
echo [install] pnpm install via npmmirror, hoisted layout
call pnpm install --node-linker=hoisted --config.dangerously-allow-all-builds=true --registry=https://registry.npmmirror.com/
if errorlevel 1 goto :installfail
goto :dispatch

:installed
echo [install] node_modules already present, skip

:dispatch
set "ACTION=dev"
if /i "%~1"=="build" set "ACTION=build"
if /i "%~1"=="preview" set "ACTION=preview"
set "OPENFLAG="
if /i "%~1"=="open" set "OPENFLAG=--open"
if /i "%~1"=="lan" set "OPENFLAG=--host"
echo %~1|findstr /r "^[0-9][0-9]*$" >nul
if not errorlevel 1 set "OPENFLAG=--port %~1"
if /i "%ACTION%"=="build" goto :build
if /i "%ACTION%"=="preview" goto :preview

set "CHOKIDAR_USEPOLLING=1"
if /i "%~1"=="nopoll" set "CHOKIDAR_USEPOLLING="
echo [serve] dev server: http://localhost:4321   (arg: open / lan / port number / nopoll)
echo         Ctrl+C to stop
echo.
call pnpm dev %OPENFLAG%
goto :end

:build
echo [build] pnpm build, output goes to dist
call pnpm build
if errorlevel 1 goto :buildfail
echo [build] done, dist is ready to upload
goto :end

:preview
echo [serve] preview the built site: http://localhost:4321
echo         Ctrl+C to stop
echo.
call pnpm preview %OPENFLAG%
goto :end

:norepo
echo [error] package.json not found, run this script from inside the blog folder
set "CODE=1"
goto :end

:nopnpm
echo [error] pnpm not found. Install it with: npm install -g pnpm
set "CODE=1"
goto :end

:badnode
echo [error] Node.js is too old for this template, which needs 22.23.0 or newer
set "CODE=1"
goto :end

:installfail
echo [error] pnpm install failed, see the log above
set "CODE=1"
goto :end

:buildfail
echo [error] build failed, see the log above
set "CODE=1"

:end
exit /b %CODE%