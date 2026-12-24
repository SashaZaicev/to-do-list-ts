import { expect, test, vi } from 'vitest';
import ReactDOM from 'react-dom';

test('mounts the application with its real providers', async () => {
  const root = document.createElement('div');
  root.id = 'root';
  document.body.appendChild(root);
  // Keep the smoke test independent of external services.
  const request = vi.spyOn(XMLHttpRequest.prototype, 'send').mockImplementation(() => {});
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
  try {
    await import('./index');
    await vi.waitFor(() => expect(root.childElementCount).toBeGreaterThan(0));
  } finally {
    ReactDOM.unmountComponentAtNode(root);
    root.remove();
    request.mockRestore();
    vi.unstubAllGlobals();
  }
});
