import { readFileSync } from "node:fs";
import { test } from "@playwright/test";
import { config } from "../config";
import { bindAI } from "../gen";
import type { Page } from "../types";
import { parsePlain, plainTitle, runPlainStep } from "./plain";
import { readPlan } from "./plan";

type Declare = (
  t: typeof test,
  title: string,
  body: (args: { page: Page }) => Promise<void>,
) => void;

const globalEval = eval;

const declareIn = (file: string): Declare =>
  globalEval(`(t, title, body) => t(title, body)\n//# sourceURL=${file}`);

for (const file of readPlan().plain) {
  const title = plainTitle(file);
  const steps = parsePlain(readFileSync(file, "utf8"));

  declareIn(file)(test, title, async ({ page }) => {
    const ai = bindAI(page, { title });
    for (const step of steps) {
      await test.step(step.text, () => runPlainStep(step, page, ai, config().vars), {
        box: true,
        location: { file, line: step.line, column: 1 },
      });
    }
  });
}
