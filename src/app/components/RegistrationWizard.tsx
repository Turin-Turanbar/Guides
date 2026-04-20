import { useState, useRef, useCallback } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Eye, EyeOff, Check, X, Upload, ChevronRight } from 'lucide-react';

/* ── i18n Labels ──────────────────────────────────── */
type Lang = 'ka' | 'en';

const labels: Record<string, Record<Lang, string>> = {
  // Modal
  close: { ka: 'დახურვა', en: 'Close' },
  back: { ka: 'უკან', en: 'Back' },
  next: { ka: 'შემდეგი', en: 'Next' },
  submit: { ka: 'გაგზავნა', en: 'Submit' },
  // Steps
  step1Title: { ka: 'სარეგისტრაციო ნაფილი', en: 'Registration File' },
  step2Title: { ka: 'განაცხადის ნაფილი', en: 'Declaration File' },
  step3Title: { ka: 'გიდის ტიპი', en: 'Guide Type' },
  // User type
  resident: { ka: 'საქართველოს მოქალაქეობის ან ბინადრობის მქონე პირი', en: 'Georgian citizen or resident' },
  nonResident: { ka: 'საქართველოს ბინადრობის არ მქონე უცხო ქვეყნის მოქალაქე', en: 'Foreign national without Georgian residency' },
  // Step 1 fields
  idNumber: { ka: 'პირადი ნომერი', en: 'Personal ID Number' },
  idNumberNr: { ka: 'პირადი ნომერი / პასპორტი', en: 'ID / Passport Number' },
  firstNameGeo: { ka: 'სახელი (ქართულად)', en: 'First Name (Georgian)' },
  lastNameGeo: { ka: 'გვარი (ქართულად)', en: 'Last Name (Georgian)' },
  firstNameLatin: { ka: 'სახელი (ინგლისურად)', en: 'First Name (Latin)' },
  lastNameLatin: { ka: 'გვარი (ინგლისურად)', en: 'Last Name (Latin)' },
  phone: { ka: 'ტელეფონის ნომერი', en: 'Phone Number' },
  email: { ka: 'ელ-ფოსტა', en: 'Email' },
  password: { ka: 'პაროლი', en: 'Password' },
  confirmPassword: { ka: 'გაიმეორე პაროლი', en: 'Confirm Password' },
  verify: { ka: 'ვერიფი', en: 'Verify' },
  // Step 2
  selfEmployed: { ka: 'თვითდასაქმებული', en: 'Self-employed' },
  employed: { ka: 'დასაქმებული', en: 'Employed' },
  photo: { ka: 'ფოტო (შესაბამისი სტანდარტებით)', en: 'Photo (per standards)' },
  idCopy: { ka: 'მოქმედი პირადობის მოწმობის ან პასპორტის ასლი', en: 'Copy of valid ID or Passport' },
  passportCopy: { ka: 'მოქმედი პასპორტის ასლი', en: 'Copy of valid Passport' },
  workPermit: { ka: 'შრომის უფლება (ჯანდაცვის სამინისტროს გაცემული)', en: 'Right to Work (issued by Ministry of Health)' },
  upload: { ka: 'ატვირთვა', en: 'Upload' },
  // Step 3
  ifmga: { ka: 'ვარ IFMGA მოქმედი წევრი', en: 'I am an active IFMGA member' },
  nonIfmga: { ka: 'არ ვარ IFMGA მოქმედი წევრი', en: 'I am not an active IFMGA member' },
  certDoc: { ka: 'დამადასტურებელი დოკუმენტი', en: 'Certification document' },
  cpdDoc: { ka: 'განგრძობითი პროფესიული განვითარების დამადასტურებელი დოკუმენტი (CPD)', en: 'Continuing Professional Development document (CPD)' },
  insuranceDoc: { ka: 'პროფესიული პასუხისმგებლობის დაზღვევა', en: 'Professional liability insurance' },
  firstAidDoc: { ka: 'პირველი სამედიცინო დახმარება', en: 'First aid certificate' },
  mountain: { ka: 'სამთო', en: 'Mountain' },
  ski: { ka: 'სათხილამურო', en: 'Ski' },
  alpine: { ka: 'ალპური', en: 'Alpine' },
  mountainHelper: { ka: 'სამთო გიდის სერტიფიკატი მოიცავს ალპურ და სათხილამურო სერტიფიკატებს', en: 'Mountain Guide certification includes Alpine and Ski' },
  specialization: { ka: 'სპეციალიზაცია', en: 'Specialization' },
  employmentType: { ka: 'დასაქმების ტიპი', en: 'Employment Type' },
  // Validation
  required: { ka: 'სავალდებულო ველი', en: 'Required field' },
  passwordMismatch: { ka: 'პაროლები არ ემთხვევა', en: 'Passwords do not match' },
  selectOne: { ka: 'აირჩიეთ მინიმუმ ერთი', en: 'Select at least one' },
  // Success
  success: { ka: 'რეგისტრაცია წარმატებით დასრულდა!', en: 'Registration completed successfully!' },
};

function t(key: string, lang: Lang) {
  return labels[key]?.[lang] ?? key;
}

/* ── Types ─────────────────────────────────────────── */
interface FormData {
  userType: 'resident' | 'non_resident' | '';
  idNumber: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstNameGeo: string;
  lastNameGeo: string;
  firstNameLatin: string;
  lastNameLatin: string;
  employmentType: 'self' | 'employed' | '';
  workPermit: File | null;
  photo: File | null;
  idCopy: File | null;
  guideType: 'ifmga' | 'non_ifmga' | '';
  certDoc: File | null;
  cpdDoc: File | null;
  insuranceDoc: File | null;
  firstAidDoc: File | null;
  specializations: ('mountain' | 'ski' | 'alpine')[];
}

const initialForm: FormData = {
  userType: '', idNumber: '', phone: '', email: '', password: '', confirmPassword: '',
  firstNameGeo: '', lastNameGeo: '', firstNameLatin: '', lastNameLatin: '',
  employmentType: '', workPermit: null, photo: null, idCopy: null,
  guideType: '', certDoc: null, cpdDoc: null, insuranceDoc: null, firstAidDoc: null,
  specializations: [],
};

/* ── File Upload ──────────────────────────────────── */
function FileUpload({ label, file, onFileChange, error, lang }: {
  label: string; file: File | null; onFileChange: (f: File | null) => void; error?: string; lang: Lang;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div>
      <div
        className={`border-2 border-dashed rounded-lg p-3 flex items-center justify-between transition-colors ${error ? 'border-red-400' : 'border-[#dfe2df] hover:border-[#6b7b6b]'}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Upload className="w-4 h-4 text-[#898e87] shrink-0" />
          {file ? (
            <span className="text-sm text-[#1a1a1a] truncate max-w-[180px]">{file.name}</span>
          ) : (
            <span className="text-sm text-[#898e87]">{label}</span>
          )}
          {file && (
            <button type="button" onClick={() => onFileChange(null)} className="text-[#898e87] hover:text-[#1a1a1a]">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => ref.current?.click()}
          className="h-8 px-3 text-xs rounded-md border border-[#dfe2df] bg-white text-[#1a1a1a] hover:bg-[#f4f4f0] transition-colors shrink-0"
          style={{ fontWeight: 500 }}
        >
          {t('upload', lang)} <ChevronRight className="inline w-3 h-3 ml-0.5" />
        </button>
        <input ref={ref} type="file" className="hidden" onChange={(e) => onFileChange(e.target.files?.[0] ?? null)} />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

/* ── Radio Card ───────────────────────────────────── */
function RadioCard({ selected, label, onClick }: { selected: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 flex items-center gap-3 p-4 rounded-lg border-2 text-left transition-colors ${selected ? 'border-[#6b7b6b] bg-[#f4f4f0]' : 'border-[#dfe2df] bg-white hover:bg-[#fafaf8]'}`}
    >
      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${selected ? 'border-[#6b7b6b]' : 'border-[#c5c8c4]'}`}>
        {selected && <div className="w-2 h-2 rounded-full bg-[#6b7b6b]" />}
      </div>
      <span className="text-sm text-[#1a1a1a]" style={{ fontWeight: 500 }}>{label}</span>
    </button>
  );
}

/* ── Checkbox Card ────────────────────────────────── */
function CheckboxCard({ selected, label, onClick }: { selected: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 flex items-center gap-3 p-4 rounded-lg border-2 text-left transition-colors ${selected ? 'border-[#6b7b6b] bg-[#f4f4f0]' : 'border-[#dfe2df] bg-white hover:bg-[#fafaf8]'}`}
    >
      <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${selected ? 'bg-[#6b7b6b]' : 'border-2 border-[#c5c8c4]'}`}>
        {selected && <Check className="w-3 h-3 text-white" />}
      </div>
      <span className="text-sm text-[#1a1a1a]" style={{ fontWeight: 500 }}>{label}</span>
    </button>
  );
}

/* ── Input Field ──────────────────────────────────── */
function Field({ label, value, onChange, type = 'text', error, badge, lang }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; error?: string; badge?: string; lang: Lang;
}) {
  const [showPw, setShowPw] = useState(false);
  const isPassword = type === 'password';
  return (
    <div>
      <label className="block text-sm text-[#1a1a1a] mb-1.5" style={{ fontWeight: 500 }}>
        {label}
        {badge && <span className="text-red-500 text-xs ml-2" style={{ fontWeight: 600 }}>{badge}</span>}
      </label>
      <div className="relative">
        <input
          type={isPassword ? (showPw ? 'text' : 'password') : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full h-10 px-3 rounded-md border bg-white text-sm shadow-sm outline-none transition-colors focus:ring-2 focus:ring-[#6b7b6b]/20 focus:border-[#6b7b6b] ${error ? 'border-red-400' : 'border-[#dfe2df] hover:border-[#a5a9a3]'}`}
        />
        {isPassword && (
          <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#898e87] hover:text-[#1a1a1a]">
            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

/* ── Step Indicator ───────────────────────────────── */
function StepIndicator({ current, lang }: { current: number; lang: Lang }) {
  const stepLabels = [t('step1Title', lang), t('step2Title', lang), t('step3Title', lang)];
  return (
    <div className="flex items-center justify-center gap-0 px-6 py-4">
      {[1, 2, 3].map((s, i) => (
        <div key={s} className="flex items-center">
          {i > 0 && <div className={`w-12 h-0.5 ${i < current ? 'bg-[#6b7b6b]' : 'bg-[#dfe2df]'}`} />}
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-colors ${
                s < current ? 'bg-[#6b7b6b] text-white' :
                s === current ? 'bg-[#6b7b6b] text-white ring-2 ring-[#6b7b6b]/30' :
                'bg-[#eff1ef] text-[#898e87]'
              }`}
              style={{ fontWeight: 600 }}
            >
              {s < current ? <Check className="w-4 h-4" /> : s}
            </div>
            <span className="text-xs text-[#898e87] whitespace-nowrap hidden md:block" style={{ fontWeight: 500 }}>{stepLabels[i]}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Main Wizard ──────────────────────────────────── */
export function RegistrationWizard() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>('ka');
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>({ ...initialForm });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const update = useCallback(<K extends keyof FormData>(key: K, val: FormData[K]) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => { const next = { ...e }; delete next[key]; return next; });
  }, []);

  const stepTitles = [t('step1Title', lang), t('step2Title', lang), t('step3Title', lang)];

  /* ── Validation ────────────────── */
  function validateStep(): boolean {
    const errs: Record<string, string> = {};
    const req = t('required', lang);
    if (step === 1) {
      if (!form.userType) { errs.userType = req; }
      if (!form.idNumber) errs.idNumber = req;
      if (!form.phone) errs.phone = req;
      if (!form.email) errs.email = req;
      if (!form.password) errs.password = req;
      if (!form.confirmPassword) errs.confirmPassword = req;
      else if (form.password !== form.confirmPassword) errs.confirmPassword = t('passwordMismatch', lang);
      if (form.userType === 'resident') {
        if (!form.firstNameGeo) errs.firstNameGeo = req;
        if (!form.lastNameGeo) errs.lastNameGeo = req;
      } else if (form.userType === 'non_resident') {
        if (!form.firstNameLatin) errs.firstNameLatin = req;
        if (!form.lastNameLatin) errs.lastNameLatin = req;
      }
    } else if (step === 2) {
      if (form.userType === 'resident' && !form.employmentType) errs.employmentType = req;
      if (form.userType === 'non_resident' && !form.workPermit) errs.workPermit = req;
      if (!form.photo) errs.photo = req;
      if (!form.idCopy) errs.idCopy = req;
    } else if (step === 3) {
      if (!form.guideType) errs.guideType = req;
      if (form.guideType === 'ifmga' && !form.certDoc) errs.certDoc = req;
      if (form.guideType === 'non_ifmga') {
        if (!form.cpdDoc) errs.cpdDoc = req;
        if (!form.insuranceDoc) errs.insuranceDoc = req;
        if (!form.firstAidDoc) errs.firstAidDoc = req;
      }
      if (form.specializations.length === 0) errs.specializations = t('selectOne', lang);
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleNext() {
    if (!validateStep()) return;
    if (step < 3) setStep(s => s + 1);
    else {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setStep(1);
        setForm({ ...initialForm });
        setOpen(false);
      }, 2000);
    }
  }

  function toggleSpec(val: 'mountain' | 'ski' | 'alpine') {
    setForm(f => {
      let specs = [...f.specializations];
      if (val === 'mountain') {
        specs = specs.includes('mountain') ? [] : ['mountain'];
      } else {
        specs = specs.filter(s => s !== 'mountain');
        specs = specs.includes(val) ? specs.filter(s => s !== val) : [...specs, val];
      }
      return { ...f, specializations: specs };
    });
    setErrors(e => { const next = { ...e }; delete next.specializations; return next; });
  }

  const isMountain = form.specializations.includes('mountain');

  return (
    <Dialog.Root open={open} onOpenChange={(v) => { if (!v) { setStep(1); setForm({ ...initialForm }); setErrors({}); setSuccess(false); } setOpen(v); }}>
      <Dialog.Trigger asChild>
        <button className="h-9 px-4 rounded-lg bg-[#f5f5f5] text-sm text-[#171717] shadow-sm hover:bg-white transition-colors" style={{ fontWeight: 500 }}>
          რეგისტრაცია
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 z-50" />
        <Dialog.Content className="fixed inset-[48px] z-50 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between px-8 py-5 border-b border-[#eff1ef] shrink-0">
            <Dialog.Title className="text-lg text-[#1a1a1a]" style={{ fontWeight: 600 }}>
              {stepTitles[step - 1]}
            </Dialog.Title>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setLang(l => l === 'ka' ? 'en' : 'ka')}
                className="h-8 px-2.5 rounded-md text-xs text-[#898e87] hover:bg-[#f4f4f0] transition-colors"
                style={{ fontWeight: 600 }}
              >
                {lang === 'ka' ? 'EN' : 'KA'}
              </button>
              <Dialog.Close asChild>
                <button type="button" className="h-8 w-8 flex items-center justify-center rounded-md text-[#898e87] hover:bg-[#f4f4f0] transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </Dialog.Close>
            </div>
          </div>

          {success ? (
            /* Success State */
            <div className="flex-1 flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#ecfdf3] flex items-center justify-center">
                <Check className="w-8 h-8 text-[#12b76a]" />
              </div>
              <p className="text-base text-[#1a1a1a]" style={{ fontWeight: 600 }}>{t('success', lang)}</p>
            </div>
          ) : (
            <>
              {/* Body */}
              <div className="flex-1 overflow-y-auto">
                <div className="max-w-[800px] mx-auto px-8 py-8">
                  {/* Step Indicator */}
                  <div className="mb-8">
                    <StepIndicator current={step} lang={lang} />
                  </div>

                  <div className="flex flex-col gap-5">

                    {/* ═══ STEP 1 ═══ */}
                    {step === 1 && (
                      <>
                        {/* User type */}
                        <div className="flex gap-3">
                          <RadioCard selected={form.userType === 'resident'} label={t('resident', lang)} onClick={() => update('userType', 'resident')} />
                          <RadioCard selected={form.userType === 'non_resident'} label={t('nonResident', lang)} onClick={() => update('userType', 'non_resident')} />
                        </div>
                        {errors.userType && <p className="text-red-500 text-sm -mt-3">{errors.userType}</p>}

                        {form.userType && (
                          <>
                            <Field label={form.userType === 'resident' ? t('idNumber', lang) : t('idNumberNr', lang)} value={form.idNumber} onChange={v => update('idNumber', v)} error={errors.idNumber} lang={lang} />
                            {form.userType === 'resident' ? (
                              <>
                                <Field label={t('firstNameGeo', lang)} value={form.firstNameGeo} onChange={v => update('firstNameGeo', v)} error={errors.firstNameGeo} lang={lang} />
                                <Field label={t('lastNameGeo', lang)} value={form.lastNameGeo} onChange={v => update('lastNameGeo', v)} error={errors.lastNameGeo} lang={lang} />
                              </>
                            ) : (
                              <>
                                <Field label={t('firstNameLatin', lang)} value={form.firstNameLatin} onChange={v => update('firstNameLatin', v)} error={errors.firstNameLatin} lang={lang} />
                                <Field label={t('lastNameLatin', lang)} value={form.lastNameLatin} onChange={v => update('lastNameLatin', v)} error={errors.lastNameLatin} lang={lang} />
                              </>
                            )}
                            <Field label={t('phone', lang)} value={form.phone} onChange={v => update('phone', v)} type="tel" error={errors.phone} badge={t('verify', lang)} lang={lang} />
                            <Field label={t('email', lang)} value={form.email} onChange={v => update('email', v)} type="email" error={errors.email} badge={t('verify', lang)} lang={lang} />
                            <Field label={t('password', lang)} value={form.password} onChange={v => update('password', v)} type="password" error={errors.password} lang={lang} />
                            <Field label={t('confirmPassword', lang)} value={form.confirmPassword} onChange={v => update('confirmPassword', v)} type="password" error={errors.confirmPassword} lang={lang} />
                          </>
                        )}
                      </>
                    )}

                    {/* ═══ STEP 2 ═══ */}
                    {step === 2 && (
                      <>
                        {form.userType === 'resident' && (
                          <>
                            <div>
                              <label className="block text-sm text-[#1a1a1a] mb-2" style={{ fontWeight: 500 }}>{t('employmentType', lang)}</label>
                              <div className="flex gap-3">
                                <CheckboxCard selected={form.employmentType === 'self'} label={t('selfEmployed', lang)} onClick={() => update('employmentType', 'self')} />
                                <CheckboxCard selected={form.employmentType === 'employed'} label={t('employed', lang)} onClick={() => update('employmentType', 'employed')} />
                              </div>
                              {errors.employmentType && <p className="text-red-500 text-sm mt-1">{errors.employmentType}</p>}
                            </div>
                          </>
                        )}
                        {form.userType === 'non_resident' && (
                          <FileUpload label={t('workPermit', lang)} file={form.workPermit} onFileChange={f => update('workPermit', f)} error={errors.workPermit} lang={lang} />
                        )}
                        <FileUpload label={t('photo', lang)} file={form.photo} onFileChange={f => update('photo', f)} error={errors.photo} lang={lang} />
                        <FileUpload label={form.userType === 'non_resident' ? t('passportCopy', lang) : t('idCopy', lang)} file={form.idCopy} onFileChange={f => update('idCopy', f)} error={errors.idCopy} lang={lang} />
                      </>
                    )}

                    {/* ═══ STEP 3 ═══ */}
                    {step === 3 && (
                      <>
                        {/* Guide type */}
                        <div className="flex gap-3">
                          <RadioCard selected={form.guideType === 'ifmga'} label={t('ifmga', lang)} onClick={() => update('guideType', 'ifmga')} />
                          <RadioCard selected={form.guideType === 'non_ifmga'} label={t('nonIfmga', lang)} onClick={() => update('guideType', 'non_ifmga')} />
                        </div>
                        {errors.guideType && <p className="text-red-500 text-sm -mt-3">{errors.guideType}</p>}

                        {/* IFMGA docs */}
                        {form.guideType === 'ifmga' && (
                          <div className="transition-opacity duration-200">
                            <FileUpload label={t('certDoc', lang)} file={form.certDoc} onFileChange={f => update('certDoc', f)} error={errors.certDoc} lang={lang} />
                          </div>
                        )}

                        {/* Non-IFMGA docs */}
                        {form.guideType === 'non_ifmga' && (
                          <div className="flex flex-col gap-4 transition-opacity duration-200">
                            <FileUpload label={t('cpdDoc', lang)} file={form.cpdDoc} onFileChange={f => update('cpdDoc', f)} error={errors.cpdDoc} lang={lang} />
                            <FileUpload label={t('insuranceDoc', lang)} file={form.insuranceDoc} onFileChange={f => update('insuranceDoc', f)} error={errors.insuranceDoc} lang={lang} />
                            <FileUpload label={t('firstAidDoc', lang)} file={form.firstAidDoc} onFileChange={f => update('firstAidDoc', f)} error={errors.firstAidDoc} lang={lang} />
                          </div>
                        )}

                        {/* Specializations */}
                        <div>
                          <label className="block text-sm text-[#1a1a1a] mb-2" style={{ fontWeight: 500 }}>{t('specialization', lang)}</label>
                          <div className="flex flex-col gap-2">
                            {(['mountain', 'ski', 'alpine'] as const).map(spec => (
                              <label
                                key={spec}
                                className={`flex items-center gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                                  form.specializations.includes(spec) ? 'border-[#6b7b6b] bg-[#f4f4f0]' : 'border-[#dfe2df] hover:bg-[#fafaf8]'
                                } ${spec !== 'mountain' && isMountain ? 'opacity-50 pointer-events-none' : ''}`}
                              >
                                <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                                  form.specializations.includes(spec) ? 'bg-[#6b7b6b]' : 'border-2 border-[#c5c8c4]'
                                }`}>
                                  {form.specializations.includes(spec) && <Check className="w-3 h-3 text-white" />}
                                </div>
                                <span className="text-sm text-[#1a1a1a]" style={{ fontWeight: 500 }}>{t(spec, lang)}</span>
                                <input type="checkbox" className="hidden" checked={form.specializations.includes(spec)} onChange={() => toggleSpec(spec)} />
                              </label>
                            ))}
                          </div>
                          {isMountain && (
                            <p className="text-sm text-[#898e87] mt-1.5">{t('mountainHelper', lang)}</p>
                          )}
                          {errors.specializations && <p className="text-red-500 text-sm mt-1">{errors.specializations}</p>}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-8 py-4 border-t border-[#eff1ef] shrink-0">
                <div className="max-w-[800px] mx-auto flex justify-between items-center">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep(s => s - 1)}
                      className="h-9 px-4 rounded-lg border border-[#dfe2df] text-sm text-[#1a1a1a] bg-white hover:bg-[#f4f4f0] transition-colors"
                      style={{ fontWeight: 500 }}
                    >
                      {t('back', lang)}
                    </button>
                  ) : <div />}
                  <button
                    type="button"
                    onClick={handleNext}
                    className="h-9 px-5 rounded-lg bg-[#171717] text-sm text-white hover:bg-[#2a2a2a] transition-colors"
                    style={{ fontWeight: 500 }}
                  >
                    {step < 3 ? t('next', lang) : t('submit', lang)}
                  </button>
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}