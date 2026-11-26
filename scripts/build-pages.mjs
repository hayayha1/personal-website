import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const stage = path.resolve(root, '.pages-build');
if (stage !== path.join(root, '.pages-build')) throw new Error('Invalid build directory');
console.log(`Preparing static build in ${stage}`);
fs.rmSync(stage, { recursive: true, force: true });
fs.mkdirSync(stage, { recursive: true });
for (const entry of ['src', 'public', 'package.json', 'tsconfig.json', 'postcss.config.mjs', '.eslintrc.json']) {
  fs.cpSync(path.join(root, entry), path.join(stage, entry), {
    recursive: true,
    filter: (source) => {
      const relative = path.relative(root, source).replaceAll('\\', '/');
      return !['src/app/api', 'src/app/portrait', 'public/Projects'].some((prefix) => relative === prefix || relative.startsWith(`${prefix}/`))
        && !['public/01_aitezaz_resume.pdf', 'public/og-image.png'].includes(relative);
    },
  });
}
// Project sharing images use a server renderer; the static site uses its metadata instead.
fs.rmSync(path.join(stage, 'src/app/projects/[slug]/opengraph-image.tsx'));
for (const file of ['robots.ts', 'sitemap.ts', 'manifest.ts']) {
  const target = path.join(stage, 'src/app', file);
  fs.appendFileSync(target, "\nexport const dynamic = 'force-static';\n");
}
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '/personal-website';
fs.writeFileSync(path.join(stage, 'next.config.mjs'), `export default ${JSON.stringify({
  output: 'export', basePath, trailingSlash: true, images: { unoptimized: true },
})};\n`);
const result = spawnSync(process.execPath, [path.join(root, 'node_modules/next/dist/bin/next'), 'build', stage], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, NEXT_PUBLIC_STATIC_EXPORT: '1', NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://hayayha1.github.io/personal-website', RESEND_API_KEY: '', GMAIL_APP_PASSWORD: '' },
});
if (result.status !== 0) process.exit(result.status || 1);
fs.writeFileSync(path.join(stage, 'out/.nojekyll'), '');
fs.copyFileSync(path.join(root, 'LICENSE'), path.join(stage, 'out/LICENSE.txt'));
console.log(`Static website ready: ${path.join(stage, 'out')}`);
