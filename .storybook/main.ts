import type { StorybookConfig } from '@storybook/react-webpack5';
import path from 'path';
import type { Configuration, RuleSetRule } from 'webpack';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
  docs: {
    autodocs: 'tag',
  },
  webpackFinal: async (config: Configuration) => {
    if (config.experiments) {
      delete (config.experiments as { typescript?: unknown }).typescript;
    }

    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
      '@': path.resolve(__dirname, '../src'),
    };
    config.resolve.extensions = Array.from(
      new Set([...(config.resolve.extensions ?? []), '.ts', '.tsx']),
    );

    const rules = (config.module?.rules ?? []) as RuleSetRule[];
    const hasTsLoader = rules.some((rule) => {
      if (!rule || typeof rule !== 'object' || !('test' in rule)) return false;
      if (!(rule.test instanceof RegExp) || !rule.test.test('file.tsx')) {
        return false;
      }
      return JSON.stringify(rule.use ?? rule.loader ?? '').includes('ts-loader');
    });

    if (!hasTsLoader) {
      rules.unshift({
        test: /\.(ts|tsx)$/,
        use: [
          {
            loader: require.resolve('ts-loader'),
            options: {
              transpileOnly: true,
              compilerOptions: {
                jsx: 'react-jsx',
              },
            },
          },
        ],
        exclude: /node_modules/,
      });
    }

    config.module = config.module ?? {};
    config.module.rules = rules;

    return config;
  },
};

export default config;
