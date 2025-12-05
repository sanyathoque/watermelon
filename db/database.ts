import LokiJSAdapter from '@nozbe/watermelondb/adapters/lokijs';
import Database from '@nozbe/watermelondb/Database';

import Note from './models/Note';
import { mySchema } from './schema';

const adapter = new LokiJSAdapter({
  schema: mySchema,
  useIncrementalIndexedDB: false,
  useWebWorker: false,
  // autosave: true,
  // autosaveInterval: 500,
});

export const database = new Database({
  adapter,
  modelClasses: [Note],
  // actionsEnabled: true,
});
