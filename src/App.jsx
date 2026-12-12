import React, { useState } from "react";
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

function calculateLoan(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;
  const emi = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
      (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal
  };
}

export default function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("60");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleCalculate(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    const principal = Number(amount);
    const annualRate = Number(rate);
    const months = Number(tenure);

    if (amount.trim() === "" || rate.trim() === "" || tenure.trim() === "") {
      setError("Please fill in all three fields.");
      return;
    }
    if (!Number.isFinite(principal) || principal <= 0) {
      setError("Loan amount must be a number greater than 0.");
      return;
    }
    if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
      setError("Interest rate must be between 0% and 100%.");
      return;
    }
    if (!Number.isInteger(months) || months <= 0 || months > 600) {
      setError("Tenure must be a whole number between 1 and 600 months.");
      return;
    }

    setResult(calculateLoan(principal, annualRate, months));
  }

  function handleReset() {
    setAmount("");
    setRate("");
    setTenure("");
    setResult(null);
    setError("");
  }

  return (
    <main className="page">
      <section className="calculator">
        <div className="intro">
          <p className="eyebrow">PLAN YOUR REPAYMENTS</p>
          <h1>Loan EMI Calculator</h1>
          <p className="subtitle">
            Estimate your monthly instalment and understand the total cost of your loan.
          </p>
        </div>

        <form onSubmit={handleCalculate} noValidate>
          <div className="field">
            <label htmlFor="amount">Loan amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="1"
              step="any"
              placeholder="For example, 500000"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate (%)</label>
            <input
              id="rate"
              type="number"
              min="0"
              max="100"
              step="any"
              placeholder="For example, 8.5"
              value={rate}
              onChange={(event) => setRate(event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan tenure (months)</label>
            <input
              id="tenure"
              type="number"
              min="1"
              max="600"
              step="1"
              placeholder="For example, 60"
              value={tenure}
              onChange={(event) => setTenure(event.target.value)}
            />
            <small>Enter a whole number of months (maximum 600).</small>
          </div>

          {error && <p className="error" role="alert">{error}</p>}

          <div className="actions">
            <button className="primary" type="submit">Calculate EMI</button>
            <button className="secondary" type="button" onClick={handleReset}>Reset</button>
          </div>
        </form>

        {result && (
          <section className="results" aria-live="polite">
            <p className="result-label">Your estimated monthly EMI</p>
            <h2>{currency.format(result.emi)}</h2>
            <div className="result-grid">
              <div className="result-item">
                <span>Total interest</span>
                <strong>{currency.format(result.totalInterest)}</strong>
              </div>
              <div className="result-item">
                <span>Total repayment</span>
                <strong>{currency.format(result.totalPayment)}</strong>
              </div>
            </div>
          </section>
        )}

        <p className="disclaimer">
          This calculator provides an estimate. Actual loan terms may vary by lender,
          fees and repayment conditions.
        </p>
      </section>
    </main>
  );
}
