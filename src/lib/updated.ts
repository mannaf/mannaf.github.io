/** "Last updated" dates: the date of the last Git commit that changed a content file. */
import { execFileSync } from 'node:child_process';

const cache = new Map<string, Date | undefined>();
export function lastUpdated(filePath?: string): Date | undefined {
  if (!filePath) return undefined;
  if (!cache.has(filePath)) {
    let d: Date | undefined;
    try {
      const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', filePath], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      d = out ? new Date(out) : undefined;
    } catch { d = undefined; } // not a Git checkout (e.g. local copy without history)
    cache.set(filePath, d);
  }
  return cache.get(filePath);
}

/** Time of this build (shown in the footer as "Site last updated"). */
export const BUILD_DATE = new Date();
