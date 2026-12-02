import Link from "next/link";
import { useState } from "react";
import { Email } from "@mui/icons-material";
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
      return "Please choose at least one service so I can scope the work properly.";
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
          images: [
            {
              url: "https://www.rezpoint.xyz/icon.png",
              width: 500,
              height: 500,
              alt: "RezPoint Banner Light",
              type: "image/png",
            },
          ],
          siteName: "RezPoint",
        }}
      />

      <div className="pt-16 relative min-h-screen overflow-hidden bg-[#f5f8ff] font-dText text-[#0d1526]">
        <div className="relative z-10 mx-auto max-w-7xl px-8 py-24">
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-headings font-bold leading-none text-[#0d1526]">
              Request a
              <span className="pl-3 text-eazy-main-100/15 [-webkit-text-stroke:1px_#0099FF] text-transparent">
                Quote
              </span>
            </h1>
            <p className="mt-4 text-lg leading-7 text-[#3a4a6b]">
              {CONTACT_PAGE.description}
            </p>
          </div>

          <section className="mx-auto max-w-4xl rounded-2xl border border-black/10 bg-white p-6 shadow-[0_8px_30px_rgba(0,20,80,0.08)] md:p-8">
            <form className="flex flex-col gap-7" onSubmit={handleSubmit}>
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
              />

              <div className="grid gap-5 md:grid-cols-2">
                <InputField
                  label="Name"
                  name="name"
                  value={formValues.name}
                  onChange={handleChange}
                  required
                />
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={formValues.email}
                  onChange={handleChange}
                  required
                />
                <InputField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={formValues.phone}
                  onChange={handleChange}
                />
                <InputField
                  label="Business Name"
                  name="businessName"
                  value={formValues.businessName}
                  onChange={handleChange}
                  required
                />
                <InputField
                  label="Current Website (if any)"
                  name="website"
                  type="text"
                  value={formValues.website}
                  onChange={handleChange}
                  placeholder="www.example.com"
                />
                <InputField
                  label="Business Type"
                  name="businessType"
                  value={formValues.businessType}
                  onChange={handleChange}
                  required
                />
              </div>

              <fieldset className="space-y-3">
                <legend className="font-headings text-xl font-bold text-[#0d1526]">
                  What do you Need? <span className="text-eazy-main-100">*</span>
                </legend>
                <div className="grid gap-3 md:grid-cols-2">
                  {SERVICE_OPTIONS.map((option) => {
                    const checked = selectedServices.includes(option);
                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 font-dText text-sm font-medium transition-all ${
                          checked
                            ? "border-eazy-main-100 bg-[#f0f8ff] text-[#0d1526] shadow-[0_6px_18px_rgba(0,153,255,0.12)]"
                            : "border-black/[0.08] bg-[#f8fbff] text-[#3a4a6b] hover:border-eazy-main-100/40"
                        }`}
                      >
                        <input
                          type="checkbox"
                          name="servicesNeeded"
                          value={option}
                          checked={checked}
                          onChange={() => handleServiceToggle(option)}
                          className="mt-1 h-4 w-4 rounded border-[#b9c8e4] text-eazy-main-100 focus:ring-eazy-main-100"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <RadioGroup
                title="What is your Rough Budget?"
                name="budget"
                options={BUDGET_OPTIONS}
                value={formValues.budget}
                onChange={handleChange}
              />

              <RadioGroup
                title="When do you want this Completed?"
                name="timeline"
                options={TIMELINE_OPTIONS}
                value={formValues.timeline}
                onChange={handleChange}
              />

              <RadioGroup
                title="What is your Main Goal?"
                name="mainGoal"
                options={GOAL_OPTIONS}
                value={formValues.mainGoal}
                onChange={handleChange}
              />

              {/* Always mounted so screen readers announce the result. */}
              <div aria-live="polite">
                {formStatus.message && (
                  <div
                    className={`rounded-2xl px-4 py-3 font-dText text-sm leading-6 ${
                      formStatus.type === "success"
                        ? "border border-[#16c76e]/20 bg-[#ecfff5] text-[#18794e]"
                        : "border border-[#ef4444]/15 bg-[#fff4f4] text-[#b42318]"
                    }`}
                  >
                    {formStatus.message}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-full bg-eazy-main-100 px-6 py-4 font-headings text-sm font-bold tracking-[0.04em] text-artic-blue shadow-[0_12px_30px_rgba(0,153,255,0.35)] transition-all duration-300 hover:bg-[#00c1ff] hover:shadow-[0_18px_40px_rgba(0,193,255,0.45)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Sending Quote Request..." : "Submit Quote Request"}
              </button>
              <p className="-mt-3 font-dText text-xs leading-5 text-[#3a4a6b]">
                Your answers are sent to our inbox through Web3Forms, a form delivery service. We use them only to reply
                to your request and prepare a quote, and we don&apos;t add you to any mailing list. See our{" "}
                <Link href="/privacy" className="underline underline-offset-4 hover:text-eazy-main-100">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </section>

          <section className="mt-12 flex justify-center">
            <div className="w-full max-w-xl rounded-2xl border border-black/[0.07] bg-[#0d1526] p-6 text-center text-white shadow-[0_10px_40px_rgba(0,20,80,0.12)]">
              <h2 className="font-headings text-2xl font-bold leading-tight tracking-tight">
                Prefer Email?
              </h2>
              <p className="mt-4 font-dText text-base leading-7 text-white/78">
                Send a quick note if you already know what you need and want to start the conversation directly.
              </p>
              <a
                href={`mailto:${CONTACT_PAGE.fallbackEmail}`}
                className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-headings font-bold text-white transition-all duration-200 hover:bg-white/15"
              >
                <Email style={{ fontSize: 22, color: "#FFC000" }} />
                <span>Email Us</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
  placeholder = "",
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-dText text-sm font-semibold text-[#0d1526]">
        {label}
        {required && <span className="pl-1 text-eazy-main-100">*</span>}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="rounded-2xl border border-black/[0.08] bg-[#f8fbff] px-4 py-3.5 font-dText text-sm text-[#0d1526] outline-none transition-all placeholder:text-[#90a0c0] focus:border-eazy-main-100 focus:bg-white focus:shadow-[0_0_0_4px_rgba(0,153,255,0.08)]"
        required={required}
      />
    </label>
  );
}

function RadioGroup({ title, name, options, value, onChange }) {
  return (
    <fieldset className="space-y-3">
      <legend className="font-headings text-xl font-bold text-[#0d1526]">
        {title} <span className="text-eazy-main-100">*</span>
      </legend>
      <div className="grid gap-3 md:grid-cols-2">
        {options.map((option) => {
          const checked = value === option;
          return (
            <label
              key={option}
              className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 font-dText text-sm font-medium transition-all ${
                checked
                  ? "border-eazy-main-100 bg-[#f0f8ff] text-[#0d1526] shadow-[0_6px_18px_rgba(0,153,255,0.12)]"
                  : "border-black/[0.08] bg-[#f8fbff] text-[#3a4a6b] hover:border-eazy-main-100/40"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={checked}
                onChange={onChange}
                className="mt-1 h-4 w-4 border-[#b9c8e4] text-eazy-main-100 focus:ring-eazy-main-100"
              />
              <span>{option}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
