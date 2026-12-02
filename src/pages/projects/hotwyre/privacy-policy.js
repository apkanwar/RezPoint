import { NextSeo } from "next-seo";
import Link from "next/link";

export default function HotwyrePP() {
    return (
        <div className="min-h-screen bg-artic-blue dark:bg-midnight-black text-custom-black dark:text-artic-blue flex flex-col gap-10 py-32">
            <NextSeo
                title="RezPoint | Hotwyre Privacy Policy"
                description="Read the Privacy Policy for Hotwyre, an iOS fitness competition app powered by Apple Health."
                canonical="https://www.rezpoint.xyz/projects/hotwyre/privacy-policy"
                openGraph={{
                    url: "https://www.rezpoint.xyz/projects/hotwyre/privacy-policy",
                    title: "RezPoint | Hotwyre Privacy Policy",
                    description:
                        "Read the Privacy Policy for Hotwyre, an iOS fitness competition app powered by Apple Health.",
                    images: [
                        {
                            url: "https://www.rezpoint.xyz/projects/hotwyreLogo.png",
                            width: 1024,
                            height: 1024,
                            alt: "Hotwyre App Icon",
                            type: "image/png"
                        }
                    ],
                    siteName: "RezPoint"
                }}
            />

            {/* Privacy Policy */}
            <div className="mx-auto w-full max-w-5xl px-6">
                <div className="rounded-2xl border border-custom-black/10 dark:border-artic-blue/15 bg-white/70 dark:bg-custom-black backdrop-blur-md shadow-sm px-6 sm:px-10 py-8">
                    <h1 className="text-4xl sm:text-5xl font-headings font-semibold tracking-tight text-center">Hotwyre Privacy Policy</h1>
                    <p className="mt-3 text-sm opacity-80 text-center font-dText">Last Updated: Jul 15, 2026</p>

                    <div className="mt-8 space-y-7 text-base leading-relaxed font-dText">
                        <p>
                            Hotwyre (&quot;we&quot;, &quot;our&quot;, &quot;the app&quot;) is a fitness competition app that uses activity data from Apple HealthKit to calculate points and let users compete with other players. We respect the sensitive nature of health and fitness information and use it only to provide the app&apos;s fitness features.
                        </p>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Information We Collect</h2>
                            <p>Hotwyre may collect and store the following information:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Your Apple-provided account identifier, which is used to create and authenticate your account through Sign in with Apple</li>
                                <li>Your chosen username and preset avatar</li>
                                <li>Competition information, including competition names, dates, invitations, participants, points, rankings, and results</li>
                                <li>Daily HealthKit activity aggregates, including Move calories and goal, Exercise minutes and goal, Stand hours and goal, and the points calculated from those values</li>
                                <li>Workout metadata used to identify and exclude manually entered activity from point calculations</li>
                            </ul>
                            <p>
                                Hotwyre does not collect your phone number, does not send login codes by SMS, does not request access to your contacts, and does not use analytics or advertising trackers.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Apple HealthKit Data</h2>
                            <p>
                                With your permission, Hotwyre reads Move, Exercise, Stand, activity-goal, and workout information from Apple HealthKit. HealthKit permission is requested separately for each supported data type, and the app does not write information to HealthKit.
                            </p>
                            <p>
                                Workout metadata and individual activity samples are processed to validate activity and exclude manually entered values. Hotwyre stores the resulting daily activity totals, goals, and calculated points in Supabase; it does not store individual workout records.
                            </p>
                            <p>
                                We do not sell HealthKit data or use it for advertising, marketing, tracking, data mining, or any purpose unrelated to Hotwyre&apos;s health and fitness features.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">How We Use Information</h2>
                            <p>We use information to:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Create and authenticate your account using Sign in with Apple</li>
                                <li>Maintain your profile and allow other users to find you by username</li>
                                <li>Create and manage competitions and invitations</li>
                                <li>Calculate fitness points from your HealthKit activity</li>
                                <li>Display competition leaderboards, rankings, and historical results</li>
                                <li>Protect the app, prevent abuse, and provide support</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">What Other Players Can See</h2>
                            <p>
                                Authenticated users may see your username and preset avatar when searching for players or participating in a competition. Players in the same competition may also see your points, ranking, and competition results.
                            </p>
                            <p>
                                Other players cannot see your Apple account identifier, authentication details, Move calories, activity goals, Exercise minutes, Stand hours, workout metadata, or other underlying HealthKit information.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Third-Party Services</h2>
                            <p>Hotwyre uses the following services to operate the app:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Supabase for account authentication, database hosting, and storage of profiles, competitions, daily activity aggregates, and points</li>
                                <li>Sign in with Apple for secure account authentication using your Apple ID</li>
                                <li>Apple HealthKit as the source of activity information you authorize the app to read</li>
                                <li>Imgur to deliver the preset avatar images available in the app</li>
                            </ul>
                            <p>
                                These providers may process information needed to deliver their services and are governed by their own privacy policies. We require service providers handling app data to protect it consistently with this policy and applicable requirements.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Sharing</h2>
                            <p>
                                We do not sell your personal information or health and fitness data. We share information only with the service providers described above as needed to operate Hotwyre, or when required by law, to protect rights and safety, or with your express permission.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Storage and Security</h2>
                            <p>
                                Your account, profile, competition information, daily activity aggregates, and points are stored using Supabase. Access controls are used to keep authentication identifiers and underlying activity values private while allowing authorized competition members to view leaderboard points.
                            </p>
                            <p>
                                We use reasonable administrative and technical safeguards to protect information. However, no method of electronic transmission or storage is completely secure.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Retention, Pausing, and Deletion</h2>
                            <p>
                                We retain your information while your account is active or paused so that the app can provide its features and you can resume a paused account. Pausing your account does not delete your account or its associated data.
                            </p>
                            <p>
                                You can permanently delete your account using the account-deletion control in the app. Account deletion removes your Apple sign-in identifier, profile, stored HealthKit activity aggregates, invitations, and other personal data associated with your account, except information we are legally required to retain.
                            </p>
                            <p>
                                Historical competition points, rankings, and results may be retained to preserve competition history, but they will no longer be linked to your account, Apple sign-in identifier, username, or avatar and will appear under a non-identifying label such as &quot;Deleted User&quot;.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Your Choices</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>You can choose whether to grant HealthKit access when the app requests permission</li>
                                <li>You can review or revoke HealthKit access at any time in the Health app or iOS Settings</li>
                                <li>Revoking HealthKit access stops the app from reading new data but does not automatically delete activity aggregates already stored in Supabase</li>
                                <li>You can pause your account without deleting its data</li>
                                <li>You can permanently delete your account and associated personal data from within the app</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Children&apos;s Privacy</h2>
                            <p>
                                Hotwyre is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided information to the app, contact us so we can take appropriate action.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Changes to This Policy</h2>
                            <p>
                                We may update this policy from time to time. The latest version and its effective date will be posted on this page.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Contact</h2>
                            <p>
                                For privacy questions or requests, email:{" "}
                                <Link className="underline underline-offset-4 hover:text-eazy-main-100" href="mailto:atinderpaulk@rezpoint.xyz">
                                    atinderpaulk@rezpoint.xyz
                                </Link>
                            </p>
                            <p>Hotwyre is published by RezPoint Inc., Ontario, Canada.</p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}
