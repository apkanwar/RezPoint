import { NextSeo } from "next-seo";
import Link from "next/link";

const linkClass = "underline underline-offset-4 hover:text-eazy-main-100";

export default function MalchinguPP() {
    return (
        <div className="min-h-screen bg-artic-blue dark:bg-midnight-black text-custom-black dark:text-artic-blue flex flex-col gap-10 py-32">
            <NextSeo
                title="RezPoint | Malchingu Privacy Policy"
                description="Read the Privacy Policy for Malchingu, a Korean study app for the web, iPhone, Mac and Android."
                canonical="https://www.rezpoint.xyz/projects/malchingu/privacy-policy"
                openGraph={{
                    url: "https://www.rezpoint.xyz/projects/malchingu/privacy-policy",
                    title: "RezPoint | Malchingu Privacy Policy",
                    description:
                        "Read the Privacy Policy for Malchingu, a Korean study app for the web, iPhone, Mac and Android.",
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

            {/* Privacy Policy */}
            <div className="mx-auto w-full max-w-5xl px-6">
                <div className="rounded-2xl border border-custom-black/10 dark:border-artic-blue/15 bg-white/70 dark:bg-custom-black backdrop-blur-md shadow-sm px-6 sm:px-10 py-8">
                    <h1 className="text-4xl sm:text-5xl font-headings font-semibold tracking-tight text-center">Malchingu Privacy Policy</h1>
                    <p className="mt-3 text-sm opacity-80 text-center font-dText">Last Updated: Nov 20, 2026</p>

                    <div className="mt-8 space-y-7 text-base leading-relaxed font-dText">
                        <p>
                            Malchingu (말친구, &quot;talking buddy&quot;) is a Korean study app made by RezPoint Inc. (&quot;we&quot;, &quot;our&quot;) for the web, iPhone, iPad, Mac and Android. This policy explains what Malchingu stores about you, why, and the choices you have. Malchingu has no ads and does not sell or rent your information.
                        </p>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Information We Collect</h2>
                            <p>When you use Malchingu, we store:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Your account: you sign in with Apple (web, iPhone, iPad and Mac) or Google (Android). We receive an account identifier and the email address the provider shares, which may be a private relay address, and your name if you choose to share it.</li>
                                <li>Your profile: the display name, profile picture and title you choose in the app.</li>
                                <li>Your study data: the words you add, your progress on each word, quiz and flashcard answers, daily study totals and streaks, the word of the day quiz, study guides and their tasks, your notes and the translations you save.</li>
                                <li>Your settings, such as appearance, flashcard setup and notification times.</li>
                            </ul>
                            <p>
                                Malchingu does not request your contacts, location or phone number, and does not use advertising trackers.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">The Claude Connector</h2>
                            <p>
                                You can connect Malchingu to Claude, an AI assistant made by Anthropic, so Claude can write study guides and add words for you. The app creates a personal connector link for your account; we store only a one-way hash of its key. When you ask Claude to use Malchingu, Claude can read your study progress, guides and notes on guides and save guides and words to your account, only through that link.
                            </p>
                            <p>
                                Anything you share in a Claude chat, such as your tutor&apos;s notes or screenshots, is handled by Anthropic under{" "}
                                <Link className={linkClass} href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Anthropic&apos;s Privacy Policy</Link>.
                                You can turn the connector off at any time in Profile, which stops the link from working.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Speech, Voice and Translation</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Listen uses the Korean voice on your device. The text is not sent to us.</li>
                                <li>Translating Korean in the notes uses translators that run on your device: Apple Translation, Google ML Kit on Android, or your browser&apos;s built-in translator. ML Kit may download its Korean language model once.</li>
                                <li>When you tap the microphone, what you say is turned into text by your device&apos;s or browser&apos;s speech recogniser (from Apple, Google or your browser&apos;s maker), which may process the audio on their servers under their own policies. Malchingu receives only the text and does not store recordings.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">How We Use Information</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>To create your account and sign you in</li>
                                <li>To save your study data and keep it in sync across your devices</li>
                                <li>To show your progress, streaks, level and achievements, and to pick the words you need to practise</li>
                                <li>To send the reminders you turn on, which are scheduled on your device</li>
                                <li>To run the Claude connector when you use it</li>
                                <li>To keep the service working and secure</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Third-Party Services</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Supabase stores your account and study data and runs the Claude connector.</li>
                                <li>Apple and Google provide sign-in, and on their devices the voice, translation and speech features described above.</li>
                                <li>Anthropic provides Claude, only if you connect it.</li>
                                <li>Vercel hosts the web app and counts anonymous page views with Vercel Web Analytics, which uses no cookies and does not identify you.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Sharing</h2>
                            <p>
                                We do not sell, rent or share your information with advertisers. We share it only with the services above, as needed to run Malchingu, or when the law requires it.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Storage and Security</h2>
                            <p>
                                Your data is sent over encrypted connections and stored by Supabase. Each account can read and change only its own data. The apps also keep a copy on your device so they work offline, and the home-screen widgets read your words from that copy.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Retention and Deletion</h2>
                            <p>
                                We keep your data while your account exists. You can delete your words, study guides and notes in the app at any time.
                            </p>
                            <p>
                                To delete your account and all of its data, open Profile, then Settings, then Delete Account in the iPhone, iPad or Mac app. This removes your account, words, progress, guides, notes, translations and connector link from our servers. If you use only the web or Android app, email us at the address below and we will delete your account within 30 days. Signing out removes your study data from that device.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Your Choices</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Edit or remove your name and profile picture in Profile.</li>
                                <li>Turn notifications, the Claude connector and the microphone on or off.</li>
                                <li>Ask us for a copy of your data or to correct it by email.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Children&apos;s Privacy</h2>
                            <p>
                                Malchingu is not directed to children under 13, and we do not knowingly collect information from them. If you believe a child has given us information, contact us and we will delete it.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Changes to This Policy</h2>
                            <p>
                                We may update this policy as Malchingu changes. We will change the date above, and for significant changes we will let you know in the app.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Contact</h2>
                            <p>
                                For privacy questions or requests, email:{" "}
                                <Link className={linkClass} href="mailto:atinderpaulk@rezpoint.xyz">atinderpaulk@rezpoint.xyz</Link>
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}
