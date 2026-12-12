import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, getWhatsAppUrl } from '../data/siteContent';
import {
  BOARD_OPTIONS,
  SERVICE_INTEREST_OPTIONS,
  STANDARD_OPTIONS,
  inquirySchema,
  type InquiryFormValues,
} from '../lib/validation';

export interface InquiryPreset {
  standard?: (typeof STANDARD_OPTIONS)[number];
  serviceInterest?: (typeof SERVICE_INTEREST_OPTIONS)[number];
  nonce: number;
}

interface InquirySectionProps {
  preset: InquiryPreset | null;
}

export const InquirySection: React.FC<InquirySectionProps> = ({ preset }) => {
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecordId, setSubmittedRecordId] = useState<number | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const formStartedAtRef = useRef<number>(Date.now());

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError,
    reset,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      studentName: '',
      schoolName: '',
      board: undefined,
      standard: undefined,
      contactNumber: '',
      serviceInterest: 'Regular Tuition Classes',
      message: '',
      website: '',
    },
  });

  const selectedService = watch('serviceInterest');

  useEffect(() => {
    if (!preset) return;
    setSubmittedRecordId(null);
    setServerError(null);
    if (preset.standard) {
      setValue('standard', preset.standard, { shouldValidate: false });
    }
    if (preset.serviceInterest) {
      setValue('serviceInterest', preset.serviceInterest, { shouldValidate: false });
    }
  }, [preset, setValue]);

  const onSubmit = async (values: InquiryFormValues) => {
    setSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        id?: number;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || typeof data.id !== 'number') {
        if (data.fieldErrors) {
          for (const [field, msg] of Object.entries(data.fieldErrors)) {
            if (field in values) {
              setError(field as keyof InquiryFormValues, {
                type: 'server',
                message: msg,
              });
            }
          }
        }
        setServerError(
          data.error ??
            'We could not confirm your submission right now. Please try again or call +91 79903 30033.',
        );
        return;
      }

      setSubmittedRecordId(data.id);
      reset({
        studentName: '',
        schoolName: '',
        board: undefined,
        standard: undefined,
        contactNumber: '',
        serviceInterest: 'Regular Tuition Classes',
        message: '',
        website: '',
      });
      formStartedAtRef.current = Date.now();
    } catch {
      setServerError(
        'Network error while submitting your inquiry. Please check your connection and try again, or contact us directly at +91 79903 30033.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="inquiry" className="bg-[#F5F3ED] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Editorial Guidance Column */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#2A8C82]">
              Student Inquiry &amp; Free Demo Registration
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.3vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#183153]">
              Your Child&rsquo;s Next Chapter Starts Here.
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#25313D]/85">
              Take the first step towards a more confident learning journey. Share
              your details and our team will help you explore the right learning
              program.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#183153]/12 pt-7">
              <div>
                <p className="font-display text-sm font-bold text-[#183153]">
                  What Happens Next
                </p>
                <ol className="mt-3 space-y-2.5 text-sm text-[#25313D]/85">
                  <li className="flex gap-3">
                    <span className="font-display font-bold text-[#2A8C82] tabular-nums">
                      01
                    </span>
                    <span>
                      Our academic team reviews your child’s standard, board, and
                      preferred learning format.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-display font-bold text-[#2A8C82] tabular-nums">
                      02
                    </span>
                    <span>
                      We call or message you to schedule a convenient free demo
                      lecture or home tutoring consultation.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-display font-bold text-[#2A8C82] tabular-nums">
                      03
                    </span>
                    <span>
                      Meet our educators, experience our teaching style, and choose
                      the right plan with complete clarity.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="rounded-lg border border-[#183153]/10 bg-white p-5">
                <p className="text-xs font-semibold text-[#526171]">
                  Prefer speaking directly with {BRAND.founder}?
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2 rounded-md bg-[#183153] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#10233D]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#E5B94F]" aria-hidden="true" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-[#2A8C82] px-4 py-2 text-xs font-semibold text-[#2A8C82] transition-colors hover:bg-[#2A8C82] hover:text-white"
                  >
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-[#526171]">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8C82]"
                  aria-hidden="true"
                />
                <span>
                  Your family’s details are stored privately and used strictly to
                  coordinate your Mentor+ inquiry and demo lecture.
                </span>
              </div>
            </div>
          </div>

          {/* Right Pure White Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#183153]/12 bg-white p-6 sm:p-9 lg:p-10 shadow-[0_18px_45px_rgba(24,49,83,0.06)]">
              <AnimatePresence mode="wait">
                {submittedRecordId !== null ? (
                  <motion.div
                    key="inquiry-success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="py-8 text-center sm:py-12"
                    role="status"
                    aria-live="polite"
                  >
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 20,
                        delay: 0.08,
                      }}
                      className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#2A8C82]/12 text-[#2A8C82]"
                    >
                      <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                    </motion.div>

                    <h3 className="mt-6 font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#183153]">
                      Thank You For Choosing Mentor+!
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-relaxed text-[#25313D]/85">
                      Your inquiry has been received successfully. Our team will
                      contact you shortly.
                    </p>
                    <p className="mt-4 text-xs font-medium text-[#526171] tabular-nums">
                      Reference ID: MP-{String(submittedRecordId).padStart(4, '0')}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSubmittedRecordId(null)}
                        className="rounded-md border border-[#183153]/20 bg-[#F5F3ED] px-5 py-2.5 text-sm font-semibold text-[#183153] transition-colors hover:bg-[#E6EDF5] cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md bg-[#2A8C82] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#217169]"
                      >
                        Connect on WhatsApp
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="inquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Honeypot field — hidden from humans */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        {...register('website')}
                      />
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-900"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4.5 w-4.5 shrink-0 text-red-700"
                          aria-hidden="true"
                        />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Student Name */}
                      <div>
                        <label
                          htmlFor="studentName"
                          className="block text-sm font-semibold text-[#183153]"
                        >
                          Student Name <span className="text-[#2A8C82]">*</span>
                        </label>
                        <input
                          id="studentName"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Aarav Patel"
                          aria-invalid={Boolean(errors.studentName)}
                          {...register('studentName')}
                          className="mt-1.5 w-full rounded-md border border-[#183153]/20 bg-[#F5F3ED]/40 px-3.5 py-2.5 text-sm text-[#25313D] placeholder:text-[#526171]/60 transition-colors focus:border-[#2A8C82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2A8C82]/20"
                        />
                        {errors.studentName && (
                          <p className="mt-1.5 text-xs font-medium text-red-700">
                            {errors.studentName.message}
                          </p>
                        )}
                      </div>

                      {/* School Name */}
                      <div>
                        <label
                          htmlFor="schoolName"
                          className="block text-sm font-semibold text-[#183153]"
                        >
                          School Name <span className="text-[#2A8C82]">*</span>
                        </label>
                        <input
                          id="schoolName"
                          type="text"
                          placeholder="Enter current school name"
                          aria-invalid={Boolean(errors.schoolName)}
                          {...register('schoolName')}
                          className="mt-1.5 w-full rounded-md border border-[#183153]/20 bg-[#F5F3ED]/40 px-3.5 py-2.5 text-sm text-[#25313D] placeholder:text-[#526171]/60 transition-colors focus:border-[#2A8C82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2A8C82]/20"
                        />
                        {errors.schoolName && (
                          <p className="mt-1.5 text-xs font-medium text-red-700">
                            {errors.schoolName.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Board */}
                      <div>
                        <label
                          htmlFor="board"
                          className="block text-sm font-semibold text-[#183153]"
                        >
                          Board <span className="text-[#2A8C82]">*</span>
                        </label>
                        <select
                          id="board"
                          aria-invalid={Boolean(errors.board)}
                          defaultValue=""
                          {...register('board')}
                          className="mt-1.5 w-full rounded-md border border-[#183153]/20 bg-[#F5F3ED]/40 px-3.5 py-2.5 text-sm text-[#25313D] transition-colors focus:border-[#2A8C82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2A8C82]/20"
                        >
                          <option value="" disabled>
                            Select educational board
                          </option>
                          {BOARD_OPTIONS.map((board) => (
                            <option key={board} value={board}>
                              {board}
                            </option>
                          ))}
                        </select>
                        {errors.board && (
                          <p className="mt-1.5 text-xs font-medium text-red-700">
                            {errors.board.message}
                          </p>
                        )}
                      </div>

                      {/* Standard */}
                      <div>
                        <label
                          htmlFor="standard"
                          className="block text-sm font-semibold text-[#183153]"
                        >
                          Standard <span className="text-[#2A8C82]">*</span>
                        </label>
                        <select
                          id="standard"
                          aria-invalid={Boolean(errors.standard)}
                          defaultValue=""
                          {...register('standard')}
                          className="mt-1.5 w-full rounded-md border border-[#183153]/20 bg-[#F5F3ED]/40 px-3.5 py-2.5 text-sm text-[#25313D] transition-colors focus:border-[#2A8C82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2A8C82]/20"
                        >
                          <option value="" disabled>
                            Select standard (1–10)
                          </option>
                          {STANDARD_OPTIONS.map((std) => (
                            <option key={std} value={std}>
                              {std}
                            </option>
                          ))}
                        </select>
                        {errors.standard && (
                          <p className="mt-1.5 text-xs font-medium text-red-700">
                            {errors.standard.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Contact Number */}
                    <div>
                      <label
                        htmlFor="contactNumber"
                        className="block text-sm font-semibold text-[#183153]"
                      >
                        Contact Number (Indian Mobile){' '}
                        <span className="text-[#2A8C82]">*</span>
                      </label>
                      <div className="mt-1.5 flex overflow-hidden rounded-md border border-[#183153]/20 bg-[#F5F3ED]/40 focus-within:border-[#2A8C82] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#2A8C82]/20">
                        <span className="flex items-center border-r border-[#183153]/15 bg-[#E6EDF5]/60 px-3.5 text-sm font-semibold text-[#183153] tabular-nums">
                          +91
                        </span>
                        <input
                          id="contactNumber"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          placeholder="10-digit mobile number"
                          aria-invalid={Boolean(errors.contactNumber)}
                          {...register('contactNumber')}
                          className="w-full bg-transparent px-3.5 py-2.5 text-sm text-[#25313D] placeholder:text-[#526171]/60 focus:outline-none tabular-nums"
                        />
                      </div>
                      {errors.contactNumber && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.contactNumber.message}
                        </p>
                      )}
                    </div>

                    {/* Service Interest */}
                    <fieldset>
                      <legend className="block text-sm font-semibold text-[#183153]">
                        Service Interest <span className="text-[#2A8C82]">*</span>
                      </legend>
                      <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {SERVICE_INTEREST_OPTIONS.map((option) => {
                          const isSelected = selectedService === option;
                          return (
                            <label
                              key={option}
                              className={`flex items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-[#2A8C82] bg-[#E6EDF5]/65 text-[#183153]'
                                  : 'border-[#183153]/15 bg-[#F5F3ED]/30 text-[#25313D] hover:border-[#183153]/30'
                              }`}
                            >
                              <input
                                type="radio"
                                value={option}
                                {...register('serviceInterest')}
                                className="h-4 w-4 accent-[#2A8C82]"
                              />
                              <span>{option}</span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.serviceInterest && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.serviceInterest.message}
                        </p>
                      )}
                    </fieldset>

                    {/* Optional Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-semibold text-[#183153]"
                      >
                        Message{' '}
                        <span className="font-normal text-[#526171]">(Optional)</span>
                      </label>
                      <textarea
                        id="message"
                        rows={3}
                        placeholder="Tell us about your child's learning requirements..."
                        {...register('message')}
                        className="mt-1.5 w-full rounded-md border border-[#183153]/20 bg-[#F5F3ED]/40 px-3.5 py-2.5 text-sm text-[#25313D] placeholder:text-[#526171]/60 transition-colors focus:border-[#2A8C82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2A8C82]/20"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    {/* Submit CTA */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="group inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[#183153] px-6 py-4 text-sm sm:text-[15px] font-bold tracking-wide text-white transition-all duration-200 hover:bg-[#10233D] disabled:opacity-65 cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4.5 w-4.5 animate-spin text-[#E5B94F]" />
                            <span>Submitting Your Inquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Book My Free Demo Lecture</span>
                            <ArrowRight className="h-4.5 w-4.5 text-[#E5B94F] transition-transform duration-200 group-hover:translate-x-1" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
