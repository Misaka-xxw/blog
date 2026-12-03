@echo off
setlocal
node "%~dp0tools\blog.mjs" %*
set "blog_exit=%errorlevel%"
if not "%blog_exit%"=="0" if "%~1"=="" pause
exit /b %blog_exit%
