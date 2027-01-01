export const STORAGE_KEY = 'form_v1';
export const DRAFT_KEY = 'form_draft_v1';

const UTF8_BOM = '\uFEFF';

function isQuotaError(err) {
  if (!err || typeof err !== 'object') return false;
  return (
    err.name === 'QuotaExceededError' ||
    err.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    err.code === 22 ||
    err.code === 1014
  );
}

function saveList(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      code: isQuotaError(err) ? 'QUOTA_EXCEEDED' : 'STORAGE_ERROR',
    };
  }
}

export function listSubmissions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item.id === 'string' && typeof item.fullName === 'string');
  } catch {
    return [];
  }
}

export function addSubmission(rawData) {
  // Never store passwords or confirmation fields
  const submission = {
    id: `SUB-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
    fullName: String(rawData.fullName || '').trim(),
    dob: String(rawData.dob || '').trim(),
    city: String(rawData.city || '').trim(),
    email: String(rawData.email || '').trim(),
    phone: String(rawData.phone || '').trim(),
    notes: String(rawData.notes || '').trim(),
    termsAccepted: Boolean(rawData.termsAccepted),
  };

  const current = listSubmissions();
  const next = [submission, ...current];
  const persist = saveList(next);
  if (!persist.ok) {
    return { ok: false, code: persist.code };
  }

  return { ok: true, submission, submissions: next };
}

export function removeSubmission(id) {
  const current = listSubmissions();
  const next = current.filter((item) => item.id !== id);
  const persist = saveList(next);
  if (!persist.ok) {
    return { ok: false, code: persist.code };
  }
  return { ok: true, submissions: next };
}

export function clearSubmissions() {
  const persist = saveList([]);
  if (!persist.ok) {
    return { ok: false, code: persist.code };
  }
  return { ok: true, submissions: [] };
}

export function saveDraft(draftState) {
  try {
    // Strip passwords from draft persistence as well
    const safeDraft = {
      step: draftState.step,
      fullName: String(draftState.fullName || ''),
      dob: String(draftState.dob || ''),
      city: String(draftState.city || ''),
      email: String(draftState.email || ''),
      phone: String(draftState.phone || ''),
      notes: String(draftState.notes || ''),
      termsAccepted: Boolean(draftState.termsAccepted),
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(safeDraft));
  } catch {
    // Ignore draft storage failures
  }
}

export function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Ignore
  }
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function exportJSON(submissions) {
  const dateTag = new Date().toISOString().slice(0, 10);
  triggerDownload(
    `registrations-${dateTag}.json`,
    JSON.stringify(submissions, null, 2),
    'application/json;charset=utf-8;'
  );
}

export function exportCSV(submissions) {
  const headers = ['id', 'submittedAt', 'fullName', 'dob', 'city', 'email', 'phone', 'notes'];
  const rows = submissions.map((s) => [
    s.id,
    s.submittedAt,
    s.fullName,
    s.dob,
    s.city,
    s.email,
    s.phone,
    s.notes || '',
  ]);
  const lines = [headers.map(escapeCsvCell).join(','), ...rows.map((r) => r.map(escapeCsvCell).join(','))];
  const csvWithBom = `${UTF8_BOM}${lines.join('\r\n')}`;
  const dateTag = new Date().toISOString().slice(0, 10);
  triggerDownload(`registrations-${dateTag}.csv`, csvWithBom, 'text/csv;charset=utf-8;');
}
