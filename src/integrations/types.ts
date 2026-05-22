import type { LaunchOptions } from "raycast-cross-extension";

export interface WindsurfDirectoryContext {
  ruleContent: string;
  replace?: boolean;
}

export type LaunchContext = {
  windsurfDirectory?: Partial<WindsurfDirectoryContext>;
  callbackLaunchOptions?: LaunchOptions;
};
