import { DynamicModule, Provider } from '@nestjs/common';
import { Module } from '@nestjs/common';
import {
  FIREBASE_ADMIN_ASYNC_OPTIONS_TYPE,
  FIREBASE_ADMIN_OPTIONS_TYPE,
  FirebaseAdminCoreModule,
} from './firebase-admin.module-definition.js';
import { constructCoreFirebaseAppName } from './utils/construct-core-firebase-app-name.js';
import { constructFirebaseAppName } from './utils/construct-firebase-app-name.js';

export type ExtraModuleOptions = {
  isGlobal?: boolean;
  appName?: string;
};

@Module({})
export class FirebaseAdminModule {
  public static forRoot(
    options: typeof FIREBASE_ADMIN_OPTIONS_TYPE & ExtraModuleOptions,
  ): DynamicModule {
    const providers = FirebaseAdminModule.createProviders([options.appName]);

    return {
      module: FirebaseAdminModule,
      global: options.isGlobal,
      imports: [FirebaseAdminCoreModule.register(options)],
      providers,
      exports: providers,
    };
  }

  public static forRootAsync(
    options: typeof FIREBASE_ADMIN_ASYNC_OPTIONS_TYPE & ExtraModuleOptions,
  ): DynamicModule {
    const providers = FirebaseAdminModule.createProviders([options.appName]);

    return {
      module: FirebaseAdminModule,
      global: options.isGlobal,
      imports: [FirebaseAdminCoreModule.registerAsync(options)],
      providers: providers,
      exports: providers,
    };
  }

  static forFeature(appNames: string[] = []): DynamicModule {
    const providers = FirebaseAdminModule.createProviders(appNames);

    return {
      module: FirebaseAdminModule,
      providers,
      exports: providers,
    };
  }

  private static createProviders(
    appNames: (string | undefined)[] = [],
  ): Provider[] {
    if (appNames.length === 0) {
      const providerKey = constructFirebaseAppName();

      return [
        {
          provide: providerKey,
          useExisting: constructCoreFirebaseAppName(providerKey),
        },
      ];
    }

    return appNames.map((appName) => {
      const providerKey = constructFirebaseAppName(appName);

      return {
        provide: providerKey,
        useExisting: constructCoreFirebaseAppName(providerKey),
      };
    });
  }
}
