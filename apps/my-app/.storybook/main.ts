import type { StorybookConfig } from '@analogjs/storybook-angular';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { type UserConfig, mergeConfig } from 'vite';

const require = createRequire(import.meta.url);

const config: StorybookConfig = {
  stories: ['../**/*.stories.@(js|jsx|ts|tsx|mdx)', '../**/*.mdx'],
  framework: {
    name: getAbsolutePath('@analogjs/storybook-angular'),
    options: {},
  },
  async viteFinal(config: UserConfig) {
    return mergeConfig(config, {
      plugins: [nxViteTsPaths()],
      mode: 'storybook',
      css: {
        preprocessorOptions: {
          scss: {
            loadPaths: ['assets/scss'],
          },
        },
      },
    } satisfies UserConfig);
  },
};

export default config;

function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, 'package.json')));
}
