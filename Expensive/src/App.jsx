import { useMemo, useState } from "react";

const analyzeNumber = (number) => {
  if (number <= 1) return { isPrime: false, factors: [], sum: 0 };

  const factors = [];
  for (let i = 1; i <= number; i++) {
    if (number % i === 0) factors.push(i);
  }

  return {
    isPrime: factors.length === 2,
    factors,
    sum: factors.reduce((a, b) => a + b, 0),
  };
};

export default function NumberAnalyzerOptimized() {
  const [number, setNumber] = useState(0);
  const [theme, setTheme] = useState("light");
  const [calcCount, setCalcCount] = useState(0);

  const result = useMemo(() => {
    setCalcCount((c) => c + 1);
    return analyzeNumber(number);
  }, [number]); // ✅ recalculates ONLY when number changes

  return (
    <div
      style={{
        padding: "20px",
        background: theme === "light" ? "#fff" : "#222",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <h2>Number Analyzer (Optimized)</h2>

      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />

      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>

      <p>Calculation Count: {calcCount}</p>
      <p>Is Prime: {result.isPrime ? "Yes" : "No"}</p>
      <p>Factors: {result.factors.join(", ")}</p>
      <p>Sum of Factors: {result.sum}</p>
    </div>
  );
}
