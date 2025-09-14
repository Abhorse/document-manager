import type { ForgeConfig } from '@electron-forge/shared-types';
import { MakerSquirrel } from '@electron-forge/maker-squirrel';
import { MakerZIP } from '@electron-forge/maker-zip';
import { MakerDeb } from '@electron-forge/maker-deb';
import { MakerRpm } from '@electron-forge/maker-rpm';
import { AutoUnpackNativesPlugin } from '@electron-forge/plugin-auto-unpack-natives';
import { WebpackPlugin } from '@electron-forge/plugin-webpack';
import { FusesPlugin } from '@electron-forge/plugin-fuses';
import { FuseV1Options, FuseVersion } from '@electron/fuses';

import { mainConfig } from './webpack.main.config';
import { rendererConfig } from './webpack.renderer.config';

const config: ForgeConfig = {
  packagerConfig: {
    asar: true,
    icon: './src/assets/icon.png',
    name: 'Document Manager',
    executableName: 'DocumentManager',
    appBundleId: 'com.documentmanager.app',
    appCategoryType: 'public.app-category.productivity',
    appVersion: '1.0.0',
    buildVersion: '1.0.0',
    protocols: [
      {
        name: 'document-manager',
        schemes: ['document-manager']
      }
    ]
  },
  rebuildConfig: {},
  makers: [
    new MakerZIP({}, ['win32', 'darwin', 'linux']),
    new MakerSquirrel({
      name: 'DocumentManager',
      iconUrl: './src/assets/icon.png',
      setupIcon: './src/assets/icon.png',
      setupExe: 'DocumentManagerSetup.exe',
      setupMsi: 'DocumentManagerSetup.msi',
      loadingGif: './src/assets/icon.png',
      noMsi: false,
      remoteReleases: 'https://github.com/yourusername/document-manager/releases',
      authors: 'aashish.bhorse',
      description: 'A powerful desktop application for managing and searching through documents',
    }),
    new MakerRpm({
      options: {
        icon: './src/assets/icon.svg',
      },
    }),
    new MakerDeb({
      options: {
        icon: './src/assets/icon.svg',
      },
    }),
  ],
  plugins: [
    new AutoUnpackNativesPlugin({}),
    new WebpackPlugin({
      mainConfig,
      renderer: {
        config: rendererConfig,
        entryPoints: [
          {
            html: './src/index.html',
            js: './src/renderer.tsx',
            name: 'main_window',
            preload: {
              js: './src/preload.ts',
            },
          },
        ],
      },
    }),
    // Fuses are used to enable/disable various Electron functionality
    // at package time, before code signing the application
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};

export default config;
