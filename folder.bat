@echo off
echo Creating React Expense Tracker Folder Structure...
echo.

REM Create main folders
mkdir src\components 2>nul
mkdir src\context 2>nul
mkdir src\utils 2>nul
mkdir src\styles 2>nul
mkdir src\assets 2>nul

REM Create component files (.jsx)
echo Creating components...
echo. > src\components\Header.jsx
echo. > src\components\Dashboard.jsx
echo. > src\components\AddTransaction.jsx
echo. > src\components\TransactionList.jsx
echo. > src\components\TransactionItem.jsx
echo. > src\components\CategoryChart.jsx
echo. > src\components\MonthlyReport.jsx
echo. > src\components\BudgetProgress.jsx
echo. > src\components\ThemeToggle.jsx

REM Create context file
echo. > src\context\ExpenseContext.jsx

REM Create utils file
echo. > src\utils\storage.js

REM Create styles file
echo. > src\styles\premium.css

REM Create index.css
echo. > src\index.css

echo.
echo Folder structure created successfully!
echo.
echo Created:
echo   - src/components/ (9 files)
echo   - src/context/ (1 file)
echo   - src/utils/ (1 file)
echo   - src/styles/ (1 file)
echo   - src/assets/
echo   - src/index.css
echo.
pause