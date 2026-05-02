import { existsSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { inferPagePermalink } from "./page-metadata.js";

const TEMPLATE_EXTENSIONS = new Set([".md", ".njk", ".html"]);
const IGNORED_DIRECTORIES = new Set([".git", "_data", "_includes", "_site", "api", "node_modules"]);

function walk(directory, files = []) {
  if (!existsSync(directory)) {
    return files;
  }

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRECTORIES.has(entry.name)) {
        continue;
      }

      walk(path.join(directory, entry.name), files);
      continue;
    }

    if (entry.name.startsWith(".")) {
      continue;
    }

    if (TEMPLATE_EXTENSIONS.has(path.extname(entry.name))) {
      files.push(path.join(directory, entry.name));
    }
  }

  return files;
}

function parseFrontMatter(filePath) {
  const source = readFileSync(filePath, "utf8");
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);

  if (!match) {
    return {};
  }

  const data = {};
  for (const rawLine of match[1].split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) {
      continue;
    }

    const fieldMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!fieldMatch) {
      continue;
    }

    let [, key, value] = fieldMatch;
    value = value.trim();

    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    } else if (value === "true") {
      value = true;
    } else if (value === "false") {
      value = false;
    }

    data[key] = value;
  }

  return data;
}

function permalinkToOutputPath(permalink, outputDir) {
  const normalized = String(permalink).replace(/\\/g, "/");
  const trimmed = normalized.replace(/^\/+|\/+$/g, "");

  if (!trimmed) {
    return path.join(outputDir, "index.html");
  }

  if (trimmed.endsWith(".html")) {
    return path.join(outputDir, trimmed);
  }

  return path.join(outputDir, trimmed, "index.html");
}

function templatePathToOutputPath(relativeTemplatePath, outputDir, frontMatter = {}) {
  const inferredPermalink = inferPagePermalink(relativeTemplatePath, frontMatter);

  if (inferredPermalink === false) {
    return null;
  }

  if (typeof inferredPermalink === "string" && inferredPermalink.trim()) {
    return permalinkToOutputPath(inferredPermalink, outputDir);
  }

  const normalized = relativeTemplatePath.replace(/\\/g, "/");
  const withoutExtension = normalized.slice(0, normalized.length - path.extname(normalized).length);

  if (withoutExtension === "index" || withoutExtension.endsWith("/index")) {
    return path.join(outputDir, `${withoutExtension}.html`);
  }

  return path.join(outputDir, withoutExtension, "index.html");
}

function listHtmlFiles(directory, files = []) {
  if (!existsSync(directory)) {
    return files;
  }

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      listHtmlFiles(fullPath, files);
      continue;
    }

    if (entry.name.endsWith(".html")) {
      files.push(fullPath);
    }
  }

  return files;
}

function pruneEmptyDirectories(directory, stopDirectory) {
  let currentDirectory = directory;

  while (currentDirectory.startsWith(stopDirectory) && currentDirectory !== stopDirectory) {
    if (!existsSync(currentDirectory)) {
      currentDirectory = path.dirname(currentDirectory);
      continue;
    }

    try {
      if (readdirSync(currentDirectory).length > 0) {
        break;
      }
    } catch {
      currentDirectory = path.dirname(currentDirectory);
      continue;
    }

    rmSync(currentDirectory, { recursive: true, force: true });
    currentDirectory = path.dirname(currentDirectory);
  }
}

export function getExpectedOutputFiles(rootDir, outputDir) {
  return new Set(
    walk(rootDir)
      .map((absoluteTemplatePath) => {
        const relativeTemplatePath = path.relative(rootDir, absoluteTemplatePath);
        const frontMatter = parseFrontMatter(absoluteTemplatePath);

        return templatePathToOutputPath(relativeTemplatePath, outputDir, frontMatter);
      })
      .filter(Boolean),
  );
}

export function pruneOrphanedOutput(rootDir, outputDir) {
  const expectedOutputFiles = getExpectedOutputFiles(rootDir, outputDir);
  const removedFiles = [];

  for (const htmlFile of listHtmlFiles(outputDir)) {
    if (expectedOutputFiles.has(htmlFile)) {
      continue;
    }

    rmSync(htmlFile, { force: true });
    pruneEmptyDirectories(path.dirname(htmlFile), outputDir);
    removedFiles.push(htmlFile);
  }

  return removedFiles.sort();
}

export function outputFileExists(filepath) {
  try {
    return statSync(filepath).isFile();
  } catch {
    return false;
  }
}
