# Loan EMI Calculator

A responsive React web app that calculates a loan's estimated monthly EMI, total interest and total repayment amount.

## Features

- Loan amount, annual interest rate and tenure inputs
- EMI calculation using the standard reducing-balance formula
- Handles a 0% interest rate
- Input validation for blank, negative, non-numeric and out-of-range values
- Reset button and responsive layout
- Currency displayed in Indian Rupees (INR)

## Tech stack

- React
- JavaScript
- Vite
- HTML and CSS

## Run locally

1. Install Node.js (LTS).
2. Download or clone this repository.
3. Open a terminal in the project folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

## Calculation

For a positive monthly interest rate:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` is the principal loan amount
- `r` is the monthly interest rate (annual rate / 12 / 100)
- `n` is the tenure in months

When the interest rate is 0%, EMI is `P / n`.

Total repayment is `EMI × n`, and total interest is `total repayment − P`.

## Manual test checklist

| Test | Input | Expected result |
|---|---|---|
| Typical calculation | Amount 500000, rate 8.5, tenure 60 | EMI and totals are displayed |
| Zero interest | Amount 120000, rate 0, tenure 12 | EMI is ₹10,000; total interest is ₹0 |
| Empty field | Leave one field blank | Validation message appears |
| Negative amount | Amount -1000 | Validation message appears |
| Negative rate | Rate -1 | Validation message appears |
| Excessive rate | Rate 101 | Validation message appears |
| Decimal tenure | Tenure 12.5 | Whole-number validation message appears |
| Zero tenure | Tenure 0 | Validation message appears |
| Maximum tenure | Tenure 600 | Calculation is allowed |
| Above maximum | Tenure 601 | Validation message appears |
| Reset | Click Reset | Fields and results are cleared |

## Note

This is an estimate for demonstration purposes. Actual lender calculations may differ due to fees, rounding and loan-specific terms.

Live Website: https://loan-emi-calculator-ebon-ten.vercel.app/
