import { readFile, rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

export default defineConfig({
  trailingSlash: 'always',
  site: process.env.SITE_URL || undefined,
  base: process.env.SITE_BASE_PATH || '/',
  devToolbar: { enabled: false },
  integrations: [{
    name: 'include-tina-admin-only-in-cms-build',
    hooks: {
      async 'astro:build:done'({ dir }) {
        const admin = new URL('admin/', dir);
        if (process.env.RACO_BUILD_ADMIN !== '1') {
          await rm(admin, { recursive: true, force: true });
          return;
        }

        const index = await readFile(new URL('index.html', admin), 'utf8');
        if (!index.trim() || /\/admin\/src\/main\.tsx/.test(index)) {
          await rm(admin, { recursive: true, force: true });
          throw new Error('El panel de producción de TinaCMS no se ha generado.');
        }
      },
    },
  }],
});
