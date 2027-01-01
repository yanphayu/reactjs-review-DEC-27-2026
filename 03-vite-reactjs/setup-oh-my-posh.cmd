
@echo off
setlocal EnableExtensions
title Oh My Posh - One Click Installer
color 0A

echo.
echo ==========================================
echo       OH MY POSH - ONE CLICK SETUP
echo ==========================================
echo.

:: Check Winget
where.exe winget >nul 2>&1
if errorlevel 1 goto NO_WINGET

:: Install Oh My Posh if missing
echo [1/5] Checking Oh My Posh...

call :FindOMP
if not defined OMP_EXE (
    echo Installing Oh My Posh...
    winget install --id JanDeDobbeleer.OhMyPosh -e --accept-package-agreements --accept-source-agreements
    if errorlevel 1 goto INSTALL_ERROR

    set "PATH=%LOCALAPPDATA%\Microsoft\WinGet\Links;%LOCALAPPDATA%\Microsoft\WindowsApps;%PATH%"
    call :FindOMP
)
if not defined OMP_EXE goto OMP_ERROR

echo Found: %OMP_EXE%

:: Install Clink if missing
echo.
echo [2/5] Checking Clink...

call :FindClink
if not defined CLINK_BAT (
    echo Installing Clink...
    winget install --id chrisant996.Clink -e --accept-package-agreements --accept-source-agreements
    if errorlevel 1 goto INSTALL_ERROR

    set "PATH=%ProgramFiles(x86)%\clink;%PATH%"
    call :FindClink
)
if not defined CLINK_BAT goto CLINK_ERROR

echo Found: %CLINK_BAT%

:: Install font
echo.
echo [3/5] Installing Meslo Nerd Font...
"%OMP_EXE%" font install meslo
if errorlevel 1 echo WARNING: Font installation may need attention.

:: Export Paradox theme
echo.
echo [4/5] Creating Paradox theme...

if not exist "%LOCALAPPDATA%\clink" mkdir "%LOCALAPPDATA%\clink"

set "THEME=%LOCALAPPDATA%\clink\paradox.omp.json"

"%OMP_EXE%" config export --config paradox --output "%THEME%"
if errorlevel 1 goto THEME_ERROR
if not exist "%THEME%" goto THEME_ERROR

:: Configure Clink built-in integration
echo.
echo [5/5] Configuring Clink...

call "%CLINK_BAT%" config prompt use oh-my-posh
if errorlevel 1 goto CLINK_ERROR

call "%CLINK_BAT%" set ohmyposh.theme "%THEME%"
if errorlevel 1 goto CLINK_ERROR

call "%CLINK_BAT%" autorun install
if errorlevel 1 goto CLINK_ERROR

echo.
echo ==========================================
echo          SETUP COMPLETED!
echo ==========================================
echo.
echo Close this window and open CMD again.
echo Paradox theme will load automatically.
echo.
pause
exit /b 0

:FindOMP
set "OMP_EXE="
for /f "delims=" %%I in ('where.exe oh-my-posh.exe 2^>nul') do (
    if not defined OMP_EXE set "OMP_EXE=%%I"
)
exit /b

:FindClink
set "CLINK_BAT="
for /f "delims=" %%I in ('where.exe clink.bat 2^>nul') do (
    if not defined CLINK_BAT set "CLINK_BAT=%%I"
)
if not defined CLINK_BAT if exist "%ProgramFiles(x86)%\clink\clink.bat" (
    set "CLINK_BAT=%ProgramFiles(x86)%\clink\clink.bat"
)
exit /b

:NO_WINGET
echo ERROR: Winget is not installed.
goto FAILED

:INSTALL_ERROR
echo ERROR: Installation failed.
goto FAILED

:OMP_ERROR
echo ERROR: Cannot locate Oh My Posh executable.
goto FAILED

:CLINK_ERROR
echo ERROR: Cannot configure Clink.
goto FAILED

:THEME_ERROR
echo ERROR: Cannot create Paradox theme.
goto FAILED

:FAILED
echo.
pause
exit /b 1
