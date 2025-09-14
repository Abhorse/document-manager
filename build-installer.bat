@echo off
echo Building Document Manager...
echo.

REM Clean previous builds
if exist "out" rmdir /s /q "out"
if exist "dist" rmdir /s /q "dist"

echo Step 1: Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Step 2: Building the application...
call npm run package
if %errorlevel% neq 0 (
    echo Failed to build application
    pause
    exit /b 1
)

echo.
echo Step 3: Creating installer directory...
mkdir "dist" 2>nul
mkdir "dist\DocumentManager" 2>nul

echo.
echo Step 4: Copying application files...
xcopy "out\Document Manager-win32-x64\*" "dist\DocumentManager\" /E /I /Y

echo.
echo Step 5: Creating desktop shortcut...
echo Creating desktop shortcut...

REM Create a simple launcher script
echo @echo off > "dist\DocumentManager\DocumentManager.bat"
echo cd /d "%%~dp0" >> "dist\DocumentManager\DocumentManager.bat"
echo start "" "DocumentManager.exe" >> "dist\DocumentManager\DocumentManager.bat"

echo.
echo Step 6: Creating installation script...
echo @echo off > "dist\install.bat"
echo echo Installing Document Manager... >> "dist\install.bat"
echo echo. >> "dist\install.bat"
echo set /p installPath="Enter installation path (default: C:\Program Files\DocumentManager): " >> "dist\install.bat"
echo if "%%installPath%%"=="" set installPath=C:\Program Files\DocumentManager >> "dist\install.bat"
echo echo. >> "dist\install.bat"
echo echo Installing to: %%installPath%% >> "dist\install.bat"
echo echo. >> "dist\install.bat"
echo mkdir "%%installPath%%" 2^>nul >> "dist\install.bat"
echo xcopy "DocumentManager\*" "%%installPath%%\" /E /I /Y >> "dist\install.bat"
echo echo. >> "dist\install.bat"
echo echo Installation complete! >> "dist\install.bat"
echo echo You can now run Document Manager from: %%installPath%%\DocumentManager.exe >> "dist\install.bat"
echo echo. >> "dist\install.bat"
echo pause >> "dist\install.bat"

echo.
echo Step 7: Creating README...
echo Document Manager v1.0.0 > "dist\README.txt"
echo. >> "dist\README.txt"
echo Installation Instructions: >> "dist\README.txt"
echo 1. Run install.bat as Administrator >> "dist\README.txt"
echo 2. Follow the installation prompts >> "dist\README.txt"
echo 3. The application will be installed to the specified directory >> "dist\README.txt"
echo. >> "dist\README.txt"
echo Manual Installation: >> "dist\README.txt"
echo 1. Copy the DocumentManager folder to your desired location >> "dist\README.txt"
echo 2. Run DocumentManager.exe from that location >> "dist\README.txt"
echo. >> "dist\README.txt"
echo Features: >> "dist\README.txt"
echo - Advanced document search and management >> "dist\README.txt"
echo - Multiple theme support (Light, Dark, Grey, Blue, Green, Purple, Custom) >> "dist\README.txt"
echo - File content search with match percentage >> "dist\README.txt"
echo - Built-in text editor with syntax highlighting >> "dist\README.txt"
echo - Auto-updater for future updates >> "dist\README.txt"
echo. >> "dist\README.txt"
echo For support, contact: aashish.bhorse@thepsi.com >> "dist\README.txt"

echo.
echo ========================================
echo Build completed successfully!
echo ========================================
echo.
echo The application has been built and is ready for distribution.
echo.
echo Files created:
echo - dist\DocumentManager\ - Application files
echo - dist\install.bat - Installation script
echo - dist\README.txt - Installation instructions
echo.
echo To install:
echo 1. Copy the 'dist' folder to the target machine
echo 2. Run 'install.bat' as Administrator
echo 3. Follow the installation prompts
echo.
echo To run without installation:
echo 1. Navigate to dist\DocumentManager\
echo 2. Run DocumentManager.exe
echo.
pause
