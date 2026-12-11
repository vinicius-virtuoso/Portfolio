import { test } from "node:test";
import assert from "node:assert/strict";
import { emptyDesk, openWin, focusWin, closeWin, moveWin, clampAll, topProject, parseAbrir } from "./windows.ts";

test("opening a window twice keeps one window and raises it", () => {
  const a = openWin(emptyDesk, "sobre", 10, 50, 400);
  const b = openWin(a, "sobre", 10, 50, 400);
  assert.equal(b.wins.length, 1);
  assert.ok(b.wins[0].z > a.wins[0].z);
});

test("the readme cannot be closed", () => {
  const d = openWin(emptyDesk, "readme", 0, 40, 820);
  assert.deepEqual(closeWin(d, "readme"), d);
});

test("closing another window removes it", () => {
  const d = openWin(openWin(emptyDesk, "readme", 0, 40, 820), "sobre", 0, 40, 400);
  assert.deepEqual(closeWin(d, "sobre").wins.map((w) => w.id), ["readme"]);
});

test("moveWin keeps at least 80px on screen and stays below the menu bar", () => {
  const vp = { w: 1000, h: 700 };
  const d = openWin(emptyDesk, "sobre", 0, 40, 400);
  const at = (x: number, y: number) => moveWin(d, "sobre", x, y, vp).wins[0];
  assert.equal(at(-1000, 100).x, -320);
  assert.equal(at(5000, 100).x, 920);
  assert.equal(at(100, 0).y, 32);
  assert.equal(at(100, 5000).y, 660);
});

test("clampAll pulls windows back after the viewport shrinks", () => {
  const d = openWin(emptyDesk, "sobre", 1200, 100, 400);
  assert.equal(clampAll(d, { w: 800, h: 600 }).wins[0].x, 720);
});

test("topProject follows the project window on top", () => {
  assert.equal(topProject(emptyDesk), null);
  const d = openWin(openWin(emptyDesk, "p:a", 0, 40, 500), "p:b", 0, 40, 500);
  assert.equal(topProject(d), "b");
  assert.equal(topProject(focusWin(d, "p:a")), "a");
});

test("parseAbrir accepts only known fixed windows", () => {
  assert.equal(parseAbrir("sobre"), "sobre");
  assert.equal(parseAbrir("xyz"), null);
  assert.equal(parseAbrir(["sobre"]), null);
  assert.equal(parseAbrir(undefined), null);
});
