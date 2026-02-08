import { invoke } from "@tauri-apps/api/core";
import { dependencies } from "../registry/dependencies";
import { useDepStore } from "../store/useDepStore";

interface CommandResult {
  stdout: string;
  stderr: string;
  success: boolean;
}

export async function scanAllDependencies() {
  const { setState, setScanProgress, addToast } = useDepStore.getState();
  const total = dependencies.length;
  let scanned = 0;

  setScanProgress({ scanned: 0, total });

  for (const dep of dependencies) {
    setState(dep.id, { status: "checking", error: null });
  }

  await Promise.allSettled(
    dependencies.map(async (dep) => {
      try {
        const result = await invoke<CommandResult>("run_command", {
          program: dep.detect.program,
          args: dep.detect.args,
        });
        if (result.success) {
          const output = result.stdout || result.stderr;
          const version = dep.versionParse ? dep.versionParse(output) : output;
          setState(dep.id, { status: "installed", version: version ?? output });
        } else {
          setState(dep.id, { status: "not_installed", version: null });
        }
      } catch {
        setState(dep.id, { status: "not_installed", version: null });
      } finally {
        scanned++;
        setScanProgress({ scanned, total });
      }
    })
  );

  setScanProgress(null);

  const states = useDepStore.getState().states;
  const installed = Object.values(states).filter((s) => s.status === "installed").length;
  addToast({
    type: "success",
    message: `Scan complete — ${installed}/${total} dependencies found`,
  });
}
