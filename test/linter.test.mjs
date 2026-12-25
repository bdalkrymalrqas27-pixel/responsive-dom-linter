import test from "node:test";
import assert from "node:assert/strict";
import { lintDocument } from "../src/linter.mjs";

test("flags duplicate nav and wide fixed css", () => {
  const html = "<nav>a</nav><main><nav>b</nav></main>";
  const css = ".box { width: 960px; }";
  const res = lintDocument({ html, css });

  assert.equal(res.errors, 1);
  assert.equal(res.warnings, 1);
  assert.equal(res.score, 65);
});

test("passes clean responsive markup", () => {
  const res = lintDocument({
    html: "<header>Top</header><main><section>Ok</section></main>",
    css: ".wrap { max-width: 100%; }"
  });

  assert.equal(res.errors, 0);
  assert.equal(res.score, 100);
});
