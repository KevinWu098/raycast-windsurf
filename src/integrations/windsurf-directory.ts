import { showHUD } from "@raycast/api";
import fs from "fs/promises";
import path from "path";
import type { WindsurfDirectoryContext } from "./types";

// Ensure that the .windsurfrules file exists in the project directory
async function ensureWindsurfRulesFile(projectPath: string): Promise<void> {
  const windsurfRulesPath = path.join(projectPath, ".windsurfrules");
  try {
    await fs.access(windsurfRulesPath);
  } catch {
    await fs.writeFile(windsurfRulesPath, "");
  }
}

// Apply a windsurf rule to the project
async function applyWindsurfRule(projectPath: string, ruleContent: string, replace: boolean): Promise<void> {
  const windsurfRulesPath = path.join(projectPath, ".windsurfrules");

  if (replace) {
    await fs.writeFile(windsurfRulesPath, ruleContent);
  } else {
    await fs.appendFile(windsurfRulesPath, "\n" + ruleContent);
  }

  await showHUD("Windsurf rules applied successfully");
}

export async function run(uri: string, context: WindsurfDirectoryContext) {
  try {
    const projectDir = uri.split("file://").slice(1).join("/");
    await ensureWindsurfRulesFile(projectDir);
    await applyWindsurfRule(projectDir, context.ruleContent, context.replace ?? true);
  } catch (error) {
    console.error("Error applying windsurf rules:", error);
    await showHUD("Failed to apply windsurf rules");
  }
}
