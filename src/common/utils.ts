import { access, constants, readdir } from "node:fs/promises";
import path from "node:path";
import type { SteamJWT } from "@/steam-protocol/types";

/**
 * Normalize a path to an absolute, POSIX-style string (forward slashes).
 * @param p - The path to normalize.
 * @returns The normalized absolute POSIX path.
 */
const normalize = (p: string): string => {
  return path.resolve(p).replace(/\\/g, "/");
};

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

/**
 * Check if a path exists (async, non-blocking).
 * @param filePath - The path to check.
 * @returns True if path exists, false otherwise.
 */
const pathExists = async (filePath: string): Promise<boolean> => {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
};

/**
 * Get file paths recursively by extension.
 * Excludes files located directly inside any directory in `ignoreDirs`.
 *
 * @param dirPath - The root directory to search in.
 * @param fileExtension - The file extension to filter by (e.g., '.ts', 'js').
 * @param ignoreDirs - Array of directory paths; files directly inside these will be ignored.
 * @returns Array of absolute file paths matching the extension.
 */
const findFilesRecursive = async (
  dirPath: string,
  fileExtension: string,
  ignoreDirs: string[] = [],
): Promise<string[]> => {
  try {
    const ext = fileExtension.startsWith(".") ? fileExtension : `.${fileExtension}`;
    const ignoredDirs = new Set(ignoreDirs.map(normalize));
    const entries = await readdir(dirPath, { withFileTypes: true, recursive: true });

    const files: string[] = [];
    for (const entry of entries) {
      if (!entry.isFile() || !entry.name.endsWith(ext)) {
        continue;
      }
      const fullPath = normalize(path.join(entry.parentPath, entry.name));
      if (!ignoredDirs.has(path.posix.dirname(fullPath))) {
        files.push(fullPath);
      }
    }

    return files;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(
      `Failed to get files in '${dirPath}' with extension '${fileExtension}': ${message}`,
      { cause: error },
    );
  }
};

/**
 * Get all immediate subdirectory names in a directory (non-recursive).
 *
 * @param dirPath - The directory path to search in.
 * @returns Array of subdirectory names (not full paths).
 */
const listSubdirectories = async (dirPath: string): Promise<string[]> => {
  try {
    const entries = await readdir(dirPath, { withFileTypes: true });
    return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to get subdirectories in '${dirPath}': ${message}`, { cause: error });
  }
};

const jwtToJson = (token: string): SteamJWT => {
  const parts = token.split(".");
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
    throw new Error("Invalid JWT format");
  }

  let header: unknown;
  let payload: unknown;
  try {
    header = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
    payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
  } catch (error) {
    throw new Error("Invalid JWT format", { cause: error });
  }

  if (!isPlainObject(header) || !isPlainObject(payload)) {
    throw new Error("Invalid JWT format");
  }

  return {
    header: header as SteamJWT["header"],
    payload: payload as SteamJWT["payload"],
  };
};

/**
 * Checks structural claims and expiration of a Steam refresh token (does not verify cryptographic signature).
 */
const isValidRefreshToken = (jwt: SteamJWT | string): boolean => {
  const now = Math.floor(Date.now() / 1000);

  let parsed: SteamJWT;
  if (typeof jwt === "string") {
    try {
      parsed = jwtToJson(jwt);
    } catch {
      return false;
    }
  } else {
    parsed = jwt;
  }

  const payload = parsed?.payload;
  if (!isPlainObject(payload)) {
    return false;
  }

  return (
    payload.iss === "steam" &&
    payload.per === 1 &&
    typeof payload.exp === "number" &&
    Number.isFinite(payload.exp) &&
    typeof payload.nbf === "number" &&
    Number.isFinite(payload.nbf) &&
    payload.exp > now &&
    payload.nbf <= now
  );
};

export { findFilesRecursive, isValidRefreshToken, jwtToJson, listSubdirectories, pathExists };
