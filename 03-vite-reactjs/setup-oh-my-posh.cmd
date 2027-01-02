
@echo off
setlocal EnableExtensions
title Oh My Posh - One Click Setup
color 0A

echo.
echo ==========================================
echo        OH MY POSH - ONE CLICK SETUP
echo ==========================================
echo.

:: ==========================================
:: 1. CHECK / INSTALL OH MY POSH
:: ==========================================

echo [1/5] Checking Oh My Posh...

call :FindOMP

if not defined OMP_EXE (
    echo Oh My Posh not found. Installing...

    powershell -NoProfile -ExecutionPolicy Bypass -Command "Set-ExecutionPolicy Bypass -Scope Process -Force; Invoke-Expression ((New-Object System.Net.WebClient).DownloadString('https://ohmyposh.dev/install.ps1'))"

    if errorlevel 1 goto OMP_INSTALL_ERROR

    echo.
    echo Checking installation again...

    timeout /t 2 /nobreak >nul
    call :FindOMP
)

if not defined OMP_EXE goto OMP_ERROR

echo Found: "%OMP_EXE%"
"%OMP_EXE%" version

if errorlevel 1 goto OMP_ERROR

:: ==========================================
:: 2. CHECK / INSTALL CLINK
:: ==========================================

echo.
echo [2/5] Checking Clink...

call :FindClink

if not defined CLINK_BAT (
    echo Clink not found. Installing...

    where.exe winget >nul 2>&1
    if errorlevel 1 goto WINGET_ERROR

    winget install --id chrisant996.Clink -e --accept-package-agreements --accept-source-agreements

    if errorlevel 1 goto CLINK_INSTALL_ERROR

    call :FindClink
)

if not defined CLINK_BAT goto CLINK_ERROR

echo Found: "%CLINK_BAT%"

:: ==========================================
:: 3. INSTALL MESLO NERD FONT
:: ==========================================

echo.
echo [3/5] Installing Meslo Nerd Font...

"%OMP_EXE%" font install meslo

if errorlevel 1 (
    echo WARNING: Font installation failed.
    echo You can install it manually later.
)

:: ==========================================
:: 4. DOWNLOAD PARADOX THEME
:: ==========================================

echo.
echo [4/5] Downloading Paradox Theme...

set "THEME=%LOCALAPPDATA%\clink\paradox.omp.json"

if not exist "%LOCALAPPDATA%\clink" (
    mkdir "%LOCALAPPDATA%\clink"
)

powershell -NoProfile -ExecutionPolicy Bypass -Command "Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/JanDeDobbeleer/oh-my-posh/main/themes/paradox.omp.json' -OutFile '%THEME%'"

if errorlevel 1 goto THEME_ERROR
if not exist "%THEME%" goto THEME_ERROR

:: ==========================================
:: 5. CONFIGURE CLINK
:: ==========================================

echo.
echo [5/5] Configuring Clink...

:: Enable Clink AutoRun
call "%CLINK_BAT%" autorun install

if errorlevel 1 goto CONFIG_ERROR

:: Activate built-in Oh My Posh integration
call "%CLINK_BAT%" config prompt use oh-my-posh

if errorlevel 1 goto CONFIG_ERROR

:: Tell Clink where Oh My Posh is installed
call "%CLINK_BAT%" set ohmyposh.exepath "%OMP_EXE%"

if errorlevel 1 goto CONFIG_ERROR

:: Set Paradox theme
call "%CLINK_BAT%" set ohmyposh.theme "%THEME%"

if errorlevel 1 goto CONFIG_ERROR

:: ==========================================
:: COMPLETE
:: ==========================================

echo.
echo ==========================================
echo           SETUP COMPLETED!
echo ==========================================
echo.
echo Oh My Posh : Installed
echo Clink      : Installed
echo Font       : Meslo Nerd Font
echo Theme      : Paradox
echo.
echo Close CMD and open a new CMD window.
echo.
echo If symbols look incorrect, set your
echo terminal font to MesloLGM Nerd Font.
echo.
pause
exit /b 0

:: ==========================================
:: FIND OH MY POSH
:: ==========================================

:FindOMP
set "OMP_EXE="

:: Check PATH
for /f "delims=" %%I in ('where.exe oh-my-posh.exe 2^>nul') do (
    if not defined OMP_EXE set "OMP_EXE=%%I"
)

:: Check WindowsApps directly
if not defined OMP_EXE (
    if exist "%LOCALAPPDATA%\Microsoft\WindowsApps\oh-my-posh.exe" (
        set "OMP_EXE=%LOCALAPPDATA%\Microsoft\WindowsApps\oh-my-posh.exe"
    )
)

:: Check PowerShell command lookup
if not defined OMP_EXE (
    for /f "delims=" %%I in ('powershell -NoProfile -Command "$c=Get-Command oh-my-posh.exe -ErrorAction SilentlyContinue; if($c){$c.Source}" 2^>nul') do (
        if not defined OMP_EXE set "OMP_EXE=%%I"
    )
)

exit /b 0

:: ==========================================
:: FIND CLINK
:: ==========================================

:FindClink
set "CLINK_BAT="

for /f "delims=" %%I in ('where.exe clink.bat 2^>nul') do (
    if not defined CLINK_BAT set "CLINK_BAT=%%I"
)

if not defined CLINK_BAT (
    if exist "%ProgramFiles(x86)%\clink\clink.bat" (
        set "CLINK_BAT=%ProgramFiles(x86)%\clink\clink.bat"
    )
)

if not defined CLINK_BAT (
    if exist "%ProgramFiles%\clink\clink.bat" (
        set "CLINK_BAT=%ProgramFiles%\clink\clink.bat"
    )
)

exit /b 0

:: ==========================================
:: ERRORS
:: ==========================================

:WINGET_ERROR
echo ERROR: Winget is not installed.
goto FAILED

:OMP_INSTALL_ERROR
echo ERROR: Oh My Posh installation failed.
goto FAILED

:OMP_ERROR
echo ERROR: Cannot locate or run oh-my-posh.exe.
goto FAILED

:CLINK_INSTALL_ERROR
echo ERROR: Clink installation failed.
goto FAILED

:CLINK_ERROR
echo ERROR: Cannot locate Clink.
goto FAILED

:THEME_ERROR
echo ERROR: Cannot download Paradox theme.
goto FAILED

:CONFIG_ERROR
echo ERROR: Clink configuration failed.
goto FAILED

:FAILED
echo.
echo ==========================================
echo             SETUP FAILED
echo ==========================================
echo.
echo Check the error above.
echo.
pause
exit /b 1
