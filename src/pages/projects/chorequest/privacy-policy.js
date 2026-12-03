import { NextSeo } from "next-seo";
import Link from "next/link";

export default function ChoreQuestPP() {
    return (
        <div className="min-h-screen bg-artic-blue dark:bg-midnight-black text-custom-black dark:text-artic-blue flex flex-col gap-10 py-32">
            <NextSeo
                title="RezPoint | QuestNest Privacy Policy"
                description='Read the Privacy Policy for QuestNest, the family chore and rewards app.'
                canonical='https://www.rezpoint.xyz/projects/chorequest/privacy-policy'
                openGraph={{
                    url: 'https://www.rezpoint.xyz/projects/chorequest/privacy-policy',
                    title: "RezPoint | QuestNest Privacy Policy",
                    description: 'Read the Privacy Policy for QuestNest, the family chore and rewards app.',
                    images: [
                        {
                            url: 'https://www.rezpoint.xyz/projects/questnestLogo.png',
                            width: 500,
                            height: 500,
                            alt: 'QuestNest App Icon',
                            type: 'image/png'
                        }
                    ],
                    siteName: 'RezPoint'
                }}
            />

            <div className="mx-auto w-full max-w-5xl px-6">
                <div className="rounded-2xl border border-custom-black/10 dark:border-artic-blue/15 bg-white/70 dark:bg-custom-black backdrop-blur-md shadow-sm px-6 sm:px-10 py-8">
                    <h1 className="text-4xl sm:text-5xl font-headings font-semibold tracking-tight text-center">QuestNest Privacy Policy</h1>
                    <p className="mt-2 text-sm opacity-70 text-center font-dText">(Previously ChoreQuest)</p>
                    <p className="mt-3 text-sm opacity-80 text-center font-dText">Last Updated: December 3, 2026</p>

                    <div className="mt-8 space-y-7 text-base leading-relaxed font-dText">
                        <p>QuestNest (formerly ChoreQuest) is a family chore and rewards app published by <strong>RezPoint Inc.</strong>, Ontario, Canada (&quot;RezPoint&quot;, &quot;we&quot;, &quot;us&quot;). This policy explains what personal information QuestNest collects, why, who it is shared with, and the choices you have.</p>
                        <p>QuestNest is designed for families. A parent or guardian sets up the family, and children join only with an invite code created by that parent or guardian.</p>
                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">1. Information we collect</h2>
                            <h3 className="text-lg font-headings font-semibold">Account information</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>When you sign in with Apple or Google, we receive a unique account identifier and, if you allow it, your name and email address. If you use Apple&apos;s &quot;Hide My Email&quot;, we receive a relay address instead.</li>
                                <li>The display name you choose in the app.</li>
                            </ul>
                            <h3 className="text-lg font-headings font-semibold">Family and app content</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Your role (parent or kid), the family you belong to, and your profile colour.</li>
                                <li>Chores, rewards, due dates, chore submissions, approvals and rejections, review notes, and the family&apos;s history of these activities.</li>
                                <li>Kids&apos; stars, lifetime stars and daily login streaks.</li>
                            </ul>
                            <h3 className="text-lg font-headings font-semibold">Photos</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>When a kid submits a chore, they may take or choose a photo as proof. The photo is uploaded and shown to the parents in that family when they review the submission.</li>
                                <li>We access your camera or photo library only when you choose to add a photo, and only with your permission.</li>
                            </ul>
                            <h3 className="text-lg font-headings font-semibold">Wallet and payment information (parents)</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Wallet balance, top-up amounts, and a ledger of wallet transactions.</li>
                                <li>Your Stripe customer ID and payment identifiers.</li>
                                <li><strong>Card details are entered into and stored by Stripe, not by us.</strong> When you add a card or top up, your display name and email address are passed to Stripe as billing details.</li>
                            </ul>
                            <h3 className="text-lg font-headings font-semibold">Gift card rewards</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Gift card brand and value, order status, and the gift card code, PIN or claim link, which we store so they can be shown in the app to the kid who earned them and to the family&apos;s parents.</li>
                            </ul>
                            <h3 className="text-lg font-headings font-semibold">Device information</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>A push notification token for your device, so we can send notifications such as new submissions or approvals. You can turn notifications off in iOS Settings at any time.</li>
                            </ul>
                            <h3 className="text-lg font-headings font-semibold">Messages you send us</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Feedback you submit in the app, linked to your account.</li>
                                <li>Emails you send us.</li>
                            </ul>
                            <h3 className="text-lg font-headings font-semibold">What we do not collect</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>We do not use analytics, advertising or tracking tools.</li>
                                <li>We do not track you across other apps or websites.</li>
                                <li>We do not collect your precise location, contacts, or date of birth.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">2. How we use information</h2>
                            <p>We use your information to:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li><strong>Run QuestNest:</strong> sign you in, keep your family&apos;s data in sync across devices, show chores, rewards and photos to the right family members, and send notifications.</li>
                                <li><strong>Process wallet top-ups and gift cards:</strong> process wallet top-ups through Stripe, keep wallet balances, and order and deliver gift cards.</li>
                                <li><strong>Run scheduled processes:</strong> handle recurring chores and overdue chores.</li>
                                <li><strong>Support you:</strong> respond to feedback and requests.</li>
                                <li><strong>Keep the service secure:</strong> protect QuestNest and our users, prevent fraud and abuse, and comply with legal obligations such as financial record-keeping.</li>
                            </ul>
                            <p>We do not sell personal information. We do not use it for advertising.</p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">3. Who can see your information</h2>
                            <h3 className="text-lg font-headings font-semibold">Within your family</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li><strong>Parents</strong> can see their family&apos;s chores, rewards, submissions (including photos), history, kids&apos; stars, and the gift cards delivered to the family&apos;s kids. Parents can also see the family wallet.</li>
                                <li><strong>Kids</strong> can see the family&apos;s chores and rewards, family members&apos; names and colours, and their own submissions and gift cards.</li>
                            </ul>
                            <p><strong>Service providers</strong> process information on our behalf, only as needed to run QuestNest:</p>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm border-collapse">
                                    <thead><tr><th className="border-b border-custom-black/20 dark:border-artic-blue/20 py-2 pr-4 font-semibold">Provider</th><th className="border-b border-custom-black/20 dark:border-artic-blue/20 py-2 pr-4 font-semibold">Purpose</th><th className="border-b border-custom-black/20 dark:border-artic-blue/20 py-2 pr-4 font-semibold">Information</th></tr></thead>
                                    <tbody>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Google Firebase (Google LLC)</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Sign-in, database, file storage, server functions</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">All app data described above</td></tr>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Apple (Sign in with Apple, Apple Push Notification service)</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Sign-in, notifications</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Account identifier, push token</td></tr>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Google (Google Sign-In)</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Sign-in</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Account identifier, name, email</td></tr>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Stripe</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Wallet top-ups and saved cards</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Name, email, payment details, amounts</td></tr>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Giftbit</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Ordering and fulfilling gift cards</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Gift card brand, value and order details</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <h3 className="text-lg font-headings font-semibold">Other disclosures</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>We may disclose information if required by law, to protect the rights, property or safety of our users or others, or as part of a sale or reorganization of our business, in which case this policy will continue to apply.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">4. Where your information is stored</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Our service providers may store and process information <strong>outside Canada, including in the United States</strong>.</li>
                                <li>That information may be accessible to courts, law enforcement and national security authorities in those countries.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">5. How long we keep information</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm border-collapse">
                                    <thead><tr><th className="border-b border-custom-black/20 dark:border-artic-blue/20 py-2 pr-4 font-semibold">Information</th><th className="border-b border-custom-black/20 dark:border-artic-blue/20 py-2 pr-4 font-semibold">Kept until</th></tr></thead>
                                    <tbody>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Account and profile</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">You delete your account</td></tr>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Family content (chores, rewards, submissions, history, photos)</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">The content, or the family or account it belongs to, is deleted</td></tr>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Wallet and transaction records</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">As long as required for tax, accounting and legal purposes (generally up to 6 years), even after account deletion</td></tr>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Gift card records</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">As long as needed to deliver and support the gift card, then with transaction records</td></tr>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Feedback</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">As long as needed to respond and improve QuestNest, up to 2 years</td></tr>
                                        <tr><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">Push tokens</td><td className="border-b border-custom-black/10 dark:border-artic-blue/10 py-2 pr-4 align-top">You sign out, delete your account, or the token stops working</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <p>Deleted information may remain in encrypted backups for a limited period before being overwritten.</p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">6. Your choices and rights</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li><strong>Delete your account in the app:</strong> Settings → Delete Account.
                                    <ul className="list-disc pl-6 space-y-1">
                                        <li>This deletes your profile and sign-in account and removes you from your family.</li>
                                        <li>If you are the last parent in a family, the family and its data are deleted, <strong>including any remaining wallet balance, which cannot be recovered or refunded.</strong></li>
                                        <li>If you signed in with Apple, we also revoke QuestNest&apos;s access to your Apple ID.</li>
                                    </ul>
                                </li>
                                <li><strong>Leave a family:</strong> Settings → Leave Family.</li>
                                <li><strong>Access and correction:</strong>
                                    <ul className="list-disc pl-6 space-y-1">
                                        <li>You can change your display name in the app.</li>
                                        <li>You may ask for a copy of the personal information we hold about you, or for corrections, by emailing us.</li>
                                    </ul>
                                </li>
                                <li><strong>Withdraw consent:</strong>
                                    <ul className="list-disc pl-6 space-y-1">
                                        <li>You can turn off notifications, camera and photo access in iOS Settings, or stop using QuestNest and delete your account.</li>
                                        <li>Some features, such as photo proof, won&apos;t work without the related permission.</li>
                                    </ul>
                                </li>
                                <li><strong>Complaints:</strong> contact us first. You may also contact the <strong>Office of the Privacy Commissioner of Canada</strong> (<a href="https://www.priv.gc.ca" className="underline">priv.gc.ca</a>).</li>
                            </ul>
                            <p>We will respond to requests within 30 days, and may need to verify your identity first.</p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">7. Children</h2>
                            <p>QuestNest is meant to be used by families, with a parent or guardian in charge.</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>A child can join a family only by entering an invite code that a parent or guardian created in the app. By creating a kid invite and sharing it, the parent or guardian consents to the child using QuestNest and to the collection and use of the child&apos;s information as described in this policy.</li>
                                <li>Children sign in with an Apple or Google account set up for them, for example through Apple Family Sharing or Google Family Link.</li>
                                <li>From children we collect only what the app needs: a display name, sign-in identifier and email (from Apple or Google), chore activity and stars, proof photos, and gift cards they earn. <strong>Children should not include their face or other identifying details in proof photos where it can be avoided.</strong></li>
                                <li>Parents can review their child&apos;s chores, photos and rewards in the app.</li>
                                <li>A parent can ask us to access, correct or delete their child&apos;s information by emailing us. A parent can also delete the child&apos;s data by having the child delete their account in Settings.</li>
                                <li>Only parents can add money or approve gift cards.</li>
                            </ul>
                            <p>If you believe a child is using QuestNest without a parent&apos;s or guardian&apos;s involvement, contact us and we will delete the account.</p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">8. Security</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Information is encrypted in transit.</li>
                                <li>Information is stored with our service providers, with access limited to members of your family.</li>
                                <li>No system is perfectly secure.</li>
                                <li>If a breach creates a real risk of significant harm, we will notify affected users and the Office of the Privacy Commissioner as required by law.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">9. Changes to this policy</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>We will post updates on this page and change the &quot;Last updated&quot; date.</li>
                                <li>If we make significant changes, for example adding advertising or analytics, we will tell you in the app before they take effect.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">10. Contact</h2>
                            <p>RezPoint Inc., Ontario, Canada<br />Privacy contact: <strong><a href="mailto:atinderpaulk@rezpoint.xyz" className="underline">atinderpaulk@rezpoint.xyz</a></strong></p>
                        </section>

                    </div>
                </div>
            </div>
        </div>
    );
}
