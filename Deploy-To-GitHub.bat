@echo off
color 0A
echo ========================================
echo    ScienceMaster - GitHub Pages Deployment
echo ========================================
echo.
echo Your local repository is ready to push!
echo.
echo ========================================
echo STEP 1: Create GitHub Repository
echo ========================================
echo.
echo 1. Go to: https://github.com/new
echo 2. Repository name: ScienceMaster10
echo 3. Make it PUBLIC (required for free GitHub Pages)
echo 4. DO NOT add README, .gitignore, or license
echo 5. Click "Create repository"
echo.
pause
echo.
echo ========================================
echo STEP 2: What's your GitHub username?
echo ========================================
echo.
set /p username="Enter your GitHub username: "
echo.
echo Got it! Your username is: %username%
echo.
echo ========================================
echo STEP 3: Push to GitHub
echo ========================================
echo.
echo Copy and paste these commands:
echo.
echo git remote add origin https://github.com/%username%/ScienceMaster10.git
echo git branch -M main
echo git push -u origin main
echo.
echo ========================================
echo.
echo When you run 'git push', you'll be asked to login.
echo Use your GitHub username and a Personal Access Token.
echo.
echo To get a token:
echo 1. Go to: https://github.com/settings/tokens
echo 2. Generate new token (classic)
echo 3. Select 'repo' scope
echo 4. Copy the token and use it as password
echo.
pause
echo.
echo ========================================
echo STEP 4: Enable GitHub Pages
echo ========================================
echo.
echo After pushing:
echo 1. Go to: https://github.com/%username%/ScienceMaster10
echo 2. Click Settings (top right)
echo 3. Click Pages (left sidebar)
echo 4. Source: Select 'main' branch
echo 5. Click Save
echo 6. Wait 1-2 minutes
echo.
echo ========================================
echo YOUR LIVE URL WILL BE:
echo ========================================
echo.
echo https://%username%.github.io/ScienceMaster10
echo.
echo ========================================
echo.
echo Share this URL with students to access
echo the quiz from any device, anywhere!
echo.
pause
