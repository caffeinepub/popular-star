import { j as jsxRuntimeExports } from "./index-B4O4_7sZ.js";
import { j as cn } from "./proxy-DFDQcHn7.js";
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
function formatMoney(n) {
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 1e9) {
    return `${sign}$${(abs / 1e9).toFixed(1).replace(/\.0$/, "")}B`;
  }
  if (abs >= 1e6) {
    return `${sign}$${(abs / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (abs >= 1e3) {
    return `${sign}$${(abs / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return `${sign}$${abs.toFixed(0)}`;
}
function formatCount(n) {
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 1e9) {
    return `${sign}${(abs / 1e9).toFixed(1).replace(/\.0$/, "")}B`;
  }
  if (abs >= 1e6) {
    return `${sign}${(abs / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (abs >= 1e3) {
    return `${sign}${(abs / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return `${sign}${abs}`;
}
export {
  Skeleton as S,
  formatMoney as a,
  formatCount as f
};
