import type { ResolvedOptions } from './types'
import { glob } from 'tinyglobby'
import { createFileFilter, debug, expandBraces, extensionsToGlob } from './utils'

function layoutGlob({ exclude, extensions }: Pick<ResolvedOptions, 'exclude' | 'extensions'>) {
  return {
    pattern: `**/*.${extensionsToGlob(extensions)}`,
    ignore: ['node_modules', '.git', '**/__*__/*', ...expandBraces(exclude)],
  }
}

export async function getFilesFromPath(path: string, options: ResolvedOptions): Promise<string[]> {
  const { pattern, ignore } = layoutGlob(options)
  debug(options.extensions)

  const files = await glob(pattern, {
    ignore,
    onlyFiles: true,
    // Otherwise a directory named like `group.vue/` matches and every file inside it is returned.
    expandDirectories: false,
    cwd: path,
  })

  return files
}

/**
 * Whether a path relative to a layouts directory would be picked up by `getFilesFromPath`,
 * so the watcher only reacts to files that can change the set of layouts.
 */
export function createLayoutFileFilter(options: ResolvedOptions): (relativePath: string) => boolean {
  const { pattern, ignore } = layoutGlob(options)
  return createFileFilter(pattern, ignore)
}
