// ==UserScript==
// @name         x-read Notes
// @namespace    https://read.danjia.me/
// @version      1.0.0
// @description  Show x-read journal notes on the original publisher page.
// @match        http://*/*
// @match        https://*/*
// @run-at       document-idle
// @inject-into  content
// @noframes
// @grant        GM.setValue
// @grant        GM.getValue
// @grant        GM.deleteValue
// @grant        GM.listValues
// @grant        GM.openInTab
// ==/UserScript==

const journal = 'https://read.danjia.me';
const marker = '#x-read-notes=';
const keyPrefix = 'x-read-handoff:';
const lifetime = 15 * 60 * 1000;

function publisherURL(value) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password &&
      url.origin !== journal ? url : null;
  } catch {
    return null;
  }
}

function validNotes(notes) {
  return Array.isArray(notes) && notes.length > 0 && notes.length <= 250 &&
    notes.every(note => typeof note?.heading === 'string' && note.heading.length <= 500 &&
      typeof note.passage === 'string' && note.passage.length <= 250 &&
      typeof note.title === 'string' && note.title.length <= 500 &&
      typeof note.text === 'string' && note.text.trim() && note.text.length <= 16000);
}

async function openArticle(event) {
  const request = event.data;
  if (event.source !== window || event.origin !== journal ||
      request?.type !== 'x-read:open-with-notes' || typeof request.id !== 'string') return;

  let ok = false;
  let key;
  try {
    const url = publisherURL(request.source);
    if (url && validNotes(request.notes)) {
      const now = Date.now();
      const expired = (await GM.listValues()).filter(name =>
        name.startsWith(keyPrefix) && Number(name.slice(keyPrefix.length).split(':')[0]) <= now
      );
      await Promise.all(expired.map(name => GM.deleteValue(name)));

      const token = (now + lifetime) + ':' + crypto.randomUUID();
      key = keyPrefix + token;
      await GM.setValue(key, {source: url.href, notes: request.notes});
      url.hash = marker + token;
      await GM.openInTab(url.href);
      ok = true;
    }
  } catch {
    if (key) await GM.deleteValue(key).catch(() => {});
  }
  window.postMessage({type: 'x-read:extension-result', id: request.id, ok}, journal);
}

async function showNotes() {
  const current = new URL(location.href);
  if (!current.hash.startsWith(marker)) return;
  const token = current.hash.slice(marker.length);
  if (!/^\d{13}:[0-9a-f-]{36}$/.test(token)) return;
  const key = keyPrefix + token;
  if (Number(token.split(':')[0]) <= Date.now()) {
    await GM.deleteValue(key);
    return;
  }

  const item = await GM.getValue(key);
  const original = publisherURL(item?.source);
  current.hash = '';
  if (!original || !validNotes(item.notes)) return;
  const originalHash = original.hash;
  original.hash = '';
  if (original.href !== current.href || !placeXReadNotes(current.href, item.notes)) return;

  current.hash = originalHash;
  history.replaceState(history.state, '', current.href);
  if (originalHash) {
    try {
      document.getElementById(decodeURIComponent(originalHash.slice(1)))?.scrollIntoView();
    } catch { /* Some publishers use fragments that are not element IDs. */ }
  }
  await GM.deleteValue(key);
}

if (location.origin === journal) {
  window.addEventListener('message', openArticle);
} else {
  showNotes().catch(() => {});
}
