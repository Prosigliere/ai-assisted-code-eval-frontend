import { defineConfig } from 'orval';

// The contract. It is committed, so everyone generates the same client.
// Set ORVAL_SPEC to generate from another file or a running backend.
const SPEC = process.env.ORVAL_SPEC ?? './openapi/spec.yaml';

export default defineConfig({
  api: {
    input: {
      target: SPEC,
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
