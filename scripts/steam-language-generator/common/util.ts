/**
 * Filesystem and HTTP download helpers shared across the Steam language code-generation scripts.
 */

import { promises as fs } from "node:fs";
import * as path from "node:path";

/**
 * Ensures that the directory for a given file path exists, creating it if necessary.
 */
export async function ensureDirectoryExists(filePath: string): Promise<void> {
  const dir = path.dirname(filePath);
  try {
    await fs.mkdir(dir, { recursive: true });
  } catch (error) {
    console.error(`Failed to ensure directory exists: ${dir}`, error);
    throw error;
  }
}

/**
 * Writes content to a file, ensuring the directory exists first.
 */
export async function writeFileAsync(filePath: string, content: string): Promise<void> {
  await ensureDirectoryExists(filePath);
  await fs.writeFile(filePath, content, "utf8");
}

/**
 * Recursively finds all files with a specific extension in a directory, ignoring specified paths.
 */
export async function findFilesRecursive(
  dir: string,
  extension: string,
  skipPaths: string[] = [],
): Promise<string[]> {
  const results: string[] = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (skipPaths.includes(entry.name)) {
      continue;
    }

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      results.push(...(await findFilesRecursive(fullPath, extension, skipPaths)));
    } else if (path.extname(entry.name) === `.${extension}`) {
      results.push(fullPath);
    }
  }
  return results;
}

/**
 * Fetches text content from a URL.
 * Throws an error if the network response is not OK.
 */
export async function fetchContent(url: string, options?: RequestInit): Promise<string> {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
  }
  return response.text();
}

/**
 * Fetches and parses JSON content from a URL.
 * Throws an error if the network response is not OK.
 */
export async function fetchJson<T = unknown>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}
