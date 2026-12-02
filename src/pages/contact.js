import Link from "next/link";
import { useState } from "react";
import { Mail } from "lucide-react";
import { NextSeo } from "next-seo";
import {
  BUDGET_OPTIONS,
  CONTACT_PAGE,
  GOAL_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/docs/contactContent";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  businessName: "",
  website: "",
  businessType: "",
  budget: "",
  timeline: "",
  mainGoal: "",
  botcheck: "",
};

const WEBSITE_PATTERN =
  /^(https?:\/\/)?(([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})(\/[^\s]*)?$/;

export default function ContactPage() {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [selectedServices, setSelectedServices] = useState([]);
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleServiceToggle = (option) => {
    setSelectedServices((current) =>
      current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option]
    );
  };

  const validateForm = () => {
    if (
      !formValues.name ||
      !formValues.email ||
      !formValues.businessName ||
      !formValues.businessType ||
      !formValues.budget ||
      !formValues.timeline ||
      !formValues.mainGoal
    ) {
      return "Please complete all required fields before submitting.";
    }

    if (selectedServices.length === 0) {
      return "Please choose at least one service so I can scope the work.";
    }

    if (formValues.website && !WEBSITE_PATTERN.test(formValues.website.trim())) {
      return "Please enter a valid website such as www.example.com.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationMessage = validateForm();
    if (validationMessage) {
      setFormStatus({ type: "error", message: validationMessage });
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setFormStatus({
        type: "error",
        message: `The form isn't available right now. Please email ${CONTACT_PAGE.fallbackEmail} instead.`,
      });
      return;
    }

    setIsSubmitting(true);
    setFormStatus({ type: "", message: "" });

    const payload = new FormData();
    payload.append("access_key", accessKey);
    payload.append("subject", "New RezPoint quote request");
    payload.append("from_name", "RezPoint Quote Form");
    payload.append("name", formValues.name);
    payload.append("email", formValues.email);
    payload.append("phone", formValues.phone);
    payload.append("business_name", formValues.businessName);
    payload.append("current_website", formValues.website);
    payload.append("business_type", formValues.businessType);
    payload.append("services_needed", selectedServices.join(", "));
    payload.append("rough_budget", formValues.budget);
    payload.append("timeline", formValues.timeline);
    payload.append("main_goal", formValues.mainGoal);
    payload.append("botcheck", formValues.botcheck);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: payload,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong while sending your request.");
      }

      setFormStatus({
        type: "success",
        message: "Your quote request has been sent. I will review it and follow up by email.",
      });
      setFormValues(INITIAL_FORM);
      setSelectedServices([]);
    } catch (error) {
      setFormStatus({
        type: "error",
        message: error.message || "Something went wrong while sending your request.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <NextSeo
        title="RezPoint | Request a Website Quote"
        description="Tell RezPoint about your small-business website needs and request a tailored quote."
        canonical="https://www.rezpoint.xyz/contact"
        openGraph={{
          url: "https://www.rezpoint.xyz/contact",
          title: "RezPoint | Request a Website Quote",
          description: "Tell RezPoint about your small-business website needs and request a tailored quote.",
          images: [{ url: "https://www.rezpoint.xyz/icon.png", width: 500, height: 500, alt: "RezPoint logo", type: "image/png" }],
          siteName: "RezPoint",
        }}
      />

      <div className="mx-auto max-w-page px-5 pb-20 pt-14 sm:px-8 md:pt-20">
        <h1 className="font-headings text-[clamp(2.25rem,1.7rem+2vw,3.25rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
          Request a quote
        </h1>
        <p className="mt-4 max-w-[40em] text-lg leading-relaxed text-body">{CONTACT_PAGE.description}</p>
        <p className="mt-2 text-sm text-muted">
          Fields marked <span aria-hidden>*</span>
          <span className="sr-only">with an asterisk</span> are required.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <section aria-label="Quote request form" className="rounded-l border border-rule bg-white p-6 md:p-8">
            <form className="flex flex-col gap-8" onSubmit={handleSubmit} aria-describedby="form-notice">
              <input
                type="checkbox"
                name="botcheck"
                checked={Boolean(formValues.botcheck)}
                onChange={(event) =>
                  setFormValues((current) => ({
                    ...current,
                    botcheck: event.target.checked ? "1" : "",
                  }))
                }
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid gap-5 md:grid-cols-2">
                <InputField label="Name" name="name" autoComplete="name" value={formValues.name} onChange={handleChange} required />
                <InputField label="Email" name="email" type="email" autoComplete="email" value={formValues.email} onChange={handleChange} required />
                <InputField label="Phone number" name="phone" type="tel" autoComplete="tel" value={formValues.phone} onChange={handleChange} hint="Optional" />
                <InputField label="Business name" name="businessName" autoComplete="organization" value={formValues.businessName} onChange={handleChange} required />
                <InputField label="Current website" name="website" type="text" autoComplete="url" value={formValues.website} onChange={handleChange} placeholder="www.example.com" hint="Optional" />
                <InputField label="Type of business" name="businessType" value={formValues.businessType} onChange={handleChange} required placeholder="For example, a dental clinic" />
              </div>

              <fieldset>
                <legend className="font-headings text-lg font-semibold text-ink">
                  What do you need? <span aria-hidden>*</span>
                </legend>
                <div className="mt-3 grid gap-2 md:grid-cols-2">
                  {SERVICE_OPTIONS.map((option) => (
                    <Choice
                      key={option}
                      type="checkbox"
                      name="servicesNeeded"
                      value={option}
                      checked={selectedServices.includes(option)}
                      onChange={() => handleServiceToggle(option)}
                    />
                  ))}
                </div>
              </fieldset>

              <RadioGroup title="What's your rough budget?" name="budget" options={BUDGET_OPTIONS} value={formValues.budget} onChange={handleChange} />
              <RadioGroup title="When do you want it finished?" name="timeline" options={TIMELINE_OPTIONS} value={formValues.timeline} onChange={handleChange} />
              <RadioGroup title="What's your main goal?" name="mainGoal" options={GOAL_OPTIONS} value={formValues.mainGoal} onChange={handleChange} />

              <div
                role={formStatus.type === "error" ? "alert" : "status"}
                aria-live="polite"
                className={
                  formStatus.message
                    ? `rounded-m px-4 py-3 text-sm leading-6 ${
                        formStatus.type === "success" ? "bg-ok-soft text-ok" : "bg-danger-soft text-danger"
                      }`
                    : "sr-only"
                }
              >
                {formStatus.message}
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-m bg-action px-6 text-base font-semibold text-white hover:bg-action-hover disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Sending…" : "Send quote request"}
                </button>
                <p id="form-notice" className="mt-4 max-w-[46em] text-sm leading-relaxed text-muted">
                  Your answers are sent to our inbox through Web3Forms, a form delivery service. We use them only to reply
                  to your request and prepare a quote, and we don&apos;t add you to any mailing list. See our{" "}
                  <Link href="/privacy" className="text-body underline hover:text-ink">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </form>
          </section>

          <aside aria-labelledby="email-title" className="h-fit border-t border-rule pt-6 lg:border-t-0 lg:pt-0">
            <h2 id="email-title" className="font-headings text-xl font-semibold text-ink">
              Prefer email?
            </h2>
            <p className="mt-2 leading-relaxed text-body">
              Send a quick note if you already know what you need and want to start the conversation directly.
            </p>
            <a
              href={`mailto:${CONTACT_PAGE.fallbackEmail}`}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-m border border-rule bg-white px-4 font-semibold text-ink no-underline hover:border-ink/30"
            >
              <Mail size={18} aria-hidden />
              {CONTACT_PAGE.fallbackEmail}
            </a>
          </aside>
        </div>
      </div>
    </>
  );
}

function InputField({ label, name, type = "text", value, onChange, required = false, placeholder = "", autoComplete, hint }) {
  const hintId = hint ? `${name}-hint` : undefined;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-semibold text-ink">
        {label}
        {required && <span aria-hidden> *</span>}
        {hint && (
          <span id={hintId} className="font-normal text-muted">
            {" "}
            ({hint.toLowerCase()})
          </span>
        )}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-describedby={hintId}
        className="min-h-[44px] rounded-m border border-ink/20 bg-white px-3.5 text-[15px] text-ink placeholder:text-muted focus:border-action focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-action"
        required={required}
        aria-required={required || undefined}
      />
    </div>
  );
}

function Choice({ type, name, value, checked, onChange }) {
  return (
    <label
      className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-m border px-4 py-2.5 text-[15px] ${
        checked ? "border-action bg-action-soft text-ink" : "border-rule bg-white text-body hover:border-ink/30"
      }`}
    >
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} className="h-4 w-4 accent-[#0066cc]" />
      <span>{value}</span>
    </label>
  );
}

function RadioGroup({ title, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="font-headings text-lg font-semibold text-ink">
        {title} <span aria-hidden>*</span>
      </legend>
      <div className="mt-3 grid gap-2 md:grid-cols-2">
        {options.map((option) => (
          <Choice key={option} type="radio" name={name} value={option} checked={value === option} onChange={onChange} />
        ))}
      </div>
    </fieldset>
  );
}
