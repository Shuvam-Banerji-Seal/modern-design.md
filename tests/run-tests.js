#!/usr/bin/env node
/**
 * run-tests.js — Validate all 36 per-site sample implementations.
 *
 * Checks per slug:
 *   1. All 3 files exist: html/<slug>/index.html, css/<slug>/style.css, js/<slug>/script.js
 *   2. HTML has <!doctype html>, <title>, and references to ../../css/<slug>/style.css + ../../js/<slug>/script.js
 *   3. CSS is non-empty and defines at least 3 colors (hex or var(--...))
 *   4. JS is syntactically valid (node --check)
 *   5. HTML has at least 1 <section> or <main> landmark
 *   6. CSS has at least 1 @media query (responsive)
 *   7. HTML references at least 1 font (Google Fonts or local)
 *   8. No obvious broken internal links (href="../" that should be "../../")
 *   9. Minimum line counts (HTML ≥100, CSS ≥300, JS ≥100) — full implementations
 *  10. JS has no console.error calls left in (except in catch blocks)
 *
 * Usage:
 *   node tests/run-tests.js              # run all
 *   node tests/run-tests.js --verbose    # show per-test detail
 *   node tests/run-tests.js --slug lusion # run single slug
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const SHOWCASE = path.join(ROOT, "showcase");
const WEBSITES = path.join(ROOT, "websites");

const args = process.argv.slice(2);
const verbose = args.includes("--verbose");
const slugIdx = args.indexOf("--slug");
const singleSlug = slugIdx >= 0 ? args[slugIdx + 1] : null;

// Discover slugs from websites/ directory
let slugs = fs.readdirSync(WEBSITES).filter(d => {
  return fs.statSync(path.join(WEBSITES, d)).isDirectory() &&
    fs.existsSync(path.join(WEBSITES, d, "design.md"));
});

if (singleSlug) {
  slugs = slugs.filter(s => s === singleSlug);
  if (slugs.length === 0) {
    console.error(`Slug "${singleSlug}" not found in websites/`);
    process.exit(1);
  }
}

let totalTests = 0;
let passed = 0;
let failed = 0;
const failures = [];

function test(name, condition, detail) {
  totalTests++;
  if (condition) {
    passed++;
    if (verbose) console.log(`  ✓ ${name}`);
  } else {
    failed++;
    failures.push({ name, detail });
    if (verbose) console.log(`  ✗ ${name}${detail ? " — " + detail : ""}`);
    else console.log(`  ✗ ${name}`);
  }
}

function checkSyntax(jsPath) {
  try {
    execSync(`node --check "${jsPath}"`, { stdio: "pipe" });
    return true;
  } catch (e) {
    return e.stderr?.toString().split("\n")[0] || "syntax error";
  }
}

function extractHexColors(css) {
  const hexes = css.match(/#[0-9A-Fa-f]{3,8}\b/g) || [];
  const vars = css.match(/var\(--[a-z0-9-]+\)/gi) || [];
  return hexes.length + vars.length;
}

function extractKeyframes(css) {
  return (css.match(/@keyframes\s+/g) || []).length;
}

function extractMediaQueries(css) {
  return (css.match(/@media\s+/g) || []).length;
}

function checkBrokenPaths(html, slug) {
  // Paths from html/<slug>/index.html should be ../../css/ and ../../js/
  // Check for the old broken pattern: ../css/ or ../js/ (only one level up)
  const badPaths = [];
  if (html.includes('href="../css/')) badPaths.push('href="../css/ (should be ../../css/)');
  if (html.includes('src="../js/')) badPaths.push('src="../js/ (should be ../../js/)');
  return badPaths;
}

console.log(`\n📋 Running ${slugs.length} sample tests...\n`);

for (const slug of slugs) {
  console.log(`\n── ${slug} ──`);

  const htmlPath = path.join(SHOWCASE, "html", slug, "index.html");
  const cssPath = path.join(SHOWCASE, "css", slug, "style.css");
  const jsPath = path.join(SHOWCASE, "js", slug, "script.js");
  const designMdPath = path.join(WEBSITES, slug, "design.md");

  // 1. Files exist
  test(`${slug}: index.html exists`, fs.existsSync(htmlPath));
  test(`${slug}: style.css exists`, fs.existsSync(cssPath));
  test(`${slug}: script.js exists`, fs.existsSync(jsPath));

  if (!fs.existsSync(htmlPath) || !fs.existsSync(cssPath) || !fs.existsSync(jsPath)) {
    console.log("  ⏭  Skipping remaining tests (files missing)");
    continue;
  }

  const html = fs.readFileSync(htmlPath, "utf-8");
  const css = fs.readFileSync(cssPath, "utf-8");
  const js = fs.readFileSync(jsPath, "utf-8");

  // 2. HTML structure
  test(`${slug}: HTML has doctype`, html.toLowerCase().includes("<!doctype html>"));
  test(`${slug}: HTML has <title>`, /<title>[^<]+<\/title>/i.test(html));
  test(`${slug}: HTML references ../../css/${slug}/style.css`,
    html.includes(`../../css/${slug}/style.css`),
    checkBrokenPaths(html, slug).join("; ") || "path not found");
  test(`${slug}: HTML references ../../js/${slug}/script.js`,
    html.includes(`../../js/${slug}/script.js`));

  // 3. CSS content
  const colorCount = extractHexColors(css);
  test(`${slug}: CSS has ≥3 colors`, colorCount >= 3, `found ${colorCount}`);

  // 4. JS syntax
  const syntaxResult = checkSyntax(jsPath);
  test(`${slug}: JS syntax valid`, syntaxResult === true, typeof syntaxResult === "string" ? syntaxResult : "");

  // 5. HTML landmarks
  test(`${slug}: HTML has <section> or <main>`,
    /<(section|main)[\s>]/i.test(html));

  // 6. CSS responsive
  const mqCount = extractMediaQueries(css);
  test(`${slug}: CSS has ≥1 @media query`, mqCount >= 1, `found ${mqCount}`);

  // 7. Fonts
  test(`${slug}: HTML references a font`,
    html.includes("fonts.googleapis.com") || html.includes("@font-face") || html.includes("font-family"));

  // 8. Broken paths
  const brokenPaths = checkBrokenPaths(html, slug);
  test(`${slug}: No broken internal paths`, brokenPaths.length === 0,
    brokenPaths.join("; "));

  // 9. Minimum line counts
  const htmlLines = html.split("\n").length;
  const cssLines = css.split("\n").length;
  const jsLines = js.split("\n").length;
  test(`${slug}: HTML ≥100 lines`, htmlLines >= 100, `has ${htmlLines}`);
  test(`${slug}: CSS ≥300 lines`, cssLines >= 300, `has ${cssLines}`);
  test(`${slug}: JS ≥100 lines`, jsLines >= 100, `has ${jsLines}`);

  // 10. @keyframes (animation)
  const kfCount = extractKeyframes(css);
  test(`${slug}: CSS has ≥1 @keyframes`, kfCount >= 1, `found ${kfCount}`);

  // 11. No left-over console.error (except catch blocks)
  const consoleErrors = (js.match(/console\.error\(/g) || []).length;
  const catchBlocks = (js.match(/catch\s*\(/g) || []).length;
  test(`${slug}: No stray console.error`,
    consoleErrors <= catchBlocks, `${consoleErrors} console.error, ${catchBlocks} catch blocks`);

  // 12. Design.md section coverage — check that key sections are referenced
  const designMd = fs.existsSync(designMdPath) ? fs.readFileSync(designMdPath, "utf-8") : "";
  if (designMd) {
    const dmColors = (designMd.match(/#[0-9A-Fa-f]{6}/g) || []).length;
    test(`${slug}: design.md exists with ≥5 colors`, dmColors >= 5, `has ${dmColors}`);
  }
}

// Summary
console.log(`\n${"=".repeat(60)}`);
console.log(`📊 TEST SUMMARY`);
console.log(`${"=".repeat(60)}`);
console.log(`Total tests: ${totalTests}`);
console.log(`Passed:      ${passed} ✓`);
console.log(`Failed:      ${failed} ✗`);
console.log(`Success rate: ${((passed / totalTests) * 100).toFixed(1)}%`);

if (failures.length > 0) {
  console.log(`\n❌ FAILURES:`);
  for (const f of failures) {
    console.log(`  • ${f.name}${f.detail ? " — " + f.detail : ""}`);
  }
}

process.exit(failed > 0 ? 1 : 0);
