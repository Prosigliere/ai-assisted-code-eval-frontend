import type { Page } from '@playwright/test';

// Replaces Google Identity Services so tests can drive sign-in without
// hitting accounts.google.com. The rendered button fires the credential
// callback on click, mimicking a successful Google sign-in.
//
// Network-level interception (page.route) isn't reliable here because
// MSW's service worker is active in dev:mock mode and refetches unhandled
// requests outside of Playwright's network layer. Instead, install the GSI
// stub via addInitScript and short-circuit the real script tag insertion
// so the real google.accounts.id never overwrites the stub.
export async function stubGoogleIdentityServices(
  page: Page,
  credential = 'e2e-mock-credential',
): Promise<void> {
  await page.addInitScript((cred: string) => {
    let pendingCallback: ((res: { credential: string }) => void) | null = null;
    Object.assign(window, {
      google: {
        accounts: {
          id: {
            initialize(opts: {
              callback?: (res: { credential: string }) => void;
            }) {
              pendingCallback = opts?.callback ?? null;
            },
            renderButton(el: HTMLElement | null) {
              if (!el) return;
              // React strict mode renders the host effect twice — keep
              // only a single stub button so getByTestId stays unambiguous.
              el.replaceChildren();
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.textContent = 'Sign in with Google';
              btn.setAttribute('data-testid', 'google-signin-stub');
              btn.addEventListener('click', () => {
                pendingCallback?.({ credential: cred });
              });
              el.appendChild(btn);
            },
            prompt() {},
            cancel() {},
            disableAutoSelect() {},
            revoke(_hint: string, cb?: (r: { successful: boolean }) => void) {
              cb?.({ successful: true });
            },
          },
        },
      },
    });

    // Neutralize the real gsi/client script tag (clear its src so the
    // browser doesn't fetch it) and synthesize an onload so
    // @react-oauth/google's `useLoadGsiScript` flips to "loaded" and
    // proceeds to call initialize + renderButton on the stub above.
    // The element is still actually appended so React's cleanup
    // (removeChild on unmount) doesn't throw.
    const isGsiScript = (node: Node): node is HTMLScriptElement =>
      node instanceof HTMLScriptElement &&
      typeof node.src === 'string' &&
      node.src.includes('accounts.google.com/gsi/client');
    const originalAppendChild = Node.prototype.appendChild;
    Node.prototype.appendChild = function <T extends Node>(node: T): T {
      if (isGsiScript(node)) {
        node.removeAttribute('src');
        const result = originalAppendChild.call(this, node) as T;
        queueMicrotask(() => {
          const onload = (node as HTMLScriptElement).onload;
          if (typeof onload === 'function') {
            onload.call(node, new Event('load'));
          }
          node.dispatchEvent(new Event('load'));
        });
        return result;
      }
      return originalAppendChild.call(this, node) as T;
    };
  }, credential);
}
