import { defineConfig } from 'drizzle-kit';
import { pathToFileURL } from 'node:url';

const dbFile =
  '/Users/alex/Library/Application Support/rubicon-flow/db/message.db';

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'sqlite',

  dbCredentials: {
    url: pathToFileURL(dbFile).href,
  },
});
