export interface LocalSourceFile {
  resolvedPath: string;
  name: string;
  content: string;
  size: number;
  lastModified: number;
}

export interface LocalDirEntry {
  name: string;
  path: string;
  kind: 'file' | 'directory';
}

declare global {
  interface Window {
    showDirectoryPicker?: (options?: {
      id?: string;
      mode?: 'read' | 'readwrite';
    }) => Promise<FileSystemDirectoryHandle>;
  }
}

export function isFileSystemAccessSupported(): boolean {
  return typeof window !== 'undefined' && typeof window.showDirectoryPicker === 'function';
}

export function normalizeWinPath(p: string): string {
  return p
    .replace(/\\/g, '/')
    .replace(/^[A-Za-z]:\//, '')
    .replace(/^Development\//i, '')
    .replace(/^\/+|\/+$/g, '')
    .trim();
}

export function looksLikeSourceFilePath(raw: string): boolean {
  const cleaned = raw.trim();
  if (!cleaned || cleaned.length > 260) return false;
  if (/^https?:\/\//i.test(cleaned)) return false;
  // Must have a path separator or a known code/doc extension
  const hasSlash = cleaned.includes('/') || cleaned.includes('\\');
  const hasExt =
    /\.(cs|ts|tsx|js|jsx|py|md|json|yaml|yml|shader|hlsl|uss|uxml|csproj|sln|txt|cfg|ini|toml)$/i.test(
      cleaned
    );
  return hasExt || (hasSlash && !cleaned.includes(' '));
}

async function tryNavigateFile(
  rootHandle: FileSystemDirectoryHandle,
  segments: string[]
): Promise<FileSystemFileHandle | null> {
  if (segments.length === 0) return null;
  let dir: FileSystemDirectoryHandle = rootHandle;
  try {
    for (let i = 0; i < segments.length - 1; i += 1) {
      dir = await dir.getDirectoryHandle(segments[i]);
    }
    return await dir.getFileHandle(segments[segments.length - 1]);
  } catch {
    return null;
  }
}

async function tryNavigateDir(
  rootHandle: FileSystemDirectoryHandle,
  segments: string[]
): Promise<FileSystemDirectoryHandle | null> {
  let dir: FileSystemDirectoryHandle = rootHandle;
  try {
    for (const seg of segments) {
      if (!seg) continue;
      dir = await dir.getDirectoryHandle(seg);
    }
    return dir;
  } catch {
    return null;
  }
}

function buildPathAttempts(
  rootName: string,
  targetPath: string,
  candidateSourcePath?: string
): string[][] {
  const normTarget = normalizeWinPath(targetPath);
  const normSource = candidateSourcePath ? normalizeWinPath(candidateSourcePath) : '';
  const attempts: string[] = [];

  const pushUnique = (p: string) => {
    const clean = p.replace(/^\/+|\/+$/g, '');
    if (clean && !attempts.includes(clean)) {
      attempts.push(clean);
    }
  };

  // 1. Combined candidateSourcePath + targetPath (if targetPath isn't already prefixed)
  if (normSource && !normTarget.toLowerCase().startsWith(normSource.toLowerCase())) {
    pushUnique(`${normSource}/${normTarget}`);
  }

  // 2. Direct path from selected root
  pushUnique(normTarget);

  // 3. If user picked a subdirectory whose name matches the first segment (e.g. "Game Development")
  const rootLower = rootName.toLowerCase();
  for (const base of [...attempts]) {
    const parts = base.split('/');
    const idx = parts.findIndex((seg) => seg.toLowerCase() === rootLower);
    if (idx !== -1 && idx < parts.length - 1) {
      pushUnique(parts.slice(idx + 1).join('/'));
    }
    // Also try stripping top-level area folder (e.g. "Game Development/...")
    if (parts.length > 1) {
      pushUnique(parts.slice(1).join('/'));
    }
  }

  return attempts.map((a) => a.split('/').filter(Boolean));
}

export async function readLocalSourceFile(
  rootHandle: FileSystemDirectoryHandle,
  targetPath: string,
  candidateSourcePath?: string
): Promise<LocalSourceFile> {
  const attempts = buildPathAttempts(rootHandle.name, targetPath, candidateSourcePath);

  for (const segments of attempts) {
    const fileHandle = await tryNavigateFile(rootHandle, segments);
    if (fileHandle) {
      const file = await fileHandle.getFile();
      if (file.size > 2 * 1024 * 1024) {
        throw new Error(
          `File "${segments.join('/')}" is ${(file.size / (1024 * 1024)).toFixed(
            1
          )} MB (exceeds 2 MB preview limit).`
        );
      }
      const content = await file.text();
      return {
        resolvedPath: segments.join('/'),
        name: file.name,
        content,
        size: file.size,
        lastModified: file.lastModified,
      };
    }
  }

  throw new Error(
    `Could not locate "${targetPath}" inside connected folder "${rootHandle.name}". Checked ${attempts
      .map((a) => a.join('/'))
      .join(', ')}.`
  );
}

const SKIP_DIRS = new Set(['node_modules', '.git', 'Library', 'Temp', 'obj', 'bin', '.vs', '__pycache__']);

export async function listLocalDirectory(
  rootHandle: FileSystemDirectoryHandle,
  targetPath: string,
  candidateSourcePath?: string
): Promise<{ resolvedDir: string; entries: LocalDirEntry[] }> {
  const attempts = targetPath
    ? buildPathAttempts(rootHandle.name, targetPath, candidateSourcePath)
    : [[]];

  for (const segments of attempts) {
    const dirHandle = await tryNavigateDir(rootHandle, segments);
    if (dirHandle) {
      const entries: LocalDirEntry[] = [];
      const base = segments.join('/');
      for await (const [name, handle] of dirHandle.entries()) {
        if (handle.kind === 'directory' && SKIP_DIRS.has(name)) continue;
        entries.push({
          name,
          path: base ? `${base}/${name}` : name,
          kind: handle.kind,
        });
      }
      entries.sort((a, b) => {
        if (a.kind !== b.kind) return a.kind === 'directory' ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
      return { resolvedDir: base || rootHandle.name, entries };
    }
  }

  throw new Error(`Directory "${targetPath}" not found inside "${rootHandle.name}".`);
}
