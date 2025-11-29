import { useRef, useState } from "react";
import "./Graph.css";

export default function Graph({
  height = 420,
  zoom,
  setZoom,
  offset,
  setOffset,
  plotFunctions = [],
  evaluate
}) {

  const svgRef = useRef();
  const [pointerX, setPointerX] = useState(0);

  const width = svgRef.current?.clientWidth || 600;
  const centerX = width / 2 + offset.x;
  const centerY = height / 2 + offset.y;

  // =====================
  // PAN
  // =====================
  function handleDrag(e) {
    if (e.buttons !== 1) return;
    setOffset(o => ({
      x: o.x + e.movementX,
      y: o.y + e.movementY
    }));
  }

  // =====================
  // ZOOM
  // =====================
  function handleWheel(e) {
    e.preventDefault();
    const step = e.deltaY < 0 ? 2 : -2;
    setZoom(z => Math.max(5, Math.min(200, z + step)));
  }

  // =====================
  // POINTER MOVEMENT
  // =====================
  function handlePointer(e) {
    const rect = svgRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const graphX = (mx - centerX) / zoom;
    setPointerX(graphX);
  }

  // =====================
  // DRAW GRID
  // =====================
  const grid = [];

  for (let i = -width; i < width; i += zoom) {
    grid.push(
      <line
        key={"v" + i}
        x1={centerX + i}
        y1={0}
        x2={centerX + i}
        y2={height}
        className="grid"
      />
    );
  }

  for (let i = -height; i < height; i += zoom) {
    grid.push(
      <line
        key={"h" + i}
        x1={0}
        y1={centerY + i}
        x2={width}
        y2={centerY + i}
        className="grid"
      />
    );
  }

  // =====================
  // AXES
  // =====================
  const axes = (
    <>
      <line x1={centerX} y1={0} x2={centerX} y2={height} className="axis" />
      <line x1={0} y1={centerY} x2={width} y2={centerY} className="axis" />
    </>
  );

  // =====================
  // TICKS + LABELS
  // =====================
  const ticks = [];

  for (let i = -100; i <= 100; i++) {
    const px = centerX + i * zoom;
    const py = centerY - i * zoom;

    ticks.push(
      <text key={"tx" + i} x={px + 2} y={centerY - 4} className="tick">{i}</text>,
      <line key={"tlx" + i}
        x1={px} y1={centerY - 4}
        x2={px} y2={centerY + 4}
        className="axis-tick"
      />
    );

      ticks.push(
    <text key={"ty" + i} x={centerX + 6} y={py + 4} className="tick">
      {i}
    </text>,
    <line
      key={"tly" + i}
      x1={centerX - 4}
      y1={py}
      x2={centerX + 4}
      y2={py}
      className="axis-tick"
    />
  );
  }

  // =====================
  // DRAW FUNCTIONS
  // =====================
  const curves = plotFunctions.map((fn, idx) => {
    let pts = [];
    for (let x = -200; x <= 200; x += 0.2) {
      const y = evaluate(fn, x);
      if (!isFinite(y)) continue;
      pts.push(`${centerX + x * zoom},${centerY - y * zoom}`);
    }

    return (
      <polyline
        key={idx}
        points={pts.join(" ")}
        className="curve"
      />
    );
  });

  // =====================
  // POINTER DRAW
  // =====================
  const yVal = evaluate(plotFunctions[0], pointerX);
  const px = centerX + pointerX * zoom;
  const py = centerY - yVal * zoom;

  const pointer = (
    <>
      <circle cx={px} cy={py} r="6" className="pointer" />
      <line x1={px} y1={centerY} x2={px} y2={py} className="helper-line" />
      <line x1={centerX} y1={py} x2={px} y2={py} className="helper-line" />
    </>
  );

  return (
    <div className="graph-container">
      <svg
        ref={svgRef}
        width="100%"
        height={height}
        onMouseMove={handleDrag}
        onMouseDown={handlePointer}
        onMouseMoveCapture={(e) => e.buttons === 1 && handlePointer(e)}
        onWheel={handleWheel}
      >
        {grid}
        {axes}
        {ticks}
        {curves}
        {pointer}
      </svg>

      <div className="value-display">
        x = {pointerX.toFixed(2)}, f(x) = {yVal.toFixed(2)}
      </div>
    </div>
  );
}
