import { defineConfig } from 'orval';

const DEFAULT_SPEC_URL = 'http://localhost:3000/docs/raw';

export default defineConfig({
  api: {
    input: {
      target: process.env.ORVAL_SPEC ?? DEFAULT_SPEC_URL,
    },
    output: {
      target: './src/api/generated.ts',
      client: 'react-query',
      mode: 'single',
      override: {
        mutator: {
          path: './src/api/custom-fetch.ts',
          name: 'customFetch',
        },
        query: {
          useMutation: true,
        },
        fetch: {
          forceSuccessResponse: true,
        },
      },
    },
    hooks: {
      afterAllFilesWrite: 'prettier --write',
    },
  },
});
