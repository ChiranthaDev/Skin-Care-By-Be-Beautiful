@echo off
title Be Beautiful by Ishanio
pushd "%~dp0"
node scripts\start.mjs
if errorlevel 1 pause
popd
