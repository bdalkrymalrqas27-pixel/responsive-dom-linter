import {
  checkDuplicateLandmarks,
  checkFixedViewportRisks,
  checkUnclosedBlocks
} from "./rules.mjs";

export function lintDocument({ html = "", css = "" }) {
  const issues = [
    ...checkUnclosedBlocks(html),
    ...checkDuplicateLandmarks(html),
    ...checkFixedViewportRisks(css)
  ];

  const errors = issues.filter((i) => i.severity === "error").length;
  const warnings = issues.filter((i) => i.severity === "warn").length;
  const score = Math.max(0, 100 - errors * 25 - warnings * 10);

  return { score, errors, warnings, issues };
}
