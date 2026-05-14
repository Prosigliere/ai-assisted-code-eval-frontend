import { defineConfig } from "orval";

const specInput = process.env.ORVAL_SPEC ?? "./openapi/spec.yaml";

export default defineConfig({
  api: {
    input: {
      target: specInput,
    },
    output: {
      target: "./src/api/generated.ts",
      client: "react-query",
      mode: "single",
      override: {
        mutator: {
          path: "./src/api/custom-fetch.ts",
          name: "customFetch",
        },
        query: {
          useQuery: true,
          useMutation: true,
        },
      },
    },
  },
});
