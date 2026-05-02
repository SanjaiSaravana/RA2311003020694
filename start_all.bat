@echo off
echo Starting Backend Server...
start cmd /k "cd notification-backend && npm start"

echo Starting Frontend Server...
start cmd /k "cd notification-app && npm run dev"

echo Both servers are starting in new windows!
echo Frontend will be available at http://localhost:3000
echo Backend will be available at http://localhost:5000
