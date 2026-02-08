import type { Dependency, InstallCommand, Platform } from "../types/dependency";

export function resolveInstallCommands(
  dep: Dependency,
  platform: Platform,
  variantId?: string
): InstallCommand[] {
  if (variantId && dep.variants) {
    const variant = dep.variants.find((v) => v.id === variantId);
    if (variant) {
      return variant.install[platform] ?? [];
    }
  }
  return dep.install[platform] ?? [];
}
