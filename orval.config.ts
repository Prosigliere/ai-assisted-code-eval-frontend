import { defineConfig } from "orval";

const BACKEND_SPEC_URL = "http://localhost:3000/docs/raw";
const LOCAL_SPEC_PATH = "./openapi/spec.yaml";

async function resolveSpecInput(): Promise<string> {
  if (process.env.ORVAL_SPEC) {
    return process.env.ORVAL_SPEC;
  }

  try {
    const res = await fetch(BACKEND_SPEC_URL, {
      signal: AbortSignal.timeout(2000),
    });
    if (res.ok) return BACKEND_SPEC_URL;
  } catch {
    // backend unreachable – use local spec
  }

  return LOCAL_SPEC_PATH;
}

export default resolveSpecInput().then((specInput) =>
  defineConfig({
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
  })
);
