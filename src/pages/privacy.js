import Link from "next/link";
import { NextSeo } from "next-seo";
import { CONTACT_EMAIL, LOCATION, OPERATOR, PRIVACY_UPDATED } from "@/docs/legal";

const mail = (
  <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 hover:text-eazy-main-100">
    {CONTACT_EMAIL}
  </a>
);

const SECTIONS = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <p>
        This website, www.rezpoint.xyz, is run by {OPERATOR}, based in {LOCATION} (&ldquo;RezPoint&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;). We&apos;re responsible for the personal information described here. Our
        privacy contact is {mail}.
      </p>
    ),
  },
  {
    id: "scope",
    title: "What this policy covers",
    body: (
      <p>
        This policy covers this website and the quote requests and emails you send us. Our apps have their own privacy
        policies, linked from the <Link href="/projects" className="underline underline-offset-4 hover:text-eazy-main-100">Projects</Link> page.
        RezPoint MCP&apos;s policy is at{" "}
        <a href="https://mcp.rezpoint.xyz/privacy" className="underline underline-offset-4 hover:text-eazy-main-100">
          mcp.rezpoint.xyz/privacy
        </a>
        .
      </p>
    ),
  },
  {
    id: "collect",
    title: "What we collect",
    body: (
      <>
        <p>
          <strong>Quote requests.</strong> When you use the quote form, we receive your name, email
          address, business name and type of business, the services you&apos;re interested in, your rough budget,
          timeline and main goal, and, if you give them, your phone number and current website.
        </p>
        <p>
          <strong>Emails.</strong> If you email us, we receive your email address and whatever you
          include in your message.
        </p>
        <p>
          <strong>Browsing.</strong> This website doesn&apos;t use analytics, advertising or
          tracking tools, and it doesn&apos;t set cookies. Our hosting provider keeps standard server logs, such as IP
          addresses and the pages requested, to run and protect the site.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use it",
    body: (
      <>
        <p>
          We use your quote request and emails only to reply to you, understand your project and prepare a quote, and,
          if you hire us, to do the work and keep business records.
        </p>
        <p>
          We don&apos;t sell your information, and we don&apos;t add you to a mailing list or send you marketing emails.
        </p>
      </>
    ),
  },
  {
    id: "recipients",
    title: "Who receives it",
    body: (
      <ul className="list-disc pl-6 space-y-1">
        <li>
          <strong>Web3Forms</strong> delivers quote requests from this website to our email inbox.
        </li>
        <li>
          <strong>Our email provider</strong> stores the messages we send and receive.
        </li>
        <li>
          <strong>Vercel</strong> hosts this website.
        </li>
        <li>We may also disclose information if the law requires it.</li>
      </ul>
    ),
  },
  {
    id: "where",
    title: "Where it’s stored",
    body: (
      <p>
        We&apos;re based in Canada, but these providers may store and process information in the United States and
        other countries. While it&apos;s there, it&apos;s subject to those countries&apos; laws, and their authorities
        may be able to access it.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep quote requests and related emails for up to 24 months after our last conversation, unless you become a
        client. Client records are kept for as long as Canadian tax and business-record laws require. After that, we
        delete them.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your choices and rights",
    body: (
      <p>
        You can ask to see the information we hold about you, correct it, or have it deleted by emailing {mail}. We
        reply within 30 days. If you&apos;re not satisfied with our answer, you can complain to the{" "}
        <a href="https://www.priv.gc.ca/" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-eazy-main-100">
          Office of the Privacy Commissioner of Canada
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        The website and form use HTTPS, and access to our inbox is protected. If a breach creates a real risk of
        significant harm, we&apos;ll tell the people affected and the Privacy Commissioner of Canada as the law
        requires.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: <p>When we update this policy, we&apos;ll change the date at the top of this page.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <NextSeo
        title="RezPoint | Privacy Policy"
        description="How RezPoint handles the information you send through this website's quote form and by email."
        canonical="https://www.rezpoint.xyz/privacy"
      />
      <div className="min-h-screen bg-artic-blue text-custom-black flex flex-col gap-10 py-32">
        <div className="mx-auto w-full max-w-5xl px-6">
          <div className="rounded-2xl border border-custom-black/10 bg-white/70 backdrop-blur-md shadow-sm px-6 sm:px-10 py-8">
            <h1 className="text-4xl sm:text-5xl font-headings font-semibold tracking-tight text-center">RezPoint Privacy Policy</h1>
            <p className="mt-3 text-sm opacity-80 text-center font-dText">Last Updated: {PRIVACY_UPDATED}</p>

            <div className="mt-8 space-y-7 text-base leading-relaxed font-dText">
              {SECTIONS.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="space-y-2">
                  <h2 id={`${s.id}-title`} className="text-2xl font-headings font-semibold">
                    {s.title}
                  </h2>
                  {s.body}
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
