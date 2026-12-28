import { useEffect, useState, type FormEvent } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  INQUIRY_TYPES,
  PROGRAM_OPTIONS,
  SITE_CONFIG,
  STUDENT_LEVELS,
  type InquiryType,
  type ProgramOption,
  type StudentLevel,
} from '../config/site';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  FIELD_LIMITS,
  generateReferenceCode,
  generateSafeDocId,
  validateRegistrationInput,
  type RegistrationFieldErrors,
  type RegistrationFormValues,
} from '../lib/validation';

interface RegistrationSectionProps {
  presetProgram?: ProgramOption | null;
  presetInquiryType?: InquiryType | null;
  presetLevel?: StudentLevel | null;
  presetCounter: number;
}

const INITIAL_VALUES: RegistrationFormValues = {
  fullName: '',
  email: '',
  phone: '',
  school: '',
  studentLevel: 'Senior Secondary (SSS 1–3)',
  preferredProgram: 'Artificial Intelligence and Machine Learning',
  inquiryType: 'Student Registration',
  message: '',
};

export function RegistrationSection({
  presetProgram,
  presetInquiryType,
  presetLevel,
  presetCounter,
}: RegistrationSectionProps) {
  const [values, setValues] = useState<RegistrationFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<RegistrationFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{
    referenceCode: string;
    fullName: string;
    program: ProgramOption;
  } | null>(null);

  useEffect(() => {
    if (presetCounter === 0) return;
    setSubmittedRef(null);
    setSubmitError(null);
    setValues((prev) => ({
      ...prev,
      ...(presetProgram ? { preferredProgram: presetProgram } : {}),
      ...(presetInquiryType ? { inquiryType: presetInquiryType } : {}),
      ...(presetLevel ? { studentLevel: presetLevel } : {}),
    }));
  }, [presetProgram, presetInquiryType, presetLevel, presetCounter]);

  const updateField = <K extends keyof RegistrationFormValues>(
    field: K,
    value: RegistrationFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateRegistrationInput(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const referenceCode = generateReferenceCode();
    const docId = generateSafeDocId();
    const path = `registrations/${docId}`;

    try {
      const payload = {
        fullName: validation.sanitized.fullName,
        email: validation.sanitized.email,
        phone: validation.sanitized.phone,
        school: validation.sanitized.school,
        studentLevel: validation.sanitized.studentLevel,
        preferredProgram: validation.sanitized.preferredProgram,
        inquiryType: validation.sanitized.inquiryType,
        message: validation.sanitized.message,
        status: 'new',
        adminNotes: '',
        referenceCode,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await setDoc(doc(db, 'registrations', docId), payload);

      setSubmittedRef({
        referenceCode,
        fullName: validation.sanitized.fullName,
        program: validation.sanitized.preferredProgram,
      });
      setValues(INITIAL_VALUES);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch {
        setSubmitError(
          'We could not save your registration right now. Please check your connection and try again, or contact us directly via WhatsApp or email.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full rounded-lg bg-[#050A14] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#65E828] focus:ring-1 focus:ring-[#65E828] transition-colors min-h-[46px]';

  return (
    <section
      id="register"
      className="bg-[#03060C] py-20 md:py-28 border-b border-white/[0.08] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Context & Direct Contact Details */}
          <div className="lg:col-span-5" id="contact">
            <p className="text-sm font-medium text-[#65E828] mb-3">
              Registration &amp; Contact
            </p>
            <h2 className="font-display font-bold text-white text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-tight mb-5">
              Start your journey with MTech Club Lagos.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed mb-10">
              Complete the form to register a student, request program information for your child, or initiate a school or institutional partnership.
            </p>

            <div className="space-y-6 border-t border-white/10 pt-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#65E828] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-400 mb-0.5">Office Address</div>
                  <p className="text-sm text-white leading-relaxed">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#65E828] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-400 mb-0.5">Phone</div>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="text-sm text-white hover:text-[#65E828] transition-colors font-mono tabular-nums focus-ring rounded"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#65E828] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-400 mb-0.5">Email</div>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="text-sm text-white hover:text-[#65E828] transition-colors focus-ring rounded"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-8 border-t border-white/10">
              <p className="text-xs text-slate-400 mb-3">
                Prefer a quick conversation?
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg border border-[#65E828]/50 text-[#65E828] hover:bg-[#65E828] hover:text-[#040B06] font-semibold text-sm transition-colors min-h-[46px] focus-ring"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Interactive Registration Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0A1224] border border-white/10 rounded-2xl p-6 sm:p-8 md:p-10">
              {submittedRef ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    className="w-12 h-12 text-[#65E828] mx-auto mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="font-display font-bold text-white text-2xl mb-3">
                    Registration Received
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto leading-relaxed mb-6">
                    Thank you, <span className="text-white font-semibold">{submittedRef.fullName}</span>. Your interest in{' '}
                    <span className="text-white font-semibold">{submittedRef.program}</span> has been recorded securely.
                  </p>

                  <div className="inline-block bg-[#050A14] border border-white/15 rounded-xl px-6 py-4 mb-8">
                    <div className="text-xs text-slate-400 mb-1">Reference Code</div>
                    <div className="font-mono text-lg font-semibold text-[#65E828] tracking-wider tabular-nums">
                      {submittedRef.referenceCode}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="px-6 py-3 rounded-lg bg-[#65E828] text-[#040B06] font-semibold text-sm hover:bg-[#7BF244] transition-colors cursor-pointer min-h-[46px] focus-ring"
                    >
                      Submit Another Enquiry
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello MTech Club Lagos, I just submitted a registration (Ref: ${submittedRef.referenceCode}) for ${submittedRef.program}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/15 text-white text-sm font-medium hover:bg-white/[0.06] transition-colors min-h-[46px] focus-ring"
                    >
                      <MessageCircle className="w-4 h-4 text-[#65E828]" aria-hidden="true" />
                      <span>Follow Up on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-7">
                    <h3 className="font-display font-bold text-white text-2xl mb-1.5">
                      Registration &amp; Enquiry Form
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400">
                      All required fields are marked with an asterisk (*). Submissions are stored securely for our admissions team.
                    </p>
                  </div>

                  {/* Inquiry Category Selector */}
                  <div className="mb-6">
                    <span className="block text-xs font-medium text-slate-300 mb-2.5">
                      Enquiry Type *
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {INQUIRY_TYPES.map((kind) => {
                        const active = values.inquiryType === kind;
                        return (
                          <button
                            key={kind}
                            type="button"
                            onClick={() => updateField('inquiryType', kind)}
                            className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer min-h-[42px] focus-ring ${
                              active
                                ? 'bg-[#65E828] border-[#65E828] text-[#040B06] font-semibold'
                                : 'bg-[#050A14] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {kind}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="reg-fullName" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="reg-fullName"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.fullName.max}
                        value={values.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="e.g. Chidera Okafor"
                        className={inputBaseClass}
                        aria-invalid={Boolean(errors.fullName)}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-rose-400 mt-1.5">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="reg-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email.max}
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@example.com"
                        className={inputBaseClass}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p className="text-xs text-rose-400 mt-1.5">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="reg-phone" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        required
                        maxLength={FIELD_LIMITS.phone.max}
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="0803 000 0000"
                        className={inputBaseClass}
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <p className="text-xs text-rose-400 mt-1.5">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="reg-school" className="block text-xs font-medium text-slate-300 mb-1.5">
                        School / Organisation *
                      </label>
                      <input
                        id="reg-school"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.school.max}
                        value={values.school}
                        onChange={(e) => updateField('school', e.target.value)}
                        placeholder="School or organisation name"
                        className={inputBaseClass}
                        aria-invalid={Boolean(errors.school)}
                      />
                      {errors.school && (
                        <p className="text-xs text-rose-400 mt-1.5">{errors.school}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="reg-level" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Student Class or Level *
                      </label>
                      <select
                        id="reg-level"
                        value={values.studentLevel}
                        onChange={(e) =>
                          updateField('studentLevel', e.target.value as StudentLevel)
                        }
                        className={inputBaseClass}
                      >
                        {STUDENT_LEVELS.map((level) => (
                          <option key={level} value={level} className="bg-[#050A14]">
                            {level}
                          </option>
                        ))}
                      </select>
                      {errors.studentLevel && (
                        <p className="text-xs text-rose-400 mt-1.5">{errors.studentLevel}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="reg-program" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Preferred Technology Program *
                      </label>
                      <select
                        id="reg-program"
                        value={values.preferredProgram}
                        onChange={(e) =>
                          updateField('preferredProgram', e.target.value as ProgramOption)
                        }
                        className={inputBaseClass}
                      >
                        {PROGRAM_OPTIONS.map((program) => (
                          <option key={program} value={program} className="bg-[#050A14]">
                            {program}
                          </option>
                        ))}
                      </select>
                      {errors.preferredProgram && (
                        <p className="text-xs text-rose-400 mt-1.5">{errors.preferredProgram}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="reg-message" className="text-xs font-medium text-slate-300">
                        Message or Questions
                      </label>
                      <span className="text-xs text-slate-500 font-mono tabular-nums">
                        {values.message.length}/{FIELD_LIMITS.message.max}
                      </span>
                    </div>
                    <textarea
                      id="reg-message"
                      rows={4}
                      maxLength={FIELD_LIMITS.message.max}
                      value={values.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Tell us about your learning goals, preferred schedule, or partnership enquiry..."
                      className={`${inputBaseClass} resize-y min-h-[112px]`}
                    />
                    {errors.message && (
                      <p className="text-xs text-rose-400 mt-1.5">{errors.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="mt-5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#65E828] text-[#040B06] font-semibold text-sm sm:text-base hover:bg-[#7BF244] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer min-h-[48px] focus-ring"
                    >
                      {submitting && (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      )}
                      <span>{submitting ? 'Submitting...' : 'Submit Registration'}</span>
                    </button>

                    <span className="text-xs text-slate-400">
                      Protected in our cloud database · Admin access only
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
