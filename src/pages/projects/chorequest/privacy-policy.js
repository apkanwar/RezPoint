import { NextSeo } from "next-seo";
import Link from "next/link";

export default function ChoreQuestPP() {
    return (
        <div className="min-h-screen bg-artic-blue dark:bg-midnight-black text-custom-black dark:text-artic-blue flex flex-col gap-10 py-32">
            <NextSeo
                title="RezPoint | QuestNest Privacy Policy"
                description='Read the Privacy Policy for QuestNest. Beta available on the iOS App Store.'
                canonical='https://www.rezpoint.xyz/projects/chorequest/privacy-policy'
                openGraph={{
                    url: 'https://www.rezpoint.xyz/projects/chorequest/privacy-policy',
                    title: "RezPoint | QuestNest Privacy Policy",
                    description: 'Read the Privacy Policy for QuestNest. Beta available on the iOS App Store.',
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

            {/* Privacy Policy */}
            
            <div className="mx-auto w-full max-w-5xl px-6">
                <div className="rounded-2xl border border-custom-black/10 dark:border-artic-blue/15 bg-white/70 dark:bg-custom-black backdrop-blur-md shadow-sm px-6 sm:px-10 py-8">
                    <h1 className="text-4xl sm:text-5xl font-headings font-semibold tracking-tight text-center">QuestNest Privacy Policy</h1>
                    <p className="mt-2 text-sm opacity-70 text-center font-dText">(Previously ChoreQuest)</p>
                    <p className="mt-3 text-sm opacity-80 text-center font-dText">Last Updated: Mar 20, 2026</p>

                    <div className="mt-8 space-y-7 text-base leading-relaxed font-dText">
                        <p>
                            QuestNest (public app name; app bundle name &quot;ChoreQuest&quot;) (&quot;we&quot;, &quot;our&quot;, &quot;the app&quot;) respects your privacy and is committed to protecting personal information.
                        </p>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Information We Collect</h2>
                            <p>QuestNest may collect the following information:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Account information (such as name and email) when you sign in using Sign in with Apple or Google</li>
                                <li>App data you create in the app (for example, chores, rewards, and family setup details)</li>
                                <li>Wallet and transaction data related to family wallet funding and e-gift card purchases (for example, wallet balances, funding amounts, and gift card order details)</li>
                                <li>App usage and diagnostics data to improve performance and reliability</li>
                            </ul>
                            <p>
                                Payment information used to fund a family wallet is processed by Stripe. We do not store your payment information on our systems.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">How We Use Information</h2>
                            <p>We use information to:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Authenticate users and provide core app functionality</li>
                                <li>Save and sync your app content (if sync is enabled)</li>
                                <li>Process family wallet funding, maintain wallet balances, and fulfill and display e-gift cards in the app</li>
                                <li>Improve app performance, fix bugs, and prevent abuse</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Third-Party Services</h2>
                            <p>QuestNest may use third-party services to operate the app, such as:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Firebase (authentication, database, analytics/diagnostics)</li>
                                <li>Apple Sign In</li>
                                <li>Google Sign In</li>
                                <li>Stripe (payment processing for family wallet funding)</li>
                                <li>Giftbit (e-gift card fulfillment)</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Payments and Gift Cards</h2>
                            <p>
                                QuestNest allows users to fund family wallets and use those wallet balances to purchase e-gift cards.
                            </p>
                            <p>
                                Payment information is handled by Stripe and is not stored by us. Giftbit is used as our gift card provider, and Giftbit does not store your payment information or personal information for our app.
                            </p>
                            <p>
                                E-gift cards are delivered to the user within the QuestNest app rather than being sent to an external email address or phone number through Giftbit.
                            </p>
                            <p>
                                If a family is deleted, any remaining funds in that family wallet will be lost.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Future Advertising</h2>
                            <p>
                                In future versions, QuestNest may display advertisements or promotional content. If we add third-party advertising (for example, an ad network), that provider may collect information such as device identifiers, approximate location, and ad interaction data to show and measure ads.
                            </p>
                            <p>
                                If advertising is added, we will update this policy as needed to reflect the specific providers used. If required, we will request permission through Apple’s App Tracking Transparency (ATT) prompt before tracking across apps and websites.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Sharing</h2>
                            <p>
                                We do not sell your personal information. We share information only with service providers used to operate the app (such as the services listed above) and only as necessary to provide the app, including processing family wallet funding through Stripe and issuing e-gift cards through Giftbit for in-app delivery.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Storage and Security</h2>
                            <p>
                                We take reasonable measures to protect information using industry-standard safeguards. Payment information is processed by Stripe and is not stored on our systems. No method of transmission or storage is 100% secure.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Children’s Privacy</h2>
                            <p>
                                QuestNest is intended for family use. We do not knowingly collect personal information from children without parental involvement. Parents/guardians are responsible for the accounts, wallet activity, gift card purchases, and data created for children.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Your Choices</h2>
                            <p>
                                You can request deletion of your account and associated data by contacting us at the email below.
                            </p>
                            <p>
                                Please note that deleting a family will remove its wallet and any remaining family wallet funds will be lost.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Changes to This Policy</h2>
                            <p>
                                We may update this policy from time to time. The latest version will be posted on this page.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Contact</h2>
                            <p>
                                Email:{" "}
                                <Link className="underline underline-offset-4 hover:text-eazy-main-100 text" href="mailto:atinderpaulk@rezpoint.xyz">
                                    atinderpaulk@rezpoint.xyz
                                </Link>
                            </p>
                            <p>QuestNest is published by RezPoint Inc., Ontario, Canada.</p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}
