const LANG_STORAGE_KEY = 'form_lang_v1';

export const CITY_IDS = [
  'gaza',
  'khanyounis',
  'rafah',
  'jerusalem',
  'ramallah',
  'nablus',
  'hebron',
];

const STRINGS = {
  ar: {
    appTitle: 'بوابة التسجيل متعدد الخطوات',
    demoBadge: 'نموذج عرض تفاعلي',
    appSubtitle: 'تسجيل ثنائي اللغة مع تحقق فوري، حفظ محلي، وتصدير للمتقدمين.',
    langSwitchBtn: 'English',
    langSwitchAria: 'التبديل إلى اللغة الإنجليزية',

    step1Title: 'البيانات الشخصية',
    step2Title: 'التواصل وكلمة المرور',
    step3Title: 'ملاحظات والشروط',
    step4Title: 'المراجعة والإرسال',
    stepProgressLabel: 'الخطوة {current} من {total}',

    fullNameLabel: 'الاسم الكامل',
    fullNamePlaceholder: 'مثال: محمد عبد النبي',
    dobLabel: 'تاريخ الميلاد',
    dobHint: 'الحد الأدنى للعمر 13 عاماً.',
    cityLabel: 'المدينة',
    cityPlaceholder: 'اختر المدينة',

    city_gaza: 'غزة',
    city_khanyounis: 'خانيونس',
    city_rafah: 'رفح',
    city_jerusalem: 'القدس',
    city_ramallah: 'رام الله',
    city_nablus: 'نابلس',
    city_hebron: 'الخليل',

    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'name@example.com',
    phoneLabel: 'رقم الجوال الفلسطيني',
    phonePlaceholder: '059 123 4567 أو +970 59 123 4567',
    passwordLabel: 'كلمة المرور',
    passwordPlaceholder: '8 أحرف على الأقل تشمل حرفاً ورقماً',
    confirmPasswordLabel: 'تأكيد كلمة المرور',
    confirmPasswordPlaceholder: 'أعد كتابة كلمة المرور',
    showPassword: 'إظهار',
    hidePassword: 'إخفاء',
    passwordStrengthLabel: 'قوة كلمة المرور:',
    strength_empty: '—',
    strength_weak: 'ضعيفة',
    strength_fair: 'مقبولة',
    strength_good: 'جيدة',
    strength_strong: 'قوية',

    notesLabel: 'ملاحظات إضافية (اختياري)',
    notesPlaceholder: 'اكتب نبذة قصيرة أو الهدف من التسجيل (بحد أقصى 300 حرف)...',
    notesCount: '{count} / 300',
    termsLabel: 'أوافق على الشروط والأحكام (نموذج تجريبي: تُحفظ البيانات في المتصفح فقط ولا تُرسل لأي خادم).',

    reviewTitle: 'راجع بياناتك قبل الإرسال',
    reviewSecurityNote: 'تنبيه أمان: يتم التحقق من كلمة المرور محلياً فقط ولا تُخزن ولا تُصدّر نهائياً.',
    editBtn: 'تعديل',
    prevBtn: 'السابق',
    nextBtn: 'التالي',
    submitBtn: 'إرسال التسجيل',
    resetBtn: 'إفراغ النموذج',

    submissionsTitle: 'الطلبات المحفوظة محلياً',
    submissionsCount: 'إجمالي الطلبات: {count}',
    submissionsEmpty: 'لا توجد طلبات مسجلة بعد. أكمل الخطوات لإضافة أول طلب.',
    exportCsvBtn: 'تصدير CSV',
    exportJsonBtn: 'تصدير JSON',
    clearAllBtn: 'مسح السجل',

    colName: 'الاسم',
    colEmail: 'البريد',
    colPhone: 'الجوال',
    colCity: 'المدينة',
    colDob: 'الميلاد',
    colDate: 'وقت التسجيل',
    colActions: 'إجراء',
    deleteRowBtn: 'حذف',

    toastSubmitted: 'تم حفظ طلب التسجيل بنجاح في المتصفح.',
    toastDraftRestored: 'تم استرجاع المسودة المحفوظة تلقائياً.',
    toastCleared: 'تم مسح سجل الطلبات المحلية.',
    toastDeleted: 'تم حذف الطلب.',
    toastExportedCsv: 'تم تصدير ملف CSV بترميز UTF-8 BOM.',
    toastExportedJson: 'تم تصدير ملف JSON.',
    errQuotaExceeded: 'مساحة التخزين المحلية ممتلئة. احذف طلبات قديمة أو صدّر نسخة احتياطية.',
    errStorageGeneric: 'تعذر الوصول إلى التخزين المحلي في المتصفح.',
    errStepSummary: 'يرجى تصحيح الحقول المظللة قبل المتابعة.',

    err_REQUIRED: 'هذا الحقل مطلوب.',
    err_NAME_TOO_SHORT: 'الاسم يجب أن يحتوي على 3 أحرف على الأقل.',
    err_NAME_TOO_LONG: 'الاسم طويل جداً (الحد الأقصى 80 حرفاً).',
    err_NAME_INVALID_CHARS: 'يُسمح بالحروف العربية أو الإنجليزية والمسافات فقط.',
    err_EMAIL_INVALID: 'يرجى إدخال بريد إلكتروني صحيح.',
    err_PHONE_INVALID: 'أدخل رقم جوال فلسطيني صحيح (05X XXX XXXX أو +970 5X XXX XXXX).',
    err_PASSWORD_TOO_SHORT: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل.',
    err_PASSWORD_NEEDS_LETTER: 'كلمة المرور يجب أن تحتوي على حرف واحد على الأقل.',
    err_PASSWORD_NEEDS_NUMBER: 'كلمة المرور يجب أن تحتوي على رقم واحد على الأقل.',
    err_PASSWORD_MISMATCH: 'تأكيد كلمة المرور غير مطابق.',
    err_DOB_INVALID: 'تاريخ الميلاد غير صالح.',
    err_DOB_FUTURE: 'تاريخ الميلاد لا يمكن أن يكون في المستقبل.',
    err_DOB_UNDERAGE: 'يجب أن يكون العمر 13 عاماً على الأقل.',
    err_CITY_INVALID: 'يرجى اختيار مدينة صحيحة من القائمة.',
    err_NOTES_TOO_LONG: 'الملاحظات تتجاوز الحد الأقصى (300 حرف).',
    err_TERMS_REQUIRED: 'يجب الموافقة على الشروط للمتابعة.',
  },

  en: {
    appTitle: 'Multi-Step Registration Portal',
    demoBadge: 'Interactive Demo',
    appSubtitle: 'Bilingual client-side registration with live validation, local persistence, and export.',
    langSwitchBtn: 'العربية',
    langSwitchAria: 'Switch language to Arabic',

    step1Title: 'Personal Details',
    step2Title: 'Contact & Password',
    step3Title: 'Notes & Terms',
    step4Title: 'Review & Submit',
    stepProgressLabel: 'Step {current} of {total}',

    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'e.g. Mohamed Abdalnabi',
    dobLabel: 'Date of Birth',
    dobHint: 'Minimum age is 13 years.',
    cityLabel: 'City',
    cityPlaceholder: 'Select a city',

    city_gaza: 'Gaza',
    city_khanyounis: 'Khan Younis',
    city_rafah: 'Rafah',
    city_jerusalem: 'Jerusalem',
    city_ramallah: 'Ramallah',
    city_nablus: 'Nablus',
    city_hebron: 'Hebron',

    emailLabel: 'Email Address',
    emailPlaceholder: 'name@example.com',
    phoneLabel: 'Palestinian Mobile Number',
    phonePlaceholder: '059 123 4567 or +970 59 123 4567',
    passwordLabel: 'Password',
    passwordPlaceholder: 'At least 8 characters with a letter and number',
    confirmPasswordLabel: 'Confirm Password',
    confirmPasswordPlaceholder: 'Re-enter your password',
    showPassword: 'Show',
    hidePassword: 'Hide',
    passwordStrengthLabel: 'Password strength:',
    strength_empty: '—',
    strength_weak: 'Weak',
    strength_fair: 'Fair',
    strength_good: 'Good',
    strength_strong: 'Strong',

    notesLabel: 'Additional Notes (Optional)',
    notesPlaceholder: 'Short note or registration goal (max 300 characters)...',
    notesCount: '{count} / 300',
    termsLabel: 'I accept the terms (demo only: submissions stay in your browser and are never sent to a server).',

    reviewTitle: 'Review Your Information',
    reviewSecurityNote: 'Security note: Passwords are validated locally only and are never saved or exported.',
    editBtn: 'Edit',
    prevBtn: 'Previous',
    nextBtn: 'Next',
    submitBtn: 'Submit Registration',
    resetBtn: 'Reset Form',

    submissionsTitle: 'Saved Submissions (Local)',
    submissionsCount: 'Total submissions: {count}',
    submissionsEmpty: 'No submissions yet. Complete the steps above to add your first entry.',
    exportCsvBtn: 'Export CSV',
    exportJsonBtn: 'Export JSON',
    clearAllBtn: 'Clear History',

    colName: 'Name',
    colEmail: 'Email',
    colPhone: 'Mobile',
    colCity: 'City',
    colDob: 'Birth Date',
    colDate: 'Submitted At',
    colActions: 'Action',
    deleteRowBtn: 'Delete',

    toastSubmitted: 'Registration saved locally in browser storage.',
    toastDraftRestored: 'Saved draft restored automatically.',
    toastCleared: 'Local submissions history cleared.',
    toastDeleted: 'Submission removed.',
    toastExportedCsv: 'Exported CSV with UTF-8 BOM.',
    toastExportedJson: 'Exported JSON file.',
    errQuotaExceeded: 'Local browser storage is full. Export a backup and clear old entries.',
    errStorageGeneric: 'Unable to access browser local storage.',
    errStepSummary: 'Please fix the highlighted fields before continuing.',

    err_REQUIRED: 'This field is required.',
    err_NAME_TOO_SHORT: 'Full name must contain at least 3 letters.',
    err_NAME_TOO_LONG: 'Full name is too long (maximum 80 characters).',
    err_NAME_INVALID_CHARS: 'Use Arabic or Latin letters and spaces only.',
    err_EMAIL_INVALID: 'Please enter a valid email address.',
    err_PHONE_INVALID: 'Enter a valid Palestinian mobile (05X XXX XXXX or +970 5X XXX XXXX).',
    err_PASSWORD_TOO_SHORT: 'Password must be at least 8 characters long.',
    err_PASSWORD_NEEDS_LETTER: 'Password must include at least one letter.',
    err_PASSWORD_NEEDS_NUMBER: 'Password must include at least one number.',
    err_PASSWORD_MISMATCH: 'Passwords do not match.',
    err_DOB_INVALID: 'Please enter a valid birth date.',
    err_DOB_FUTURE: 'Birth date cannot be in the future.',
    err_DOB_UNDERAGE: 'You must be at least 13 years old.',
    err_CITY_INVALID: 'Please choose a valid city from the list.',
    err_NOTES_TOO_LONG: 'Notes cannot exceed 300 characters.',
    err_TERMS_REQUIRED: 'You must accept the terms to continue.',
  },
};

let activeLang = loadInitialLang();

function loadInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'ar';
}

export function getLang() {
  return activeLang;
}

export function setLang(lang) {
  activeLang = lang === 'en' ? 'en' : 'ar';
  try {
    localStorage.setItem(LANG_STORAGE_KEY, activeLang);
  } catch {
    // Ignore storage access errors
  }
  return activeLang;
}

export function t(key, vars = {}) {
  const table = STRINGS[activeLang] || STRINGS.ar;
  let template = table[key] ?? STRINGS.en[key] ?? key;

  for (const [varName, value] of Object.entries(vars)) {
    template = template.replaceAll(`{${varName}}`, String(value));
  }
  return template;
}

export function applyI18n(root = document) {
  const lang = getLang();
  const htmlEl = document.documentElement;
  htmlEl.lang = lang;
  htmlEl.dir = lang === 'ar' ? 'rtl' : 'ltr';

  for (const node of root.querySelectorAll('[data-i18n]')) {
    const key = node.getAttribute('data-i18n');
    if (key) {
      node.textContent = t(key);
    }
  }

  for (const node of root.querySelectorAll('[data-i18n-placeholder]')) {
    const key = node.getAttribute('data-i18n-placeholder');
    if (key) {
      node.setAttribute('placeholder', t(key));
    }
  }

  for (const node of root.querySelectorAll('[data-i18n-aria-label]')) {
    const key = node.getAttribute('data-i18n-aria-label');
    if (key) {
      node.setAttribute('aria-label', t(key));
    }
  }
}
