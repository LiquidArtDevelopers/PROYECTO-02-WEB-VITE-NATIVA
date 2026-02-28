import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

const projectRoot = process.cwd();

function discoverHtmlEntries(startDir, entries = {}) {
  const dirEntries = fs.readdirSync(startDir, { withFileTypes: true });

  for (const dirEntry of dirEntries) {
    const fullPath = path.join(startDir, dirEntry.name);

    if (dirEntry.isDirectory()) {
      if (['node_modules', 'dist', '.git'].includes(dirEntry.name)) {
        continue;
      }

      discoverHtmlEntries(fullPath, entries);
      continue;
    }

    if (!dirEntry.isFile() || dirEntry.name !== 'index.html') {
      continue;
    }

    const relativePath = path.relative(projectRoot, fullPath).replace(/\\/g, '/');
    const key = relativePath === 'index.html'
      ? 'index'
      : relativePath.replace('/index.html', '').replace(/\//g, '-');

    entries[key] = fullPath;
  }

  return entries;
}

const htmlEntries = discoverHtmlEntries(projectRoot);

export default defineConfig({
  server: {
    host: 'localhost',
    port: 3000,
    strictPort: true
  },
  preview: {
    host: 'localhost',
    port: 3000,
    strictPort: true
  },
  build: {
    rollupOptions: {
      input: htmlEntries
    }
  }
});
