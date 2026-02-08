export type Platform = "windows" | "macos" | "linux";

export type DependencyStatus =
  | "unknown"
  | "checking"
  | "installed"
  | "not_installed"
  | "installing"
  | "error";

export type Category =
  | "languages"
  | "package-managers"
  | "gpu-ml"
  | "tools"
  | "runtimes";

export const CATEGORY_LABELS: Record<Category, string> = {
  languages: "Languages",
  "package-managers": "Package Managers",
  "gpu-ml": "GPU / ML",
  tools: "Tools",
  runtimes: "Runtimes",
};

export interface InstallCommand {
  program: string;
  args: string[];
  label: string;
}

export interface VersionVariant {
  id: string;
  label: string;
  install: Partial<Record<Platform, InstallCommand[]>>;
}

export interface Dependency {
  id: string;
  name: string;
  description: string;
  category: Category;
  icon: string;
  website: string;
  detect: {
    program: string;
    args: string[];
  };
  versionParse?: (output: string) => string | null;
  install: Partial<Record<Platform, InstallCommand[]>>;
  variants?: VersionVariant[];
  defaultVariant?: string;
}

export interface DependencyState {
  status: DependencyStatus;
  version: string | null;
  error: string | null;
}
