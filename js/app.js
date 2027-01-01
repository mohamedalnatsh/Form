import { CITY_IDS, applyI18n, getLang, setLang, t } from './i18n.js';
import {
  addSubmission,
  clearDraft,
  clearSubmissions,
  exportCSV,
  exportJSON,
  listSubmissions,
  loadDraft,
  removeSubmission,
  saveDraft,
} from './storage.js';
import {
  evaluatePasswordStrength,
  validateCity,
  validateDateOfBirth,
  validateEmail,
  validateFullName,
  validateNotes,
  validatePalestinianMobile,
  validatePassword,
  validatePasswordConfirm,
  validateTerms,
} from './validation.js';

const TOTAL_STEPS = 3;

const form = document.getElementById('registration-form');
const langArBtn = document.getElementById('lang-ar-btn');
const langEnBtn = document.getElementById('lang-en-btn');
const statusBanner = document.getElementById('status-banner');
const stepProgressText = document.getElementById('step-progress-text');
const stepLiveRegion = document.getElementById('step-live-region');
const stepErrorBanner = document.getElementById('step-error-banner');

const stepSections = {
  1: document.getElementById('step-1'),
  2: document.getElementById('step-2'),
  3: document.getElementById('step-3'),
};
const stepHeadings = {
  1: document.getElementById('step-1-heading'),
  2: document.getElementById('step-2-heading'),
  3: document.getElementById('step-3-heading'),
};
const stepIndicators = Array.from(document.querySelectorAll('[data-step-indicator]'));

const inputs = {
  fullName: document.getElementById('full-name'),
  email: document.getElementById('email'),
  phone: document.getElementById('phone'),
  password: document.getElementById('password'),
  confirmPassword: document.getElementById('confirm-password'),
  dob: document.getElementById('dob'),
  city: document.getElementById('city'),
  notes: document.getElementById('notes'),
  termsAccepted: document.getElementById('terms'),
};

const errorEls = {
  fullName: document.getElementById('full-name-error'),
  email: document.getElementById('email-error'),
  phone: document.getElementById('phone-error'),
  password: document.getElementById('password-error'),
  confirmPassword: document.getElementById('confirm-password-error'),
  dob: document.getElementById('dob-error'),
  city: document.getElementById('city-error'),
  notes: document.getElementById('notes-error'),
  termsAccepted: document.getElementById('terms-error'),
};

const togglePasswordBtn = document.getElementById('toggle-password-btn');
const toggleConfirmBtn = document.getElementById('toggle-confirm-btn');
const strengthMeter = document.getElementById('strength-meter');
const strengthLabel = document.getElementById('strength-label');
const notesCounter = document.getElementById('notes-counter');
const reviewSummaryEl = document.getElementById('review-summary');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const resetBtn = document.getElementById('reset-btn');

const submissionsSection = document.getElementById('submissions-section');
const submissionsCountEl = document.getElementById('submissions-count');
const submissionsTbody = document.getElementById('submissions-tbody');
const exportCsvBtn = document.getElementById('export-csv-btn');
const exportJsonBtn = document.getElementById('export-json-btn');
const clearSubmissionsBtn = document.getElementById('clear-submissions-btn');

let currentStep = 1;
const activeErrorCodes = {};

function el(tag, options = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(options)) {
    if (v === undefined || v === null) continue;
    if (k === 'className') node.className = v;
    else if (k === 'textContent') node.textContent = String(v);
    else if (k === 'dataset' && typeof v === 'object') {
      for (const [dk, dv] of Object.entries(v)) {
        node.dataset[dk] = String(dv);
      }
    } else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else {
      node.setAttribute(k, String(v));
    }
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      node.appendChild(document.createTextNode(String(child)));
    } else if (child instanceof Node) {
      node.appendChild(child);
    }
  }
  return node;
}

function populateCityOptions() {
  const placeholderOpt = inputs.city.querySelector('option[value=""]');
  const cityOptions = CITY_IDS.map((id) =>
    el('option', {
      value: id,
      'data-i18n': `city_${id}`,
      textContent: t(`city_${id}`),
    })
  );
  inputs.city.replaceChildren(placeholderOpt, ...cityOptions);
}

function getFormSnapshot() {
  return {
    fullName: inputs.fullName.value,
    email: inputs.email.value,
    phone: inputs.phone.value,
    password: inputs.password.value,
    confirmPassword: inputs.confirmPassword.value,
    dob: inputs.dob.value,
    city: inputs.city.value,
    notes: inputs.notes.value,
    termsAccepted: inputs.termsAccepted.checked,
  };
}

function showStatusBanner(message, isError = false) {
  statusBanner.textContent = message;
  statusBanner.classList.toggle('is-error', isError);
  statusBanner.hidden = false;
}

function setFieldError(fieldName, errorCode) {
  const input = inputs[fieldName];
  const errorEl = errorEls[fieldName];
  if (!input || !errorEl) return;

  if (errorCode) {
    activeErrorCodes[fieldName] = errorCode;
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = t(`err_${errorCode}`);
  } else {
    delete activeErrorCodes[fieldName];
    input.setAttribute('aria-invalid', 'false');
    errorEl.textContent = '';
  }
}

function validateField(fieldName) {
  const data = getFormSnapshot();
  let res = { ok: true, code: null };

  if (fieldName === 'fullName') res = validateFullName(data.fullName);
  else if (fieldName === 'email') res = validateEmail(data.email);
  else if (fieldName === 'phone') res = validatePalestinianMobile(data.phone);
  else if (fieldName === 'password') res = validatePassword(data.password);
  else if (fieldName === 'confirmPassword') res = validatePasswordConfirm(data.password, data.confirmPassword);
  else if (fieldName === 'dob') res = validateDateOfBirth(data.dob);
  else if (fieldName === 'city') res = validateCity(data.city, CITY_IDS);
  else if (fieldName === 'notes') res = validateNotes(data.notes);
  else if (fieldName === 'termsAccepted') res = validateTerms(data.termsAccepted);

  setFieldError(fieldName, res.ok ? null : res.code);
  return res.ok;
}

function validateCurrentStepFields(stepNum) {
  const stepFields =
    stepNum === 1
      ? ['fullName', 'email', 'phone', 'password', 'confirmPassword']
      : stepNum === 2
        ? ['dob', 'city', 'notes', 'termsAccepted']
        : [];

  let firstInvalidField = null;
  for (const name of stepFields) {
    const valid = validateField(name);
    if (!valid && !firstInvalidField) {
      firstInvalidField = inputs[name];
    }
  }

  if (firstInvalidField) {
    stepErrorBanner.textContent = t('errStepSummary');
    stepErrorBanner.hidden = false;
    firstInvalidField.focus();
    return false;
  }

  stepErrorBanner.hidden = true;
  return true;
}

function updatePasswordStrengthUI() {
  const { level } = evaluatePasswordStrength(inputs.password.value);
  strengthMeter.setAttribute('data-level', level);
  strengthLabel.setAttribute('data-i18n', `strength_${level}`);
  strengthLabel.textContent = t(`strength_${level}`);
}

function updateNotesCounterUI() {
  const len = inputs.notes.value.length;
  notesCounter.textContent = t('notesCount', { count: len });
}

function renderReviewSummary() {
  const data = getFormSnapshot();
  const rows = [
    { label: t('fullNameLabel'), value: data.fullName.trim(), editStep: 1 },
    { label: t('emailLabel'), value: data.email.trim(), editStep: 1 },
    { label: t('phoneLabel'), value: data.phone.trim(), editStep: 1 },
    { label: t('passwordLabel'), value: '••••••••', editStep: 1 },
    { label: t('dobLabel'), value: data.dob, editStep: 2 },
    { label: t('cityLabel'), value: data.city ? t(`city_${data.city}`) : '—', editStep: 2 },
    { label: t('notesLabel'), value: data.notes.trim() || '—', editStep: 2 },
  ];

  const nodes = rows.map((row) =>
    el(
      'div',
      { className: 'review-row' },
      el('dt', { textContent: row.label }),
      el('dd', { textContent: row.value }),
      el('button', {
        type: 'button',
        className: 'review-edit-btn',
        textContent: t('editBtn'),
        onClick: () => goToStep(row.editStep),
      })
    )
  );

  reviewSummaryEl.replaceChildren(...nodes);
}

function updateStepUI({ moveFocus = false } = {}) {
  for (const [stepStr, section] of Object.entries(stepSections)) {
    section.hidden = Number(stepStr) !== currentStep;
  }

  for (const item of stepIndicators) {
    const idx = Number(item.dataset.stepIndicator);
    item.classList.toggle('is-active', idx === currentStep);
    item.classList.toggle('is-completed', idx < currentStep);
    if (idx === currentStep) {
      item.setAttribute('aria-current', 'step');
    } else {
      item.removeAttribute('aria-current');
    }
  }

  const progressText = t('stepProgressLabel', { current: currentStep, total: TOTAL_STEPS });
  stepProgressText.textContent = progressText;

  prevBtn.hidden = currentStep === 1;
  nextBtn.hidden = currentStep === TOTAL_STEPS;
  submitBtn.hidden = currentStep !== TOTAL_STEPS;

  if (currentStep === 3) {
    renderReviewSummary();
  }

  const headingEl = stepHeadings[currentStep];
  if (moveFocus && headingEl) {
    stepLiveRegion.textContent = `${progressText} — ${headingEl.textContent}`;
    headingEl.focus();
  }
}

function goToStep(targetStep) {
  currentStep = Math.max(1, Math.min(TOTAL_STEPS, targetStep));
  stepErrorBanner.hidden = true;
  updateStepUI({ moveFocus: true });
}

function renderSubmissionsTable() {
  const submissions = listSubmissions();
  submissionsSection.hidden = submissions.length === 0;
  submissionsCountEl.textContent = t('submissionsCount', { count: submissions.length });

  if (submissions.length === 0) {
    submissionsTbody.replaceChildren();
    return;
  }

  const locale = getLang() === 'ar' ? 'ar-PS' : 'en-GB';
  const rows = submissions.map((sub) => {
    const cityLabel = CITY_IDS.includes(sub.city) ? t(`city_${sub.city}`) : sub.city;
    const formattedTime = new Date(sub.submittedAt).toLocaleString(locale, {
      dateStyle: 'short',
      timeStyle: 'short',
    });

    return el(
      'tr',
      {},
      el('td', { dataset: { label: t('colName') }, textContent: sub.fullName }),
      el('td', { dataset: { label: t('colEmail') }, textContent: sub.email }),
      el('td', { dataset: { label: t('colPhone') }, dir: 'ltr', textContent: sub.phone }),
      el('td', { dataset: { label: t('colCity') }, textContent: cityLabel }),
      el('td', { dataset: { label: t('colDob') }, dir: 'ltr', textContent: sub.dob }),
      el('td', { dataset: { label: t('colDate') }, textContent: formattedTime }),
      el(
        'td',
        { dataset: { label: t('colActions') } },
        el('button', {
          type: 'button',
          className: 'row-delete-btn',
          textContent: t('deleteRowBtn'),
          onClick: () => {
            const res = removeSubmission(sub.id);
            if (!res.ok) {
              showStatusBanner(t('errStorageGeneric'), true);
              return;
            }
            renderSubmissionsTable();
            showStatusBanner(t('toastDeleted'));
          },
        })
      )
    );
  });

  submissionsTbody.replaceChildren(...rows);
}

function syncLanguageUI(newLang) {
  setLang(newLang);
  langArBtn.setAttribute('aria-pressed', String(newLang === 'ar'));
  langEnBtn.setAttribute('aria-pressed', String(newLang === 'en'));
  applyI18n(document);

  // Re-translate dynamic elements not covered by static data-i18n
  updateStepUI({ moveFocus: false });
  updatePasswordStrengthUI();
  updateNotesCounterUI();
  togglePasswordBtn.textContent =
    inputs.password.type === 'text' ? t('hidePassword') : t('showPassword');
  toggleConfirmBtn.textContent =
    inputs.confirmPassword.type === 'text' ? t('hidePassword') : t('showPassword');

  if (!stepErrorBanner.hidden) {
    stepErrorBanner.textContent = t('errStepSummary');
  }
  for (const [field, code] of Object.entries(activeErrorCodes)) {
    if (errorEls[field]) {
      errorEls[field].textContent = t(`err_${code}`);
    }
  }

  renderSubmissionsTable();
}

function persistDraftSnapshot() {
  const data = getFormSnapshot();
  saveDraft({ step: Math.min(2, currentStep), ...data });
}

function restoreSavedDraft() {
  const draft = loadDraft();
  if (!draft) return;

  const hasContent = Boolean(
    draft.fullName || draft.email || draft.phone || draft.dob || draft.city || draft.notes
  );
  if (!hasContent) return;

  inputs.fullName.value = draft.fullName || '';
  inputs.email.value = draft.email || '';
  inputs.phone.value = draft.phone || '';
  inputs.dob.value = draft.dob || '';
  inputs.city.value = CITY_IDS.includes(draft.city) ? draft.city : '';
  inputs.notes.value = draft.notes || '';
  inputs.termsAccepted.checked = Boolean(draft.termsAccepted);

  updateNotesCounterUI();
  showStatusBanner(t('toastDraftRestored'));
}

function resetEntireForm() {
  form.reset();
  clearDraft();
  for (const field of Object.keys(inputs)) {
    setFieldError(field, null);
  }
  stepErrorBanner.hidden = true;
  updatePasswordStrengthUI();
  updateNotesCounterUI();
  goToStep(1);
}

function wirePasswordToggle(btn, input) {
  btn.addEventListener('click', () => {
    const reveal = input.type === 'password';
    input.type = reveal ? 'text' : 'password';
    btn.setAttribute('aria-pressed', String(reveal));
    btn.textContent = t(reveal ? 'hidePassword' : 'showPassword');
  });
}

function wireEvents() {
  langArBtn.addEventListener('click', () => syncLanguageUI('ar'));
  langEnBtn.addEventListener('click', () => syncLanguageUI('en'));

  wirePasswordToggle(togglePasswordBtn, inputs.password);
  wirePasswordToggle(toggleConfirmBtn, inputs.confirmPassword);

  for (const [name, inputEl] of Object.entries(inputs)) {
    const eventType = inputEl.tagName === 'SELECT' || inputEl.type === 'checkbox' || inputEl.type === 'date' ? 'change' : 'input';
    inputEl.addEventListener(eventType, () => {
      if (name === 'password') {
        updatePasswordStrengthUI();
        if (inputs.confirmPassword.value) {
          validateField('confirmPassword');
        }
      }
      if (name === 'notes') {
        updateNotesCounterUI();
      }
      if (activeErrorCodes[name]) {
        validateField(name);
      }
      persistDraftSnapshot();
    });
  }

  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      goToStep(currentStep - 1);
    }
  });

  nextBtn.addEventListener('click', () => {
    if (!validateCurrentStepFields(currentStep)) return;
    if (currentStep < TOTAL_STEPS) {
      goToStep(currentStep + 1);
    }
  });

  resetBtn.addEventListener('click', () => {
    statusBanner.hidden = true;
    resetEntireForm();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateCurrentStepFields(1)) {
      goToStep(1);
      validateCurrentStepFields(1);
      return;
    }
    if (!validateCurrentStepFields(2)) {
      goToStep(2);
      validateCurrentStepFields(2);
      return;
    }

    const res = addSubmission(getFormSnapshot());
    if (!res.ok) {
      const msg = res.code === 'QUOTA_EXCEEDED' ? t('errQuotaExceeded') : t('errStorageGeneric');
      showStatusBanner(msg, true);
      return;
    }

    resetEntireForm();
    renderSubmissionsTable();
    showStatusBanner(t('toastSubmitted'));
  });

  exportCsvBtn.addEventListener('click', () => {
    const list = listSubmissions();
    if (list.length === 0) return;
    exportCSV(list);
    showStatusBanner(t('toastExportedCsv'));
  });

  exportJsonBtn.addEventListener('click', () => {
    const list = listSubmissions();
    if (list.length === 0) return;
    exportJSON(list);
    showStatusBanner(t('toastExportedJson'));
  });

  clearSubmissionsBtn.addEventListener('click', () => {
    const res = clearSubmissions();
    if (!res.ok) {
      showStatusBanner(t('errStorageGeneric'), true);
      return;
    }
    renderSubmissionsTable();
    showStatusBanner(t('toastCleared'));
  });
}

function boot() {
  populateCityOptions();
  restoreSavedDraft();
  wireEvents();
  syncLanguageUI(getLang());
}

boot();
