const NAME_ALLOWED_RE = /^[\p{Script=Arabic}A-Za-z\s'-]+$/u;
const LETTER_COUNT_RE = /[\p{Script=Arabic}A-Za-z]/gu;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PALESTINIAN_MOBILE_RE = /^(?:05\d{8}|(?:\+970|00970)5\d{8})$/;
const ANY_LETTER_RE = /\p{L}/u;
const ANY_DIGIT_RE = /\d/;
const SYMBOL_OR_CASE_RE = /[^A-Za-z0-9\s]/;

export function normalizeMobileInput(raw) {
  return String(raw || '').replace(/[\s\-().]/g, '').trim();
}

export function validateFullName(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) {
    return { ok: false, code: 'REQUIRED' };
  }
  if (trimmed.length > 80) {
    return { ok: false, code: 'NAME_TOO_LONG' };
  }
  if (!NAME_ALLOWED_RE.test(trimmed)) {
    return { ok: false, code: 'NAME_INVALID_CHARS' };
  }
  const letters = trimmed.match(LETTER_COUNT_RE) || [];
  if (letters.length < 3) {
    return { ok: false, code: 'NAME_TOO_SHORT' };
  }
  return { ok: true, code: null };
}

export function validateEmail(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) {
    return { ok: false, code: 'REQUIRED' };
  }
  if (trimmed.length > 120 || !EMAIL_RE.test(trimmed)) {
    return { ok: false, code: 'EMAIL_INVALID' };
  }
  return { ok: true, code: null };
}

export function validatePalestinianMobile(value) {
  const normalized = normalizeMobileInput(value);
  if (!normalized) {
    return { ok: false, code: 'REQUIRED' };
  }
  if (!PALESTINIAN_MOBILE_RE.test(normalized)) {
    return { ok: false, code: 'PHONE_INVALID' };
  }
  return { ok: true, code: null };
}

export function evaluatePasswordStrength(value) {
  const str = String(value || '');
  if (!str) {
    return { score: 0, level: 'empty' };
  }

  let score = 0;
  if (str.length >= 8) score += 1;
  if (ANY_LETTER_RE.test(str)) score += 1;
  if (ANY_DIGIT_RE.test(str)) score += 1;
  if (str.length >= 12 || (/[a-z]/.test(str) && /[A-Z]/.test(str)) || SYMBOL_OR_CASE_RE.test(str)) {
    score += 1;
  }

  let level = 'weak';
  if (score === 2) level = 'fair';
  else if (score === 3) level = 'good';
  else if (score >= 4) level = 'strong';

  return { score, level };
}

export function validatePassword(value) {
  const str = String(value || '');
  const strength = evaluatePasswordStrength(str);

  if (!str) {
    return { ok: false, code: 'REQUIRED', ...strength };
  }
  if (str.length < 8) {
    return { ok: false, code: 'PASSWORD_TOO_SHORT', ...strength };
  }
  if (!ANY_LETTER_RE.test(str)) {
    return { ok: false, code: 'PASSWORD_NEEDS_LETTER', ...strength };
  }
  if (!ANY_DIGIT_RE.test(str)) {
    return { ok: false, code: 'PASSWORD_NEEDS_NUMBER', ...strength };
  }

  return { ok: true, code: null, ...strength };
}

export function validatePasswordConfirm(password, confirm) {
  const conf = String(confirm || '');
  if (!conf) {
    return { ok: false, code: 'REQUIRED' };
  }
  if (conf !== String(password || '')) {
    return { ok: false, code: 'PASSWORD_MISMATCH' };
  }
  return { ok: true, code: null };
}

export function validateDateOfBirth(value, today = new Date()) {
  const str = String(value || '').trim();
  if (!str) {
    return { ok: false, code: 'REQUIRED' };
  }

  const match = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    return { ok: false, code: 'DOB_INVALID' };
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const birthDate = new Date(year, month - 1, day);
  if (
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    return { ok: false, code: 'DOB_INVALID' };
  }

  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (birthDate.getTime() > todayMidnight.getTime()) {
    return { ok: false, code: 'DOB_FUTURE' };
  }

  let age = today.getFullYear() - year;
  const monthDiff = today.getMonth() - (month - 1);
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
    age -= 1;
  }

  if (age > 120) {
    return { ok: false, code: 'DOB_INVALID' };
  }
  if (age < 13) {
    return { ok: false, code: 'DOB_UNDERAGE' };
  }

  return { ok: true, code: null };
}

export function validateCity(value, allowedCities = null) {
  const trimmed = String(value || '').trim();
  if (!trimmed) {
    return { ok: false, code: 'REQUIRED' };
  }
  if (Array.isArray(allowedCities) && !allowedCities.includes(trimmed)) {
    return { ok: false, code: 'CITY_INVALID' };
  }
  return { ok: true, code: null };
}

export function validateNotes(value) {
  const str = String(value || '');
  if (str.trim().length > 300) {
    return { ok: false, code: 'NOTES_TOO_LONG' };
  }
  return { ok: true, code: null };
}

export function validateTerms(checked) {
  if (checked !== true) {
    return { ok: false, code: 'TERMS_REQUIRED' };
  }
  return { ok: true, code: null };
}

export function validateStep(stepNumber, data, allowedCities = null) {
  const errors = {};

  if (stepNumber === 1) {
    const nameRes = validateFullName(data.fullName);
    if (!nameRes.ok) errors.fullName = nameRes.code;

    const dobRes = validateDateOfBirth(data.dob);
    if (!dobRes.ok) errors.dob = dobRes.code;

    const cityRes = validateCity(data.city, allowedCities);
    if (!cityRes.ok) errors.city = cityRes.code;
  } else if (stepNumber === 2) {
    const emailRes = validateEmail(data.email);
    if (!emailRes.ok) errors.email = emailRes.code;

    const phoneRes = validatePalestinianMobile(data.phone);
    if (!phoneRes.ok) errors.phone = phoneRes.code;

    const passRes = validatePassword(data.password);
    if (!passRes.ok) errors.password = passRes.code;

    const confRes = validatePasswordConfirm(data.password, data.confirmPassword);
    if (!confRes.ok) errors.confirmPassword = confRes.code;
  } else if (stepNumber === 3) {
    const notesRes = validateNotes(data.notes);
    if (!notesRes.ok) errors.notes = notesRes.code;

    const termsRes = validateTerms(data.termsAccepted);
    if (!termsRes.ok) errors.termsAccepted = termsRes.code;
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
  };
}
