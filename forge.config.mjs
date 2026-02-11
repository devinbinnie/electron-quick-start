import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  packagerConfig: {
    appBundleId: 'com.github.electron.minimal-repro',
    category: 'public.app-category.utilities',
    osxSign: {
      hardenedRuntime: false,
      type: process.env.MAS_DEV ? 'development' : 'distribution',
      provisioningProfile: path.join(__dirname, 'dev.provisionprofile'),
      entitlements: path.join(__dirname, 'build', 'entitlements.mas.plist'),
      entitlementsInherit: path.join(__dirname, 'build', 'entitlements.mas.inherit.plist'),
    },
  },
  makers: [
    {
      name: '@electron-forge/maker-pkg',
      platforms: ['mas'],
      config: {},
    },
  ],
};
