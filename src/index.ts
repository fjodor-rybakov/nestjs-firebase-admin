import { InjectFirebaseAdminApp } from './decorators/inject-firebase-admin-app.decorator.js';
import { ModuleOptions } from './firebase-admin.module-definition.js';
import {
  ExtraModuleOptions,
  FirebaseAdminModule,
} from './firebase-admin.module.js';
import { constructFirebaseAppName } from './utils/construct-firebase-app-name.js';

// Modules
export { FirebaseAdminModule };

// Decorators
export { InjectFirebaseAdminApp };

// Utils
export { constructFirebaseAppName };

// Types
export type { ExtraModuleOptions, ModuleOptions };
