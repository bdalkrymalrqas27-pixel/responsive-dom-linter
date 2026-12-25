// قواعد مبنية على أخطاء شائعة في معاينات الجوال
const BLOCK_TAGS = ["header", "nav", "footer", "main", "section", "article"];

export function checkDuplicateLandmarks(html) {
  const issues = [];
  for (const tag of ["header", "nav"]) {
    const matches = html.match(new RegExp(`<${tag}\\b`, "gi")) || [];
    if (matches.length > 1) {
      issues.push({
        rule: "duplicate-landmark",
        severity: "warn",
        message: `Found ${matches.length} <${tag}> elements; nested previews often duplicate bars.`
      });
    }
  }
  return issues;
}

export function checkFixedViewportRisks(css) {
  const issues = [];
  const fixedWidths = [...css.matchAll(/(?:min-width|width)\s*:\s*(\d+)px/gi)];
  for (const m of fixedWidths) {
    const px = Number(m[1]);
    if (px >= 600) {
      issues.push({
        rule: "wide-fixed-width",
        severity: "error",
        message: `Fixed width ${px}px can trigger horizontal scroll on phones.`
      });
    }
  }
  if (/100vw/.test(css) && !/overflow-x\s*:\s*clip|hidden/.test(css)) {
    issues.push({
      rule: "vw-scrollbar-risk",
      severity: "warn",
      message: "100vw without overflow clipping may include scrollbar width."
    });
  }
  return issues;
}

export function checkUnclosedBlocks(html) {
  const stack = [];
  const tagRe = /<\/?([a-z0-9-]+)\b[^>]*>/gi;
  let match;
  while ((match = tagRe.exec(html)) !== null) {
    const full = match[0];
    const name = match[1].toLowerCase();
    if (!BLOCK_TAGS.includes(name) || full.endsWith("/>")) continue;
    if (full.startsWith("</")) {
      const top = stack.pop();
      if (top !== name) {
        return [{
          rule: "mismatched-tag",
          severity: "error",
          message: `Expected closing tag for <${top || "unknown"}>, got </${name}>.`
        }];
      }
    } else {
      stack.push(name);
    }
  }
  return stack.map((name) => ({
    rule: "unclosed-tag",
    severity: "error",
    message: `Missing closing tag for <${name}>.`
  }));
}
