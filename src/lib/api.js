export async function api(path, options = {}) {
  const token = localStorage.getItem('wd_admin_token');
  const headers = { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers };
  const response = await fetch(`/api${path}`, { ...options, headers, body: options.body ? JSON.stringify(options.body) : undefined });
  let payload;
  try { payload = await response.json(); }
  catch {
    if (response.ok) throw new Error('The server returned a response we could not read. Please try again.');
    payload = null;
  }
  if (!response.ok) throw new Error(payload?.error || `The request failed (${response.status}). Please try again.`);
  return payload;
}

export const downloadLabel = async (node, filename = 'white-drop-label.png') => {
  const { toPng } = await import('html-to-image');
  const dataUrl = await toPng(node, { pixelRatio: 3, cacheBust: true });
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
};
