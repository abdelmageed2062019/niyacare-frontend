@echo off
echo 🚀 Starting Local CI Pipeline Simulation...

echo 🔍 Step 1: Running Linter...
call npm run lint
if %errorlevel% neq 0 (echo ❌ Lint failed! && exit /b %errorlevel%)

echo 🧪 Step 2: Running Tests...
call npm run test
if %errorlevel% neq 0 (echo ❌ Tests failed! && exit /b %errorlevel%)

echo 📦 Step 3: Building Application...
call npm run build
if %errorlevel% neq 0 (echo ❌ Build failed! && exit /b %errorlevel%)

echo ✅ Local CI Pipeline Passed Successfully!