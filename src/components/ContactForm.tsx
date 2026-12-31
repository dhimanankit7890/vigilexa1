import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Send, Loader2, ShieldCheck, User, Mail, Phone, MessageSquare, ListChecks } from "lucide-react";
import { SERVICE_OPTIONS } from "../data/services";
import { cn } from "../utils/cn";

interface FormState {
  fullName: string;
  email: string;
  mobile: string;
  service: string;
  contactMethod: string;
  message: string;
  consent: boolean;
  website: string; // honeypot
}

const initial: FormState = {
  fullName: "",
  email: "",
  mobile: "",
  service: "",
  contactMethod: "Phone Call",
  message: "",
  consent: false,
  website: "",
};

function validate(values: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 3)
    errors.fullName = "Please enter your full name (min 3 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!/^[6-9]\d{9}$/.test(values.mobile.replace(/[\s+\-]/g, "").replace(/^91/, "")))
    errors.mobile = "Enter a valid 10-digit Indian mobile number.";
  if (!values.service) errors.service = "Please select an investigation service.";
  if (!values.contactMethod) errors.contactMethod = "Select a preferred contact method.";
  if (!values.message.trim() || values.message.trim().length < 15)
    errors.message = "Please describe your concern briefly (min 15 characters). No sensitive documents.";
  if (!values.consent) errors.consent = "Privacy consent is required to submit.";
  return errors;
}

const inputCls = (err?: string) => cn("input-lux w-full rounded-xl px-4 py-3 pl-10 text-sm", err && "input-error");

/** Defined at module scope so inputs never remount on each keystroke. */
function Field({
  icon,
  label,
  error,
  topIcon = false,
  children,
}: {
  icon: ReactNode;
  label: string;
  error?: string;
  topIcon?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-[10.5px] font-semibold tracking-[0.2em] text-[#F5D77A] sm:text-[11px]">
        {label.toUpperCase()} <span className="text-[#D4AF37]">*</span>
      </label>
      <div className="relative">
        <span
          className={cn(
            "pointer-events-none absolute left-3.5 text-[#D4AF37]/75",
            topIcon ? "top-3.5" : "top-1/2 -translate-y-1/2"
          )}
        >
          {icon}
        </span>
        {children}
      </div>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [sending, setSending] = useState(false);
  const [lastSent, setLastSent] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (k: keyof FormState, v: string | boolean) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };

  const blur = (k: keyof FormState) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (values.website) return;
    if (Date.now() - lastSent < 60000 && lastSent !== 0) {
      toast.error("Please wait a minute before sending another enquiry.");
      return;
    }
    const errs = validate(values);
    setErrors(errs);
    setTouched({
      fullName: true,
      email: true,
      mobile: true,
      service: true,
      contactMethod: true,
      message: true,
      consent: true,
    });
    if (Object.keys(errs).length > 0) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error("Enquiry service is not configured yet. Please call or WhatsApp us directly.");
      return;
    }

    setSending(true);
    const toastId = toast.loading("Sending your confidential enquiry…");
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.fullName,
          reply_to: values.email,
          mobile: values.mobile,
          service: values.service,
          contact_method: values.contactMethod,
          message: values.message,
          submitted_at: new Date().toLocaleString("en-IN"),
        },
        { publicKey }
      );
      toast.success("Enquiry sent. Our team will contact you confidentially.", { id: toastId });
      setValues(initial);
      setErrors({});
      setTouched({});
      setLastSent(Date.now());
      formRef.current?.reset();
    } catch (err) {
      console.error(err);
      toast.error("Failed to send. Please try WhatsApp or call us directly.", { id: toastId });
    } finally {
      setSending(false);
    }
  };

  return (
    <motion.form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#0D1A2B] to-[#070E17] p-5 sm:p-6 md:p-8"
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
      <h3 className="font-display text-lg font-semibold tracking-[0.1em] text-white sm:text-xl md:text-2xl">
        REQUEST CONFIDENTIAL CONSULTATION
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
        Share only a brief overview. Never share ID documents, passwords or third-party private data here.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field icon={<User className="h-4 w-4" />} label="Full Name" error={touched.fullName ? errors.fullName : undefined}>
          <input
            className={inputCls(touched.fullName ? errors.fullName : undefined)}
            placeholder="e.g. Rahul Sharma"
            value={values.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            onBlur={() => blur("fullName")}
            autoComplete="name"
          />
        </Field>
        <Field icon={<Mail className="h-4 w-4" />} label="Email Address" error={touched.email ? errors.email : undefined}>
          <input
            type="email"
            className={inputCls(touched.email ? errors.email : undefined)}
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => blur("email")}
            autoComplete="email"
          />
        </Field>
        <Field icon={<Phone className="h-4 w-4" />} label="Mobile Number" error={touched.mobile ? errors.mobile : undefined}>
          <input
            type="tel"
            inputMode="numeric"
            className={inputCls(touched.mobile ? errors.mobile : undefined)}
            placeholder="10-digit mobile number"
            value={values.mobile}
            onChange={(e) => set("mobile", e.target.value)}
            onBlur={() => blur("mobile")}
            autoComplete="tel"
          />
        </Field>
        <Field
          icon={<ListChecks className="h-4 w-4" />}
          label="Select Service"
          error={touched.service ? errors.service : undefined}
        >
          <select
            className={cn(inputCls(touched.service ? errors.service : undefined), !values.service && "text-[#A1A1AA]/70")}
            value={values.service}
            onChange={(e) => set("service", e.target.value)}
            onBlur={() => blur("service")}
          >
            <option value="">— Choose a service —</option>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="Other / Not Sure">Other / Not Sure</option>
          </select>
        </Field>
        <div className="sm:col-span-2">
          <span className="mb-1.5 block text-[10.5px] font-semibold tracking-[0.2em] text-[#F5D77A] sm:text-[11px]">
            PREFERRED CONTACT METHOD <span className="text-[#D4AF37]">*</span>
          </span>
          <div className="grid grid-cols-3 gap-2">
            {["Phone Call", "WhatsApp", "Email"].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => set("contactMethod", m)}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded-xl border px-1.5 py-2.5 text-[11px] font-semibold tracking-wide transition sm:px-3 sm:text-xs md:text-sm",
                  values.contactMethod === m
                    ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F5D77A]"
                    : "border-white/10 bg-white/[0.03] text-white/65 hover:border-[#D4AF37]/40 hover:text-white"
                )}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div className="sm:col-span-2">
          <Field
            icon={<MessageSquare className="h-4 w-4" />}
            label="Message"
            topIcon
            error={touched.message ? errors.message : undefined}
          >
            <textarea
              rows={4}
              className={cn(inputCls(touched.message ? errors.message : undefined), "resize-y pt-3")}
              placeholder="Briefly describe your concern (no sensitive documents or passwords)…"
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
              onBlur={() => blur("message")}
            />
          </Field>
        </div>
      </div>

      {/* honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={values.website}
        onChange={(e) => set("website", e.target.value)}
        className="hidden"
        aria-hidden
      />

      <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-xs leading-relaxed text-[#A1A1AA] transition hover:border-[#D4AF37]/30 sm:text-[13px]">
        <input
          type="checkbox"
          checked={values.consent}
          onChange={(e) => set("consent", e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#D4AF37]"
        />
        <span>
          I consent to Vigilexa Intelligence contacting me regarding my enquiry and understand my information will be
          handled confidentially as per the{" "}
          <Link to="/privacy-policy" className="text-[#F5D77A] underline hover:text-white">
            Privacy Policy
          </Link>
          . I confirm I am not sharing sensitive third-party data or documents here.
        </span>
      </label>
      {touched.consent && errors.consent && <p className="mt-1 text-xs text-red-400">{errors.consent}</p>}

      <button
        type="submit"
        disabled={sending}
        className="btn-gold mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold tracking-[0.16em] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
      >
        {sending ? (
          <>
            <Loader2 className="relative z-10 h-4 w-4 animate-spin" /> SENDING SECURELY…
          </>
        ) : (
          <>
            <Send className="relative z-10 h-4 w-4" /> SUBMIT ENQUIRY
          </>
        )}
      </button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] tracking-wide text-white/45">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" /> Protected by validation & spam checks · No credentials stored
      </p>
    </motion.form>
  );
}
