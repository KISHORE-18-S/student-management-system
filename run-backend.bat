@echo off
cd /d "%~dp0backend"
echo Running from: %cd%
if not exist pom.xml (
  echo ERROR: pom.xml not found in %cd%
  pause
  exit /b 1
)
mvn spring-boot:run
pause
