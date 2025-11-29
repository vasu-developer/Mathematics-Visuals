export function format(expr) {
  return expr
    .replace(/\^/g, "**")
    .replace(/sin/g, "Math.sin")
    .replace(/cos/g, "Math.cos")
    .replace(/tan/g, "Math.tan")
    .replace(/sqrt/g, "Math.sqrt")
    .replace(/abs/g, "Math.abs")
    .replace(/log/g, "Math.log");
}

export function evaluateExpression(expr, x) {
  try {
    const f = new Function("x", `return ${format(expr)}`);
    return f(x);
  } catch {
    return NaN;
  }
}
