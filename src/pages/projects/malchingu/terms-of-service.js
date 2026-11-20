import { NextSeo } from "next-seo";
import Link from "next/link";

const linkClass = "underline underline-offset-4 hover:text-eazy-main-100";

export default function MalchinguTOS() {
    return (
        <div className="min-h-screen bg-artic-blue dark:bg-midnight-black text-custom-black dark:text-artic-blue flex flex-col gap-10 py-32">
            <NextSeo
                title="RezPoint | Malchingu Terms of Service"
                description="Read the Terms of Service for Malchingu, a Korean study app for the web, iPhone, Mac and Android."
                canonical="https://www.rezpoint.xyz/projects/malchingu/terms-of-service"
                openGraph={{
                    url: "https://www.rezpoint.xyz/projects/malchingu/terms-of-service",
                    title: "RezPoint | Malchingu Terms of Service",
                    description:
                        "Read the Terms of Service for Malchingu, a Korean study app for the web, iPhone, Mac and Android.",
                    images: [
                        {
                            url: "/projects/malchinguLogo.png",
                            width: 1024,
                            height: 1024,
                            alt: "Malchingu App Icon",
                            type: "image/png"
                        }
                    ],
                    siteName: "RezPoint"
                }}
            />

            {/* Terms of Service */}
            <div className="mx-auto w-full max-w-5xl px-6">
                <div className="rounded-2xl border border-custom-black/10 dark:border-artic-blue/15 bg-white/70 dark:bg-custom-black backdrop-blur-md shadow-sm px-6 sm:px-10 py-8">
                    <h1 className="text-4xl sm:text-5xl font-headings font-semibold tracking-tight text-center">Malchingu Terms of Service</h1>
                    <p className="mt-3 text-sm opacity-80 text-center font-dText">Last Updated: Nov 20, 2026</p>

                    <div className="mt-8 space-y-7 text-base leading-relaxed font-dText">
                        <p>
                            These terms are an agreement between you and RezPoint Inc. (&quot;we&quot;, &quot;our&quot;) for your use of Malchingu, our Korean study app for the web, iPhone, iPad, Mac and Android (&quot;the app&quot;). Please read them together with the{" "}
                            <Link className={linkClass} href="/projects/malchingu/privacy-policy">Malchingu Privacy Policy</Link>.
                        </p>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Acceptance of These Terms</h2>
                            <p>
                                By creating an account or using Malchingu, you agree to these terms. If you do not agree, please do not use the app.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">The Service</h2>
                            <p>
                                Malchingu helps you study Korean with a word of the day, quizzes, flashcards, study guides, notes and home-screen widgets. It is a study aid: it does not replace a teacher, and we do not promise any particular learning result.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Your Account</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>You sign in with Apple or Google, and you are responsible for the security of that account.</li>
                                <li>You must be at least 13 years old, or the minimum age to use online services where you live.</li>
                                <li>Keep your Claude connector link private: anyone who has it can add to your Malchingu account. You can turn it off and create a new one in Profile.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Your Content</h2>
                            <p>
                                The words, notes, study guides and other content you add stay yours. You give us permission to store, process and show that content only as needed to run Malchingu for you, such as syncing it across your devices. Please add only content you have the right to use.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">The Claude Connector and AI-Generated Content</h2>
                            <p>
                                Malchingu can connect to Claude, an AI assistant provided by Anthropic. Study guides, explanations, translations and words written by Claude are generated automatically and can contain mistakes, so check anything important with a teacher or another trusted source. Your use of Claude is also governed by{" "}
                                <Link className={linkClass} href="https://www.anthropic.com/legal/consumer-terms" target="_blank" rel="noopener noreferrer">Anthropic&apos;s terms</Link>.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Acceptable Use</h2>
                            <p>You agree not to:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Break the law or anyone else&apos;s rights while using the app</li>
                                <li>Try to access another person&apos;s account or data</li>
                                <li>Interfere with, overload or try to break the service, including through the connector</li>
                                <li>Copy, resell or redistribute the app or its built-in word list</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Third-Party Services</h2>
                            <p>
                                Malchingu relies on services from others, including Apple, Google, Supabase, Vercel and Anthropic. Their own terms apply to your use of them, and we are not responsible for them.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Availability and Changes</h2>
                            <p>
                                We work to keep Malchingu available, but it may sometimes be unavailable, and we may change, add or remove features. Malchingu is currently free; if we ever add paid features, we will tell you before you are charged.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Ending Your Use and Deleting Your Account</h2>
                            <p>
                                You can stop using Malchingu at any time. To delete your account and its data, use Delete Account in Profile, then Settings, in the iPhone, iPad or Mac app, or email us. We may suspend or close accounts that break these terms or put the service or other people at risk.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Disclaimers</h2>
                            <p>
                                Malchingu is provided &quot;as is&quot; and &quot;as available&quot;. To the extent the law allows, we make no warranties that it will be error-free, uninterrupted or that its content, including built-in and AI-generated content, is accurate or complete.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Limitation of Liability</h2>
                            <p>
                                To the extent the law allows, RezPoint Inc. is not liable for indirect, incidental, special or consequential damages, or for any loss of data or study progress, arising from your use of Malchingu. Nothing in these terms limits rights you have under consumer protection law that cannot be limited.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Governing Law</h2>
                            <p>
                                These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there, without regard to conflict-of-law rules.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Changes to These Terms</h2>
                            <p>
                                We may update these terms. We will change the date above, and for significant changes we will let you know in the app. If you keep using Malchingu after a change, you accept the updated terms.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Contact</h2>
                            <p>
                                For questions about these terms, email:{" "}
                                <Link className={linkClass} href="mailto:atinderpaulk@rezpoint.xyz">atinderpaulk@rezpoint.xyz</Link>
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}
