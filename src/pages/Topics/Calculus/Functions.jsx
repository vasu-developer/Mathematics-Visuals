import { useState } from "react";
import "./Functions.css";

import Graph from "../../../components/Graph/Graph.jsx";
import { evaluateExpression } from "../../../components/Graph/ExpressionParser.js";

export default function Functions() {
  const [expr, setExpr] = useState("x^2");

  // reusable graph states:
  const [zoom, setZoom] = useState(30);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const slides = [
    "A function maps input to exactly one output.",
    "Domain is the set of allowed x-values.",
    "Range is the set of possible outputs.",
    "Drag and zoom the graph!",
  ];

  const [step, setStep] = useState(0);

  const domain = expr.includes("/")
    ? "All real numbers except where denominator = 0"
    : expr.includes("sqrt")
    ? "Inside sqrt must be ≥ 0"
    : "All real numbers";

  const range = expr.includes("x^2")
    ? "y ≥ 0"
    : expr.includes("1/x")
    ? "y ≠ 0"
    : "Depends on function";

  return (
    <div className="functions-page">
      {/* LEFT */}
      <div className="left-panel">
        <h2>Function Playground</h2>

        <div className="input-box">
          <label>f(x)= </label>
          <input value={expr} onChange={(e) => setExpr(e.target.value)} />
        </div>

        <div className="presets">
          <button onClick={() => setExpr("x^2")}>x²</button>
          <button onClick={() => setExpr("sin(x)")}>sin(x)</button>
          <button onClick={() => setExpr("1/x")}>1/x</button>
          <button onClick={() => setExpr("sqrt(x)")}>√x</button>
          <button onClick={() => setExpr("abs(x)")}>|x|</button>
        </div>

        <div className="info-box">
          <h3>Domain:</h3>
          <p>{domain}</p>
        </div>

        <div className="info-box">
          <h3>Range:</h3>
          <p>{range}</p>
        </div>

        <div className="theory-box">
          <p>{slides[step]}</p>
          <div className="controls">
            <button disabled={step === 0} onClick={() => setStep(step - 1)}>
              ←
            </button>
            <button
              disabled={step === slides.length - 1}
              onClick={() => setStep(step + 1)}
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="graph-panel">
        <div className="graph-panel">
          <div className="zoom-controls">
            <button onClick={() => setZoom((z) => z + 5)}>+</button>
            <button onClick={() => setZoom((z) => Math.max(z - 5, 5))}>
              -
            </button>
            <button
              onClick={() => {
                setZoom(30);
                setOffset({ x: 0, y: 0 });
              }}
            >
              Reset
            </button>
          </div>

          <Graph
            zoom={zoom}
            setZoom={setZoom}
            offset={offset}
            setOffset={setOffset}
            plotFunctions={[expr]}
            evaluate={(fn, x) => evaluateExpression(fn, x)}
          />
        </div>
      </div>
    </div>
  );
}
