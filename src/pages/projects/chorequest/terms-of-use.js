import { NextSeo } from "next-seo";
import Link from "next/link";

export default function ChoreQuestTerms() {
    return (
        <div className="min-h-screen bg-artic-blue dark:bg-midnight-black text-custom-black dark:text-artic-blue flex flex-col gap-10 py-32">
            <NextSeo
                title="RezPoint | QuestNest Terms of Use"
                description='Read the Terms of Use for QuestNest, including Family Wallet and gift card terms.'
                canonical='https://www.rezpoint.xyz/projects/chorequest/terms-of-use'
                openGraph={{
                    url: 'https://www.rezpoint.xyz/projects/chorequest/terms-of-use',
                    title: "RezPoint | QuestNest Terms of Use",
                    description: 'Read the Terms of Use for QuestNest, including Family Wallet and gift card terms.',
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
                    <h1 className="text-4xl sm:text-5xl font-headings font-semibold tracking-tight text-center">QuestNest Terms of Use</h1>
                    <p className="mt-2 text-sm opacity-70 text-center font-dText">(Previously ChoreQuest)</p>
                    <p className="mt-3 text-sm opacity-80 text-center font-dText">Last Updated: December 3, 2026</p>

                    <div className="mt-8 space-y-7 text-base leading-relaxed font-dText">
                        <p>These Terms are an agreement between you and <strong>RezPoint Inc.</strong>, Ontario, Canada (&quot;RezPoint&quot;, &quot;we&quot;, &quot;us&quot;). They govern your use of the QuestNest app (formerly ChoreQuest).</p>
                        <p>By using QuestNest you agree to these Terms and acknowledge our <Link href="/projects/chorequest/privacy-policy" className="underline">Privacy Policy</Link>. If you do not agree, do not use QuestNest.</p>
                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">1. Who can use QuestNest</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li><strong>Parents and guardians</strong> must be at least the age of majority where they live. They are responsible for their family in QuestNest.</li>
                                <li><strong>Children</strong> may use QuestNest only after joining a family with an invite code created by their parent or guardian, and only with that parent&apos;s or guardian&apos;s permission.</li>
                                <li>By inviting a child, the parent or guardian:
                                    <ul className="list-disc pl-6 space-y-1">
                                        <li>agrees to these Terms on the child&apos;s behalf;</li>
                                        <li>is responsible for the child&apos;s use of QuestNest.</li>
                                    </ul>
                                </li>
                                <li>Only parents and guardians may start a family, add money to the family wallet, or approve gift card rewards.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">2. Your account</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>You sign in with Apple or Google.</li>
                                <li>Keep access to your account secure. You are responsible for activity on your account.</li>
                                <li>You can delete your account at any time in Settings → Delete Account.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">3. Families</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>A family is created by a parent or guardian, who can invite other parents and kids.</li>
                                <li>Parents can create and change chores and rewards, review submissions, and remove members.</li>
                                <li>If the last parent leaves the family or deletes their account, <strong>the family and all of its data are deleted, including any family wallet balance</strong> (see section 5).</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">4. Stars and rewards</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Stars are a points system for tracking chores within your family. <strong>Stars have no cash value.</strong> They cannot be sold, transferred outside the family, or exchanged for money.</li>
                                <li>Parents decide which rewards are available and approve or reject submissions and redemptions.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">5. Family Wallet</h2>
                            <p>The Family Wallet lets parents prepay funds that are used to buy gift card rewards for their kids in QuestNest.</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li><strong>Currency and payment:</strong> Wallet amounts are in Canadian dollars. Top-ups are paid by card and processed by Stripe. The minimum top-up is shown in the app before you pay.</li>
                                <li><strong>Use of funds:</strong> Wallet funds can only be used to buy gift card rewards in QuestNest. Wallet funds:
                                    <ul className="list-disc pl-6 space-y-1">
                                        <li>are not a bank account or deposit;</li>
                                        <li>do not earn interest;</li>
                                        <li>cannot be withdrawn, cashed out, or transferred to another family or person.</li>
                                    </ul>
                                </li>
                                <li><strong>No refunds:</strong> <strong>All wallet top-ups are final and non-refundable.</strong> This doesn&apos;t limit any right you have that cannot be excluded under applicable consumer protection law, for example where a charge was not authorized by you or the service was not provided.</li>
                                <li><strong>Family deletion:</strong> If the family is deleted, including when the last parent leaves or deletes their account, <strong>any remaining wallet balance is forfeited and cannot be recovered or refunded.</strong> Use or spend your balance before deleting the family.</li>
                                <li><strong>Errors:</strong> If you believe a top-up was charged incorrectly or more than once, contact us within 60 days and we will investigate. Correcting a verified error is not a refund under this section.</li>
                                <li><strong>Chargebacks:</strong> If you dispute a top-up with your card issuer, we may suspend the wallet while the dispute is reviewed and reverse any wallet credit for the disputed amount.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">6. Gift cards</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li><strong>Supplier:</strong> Gift cards are digital gift cards for third-party brands. They are supplied through our gift card provider, Giftbit.</li>
                                <li><strong>Price and fee:</strong> A gift card costs its face value <strong>plus a service fee</strong> ($0.30 + 10% of the face value at the time of writing). The total is shown in the app before a parent approves the reward, and is deducted from the Family Wallet.</li>
                                <li><strong>Final sale:</strong> Once a gift card has been ordered, it is final. It cannot be cancelled, refunded, returned to the wallet, or exchanged for cash.</li>
                                <li><strong>Delivery:</strong> Gift card codes, PINs or claim links are shown in the app. Treat them like cash. We are not responsible for codes that are lost, shared, or used by someone else after they are delivered.</li>
                                <li><strong>Brand terms:</strong> Gift cards are issued by the brand, not by RezPoint, and are subject to the brand&apos;s own terms, including any restrictions on use.</li>
                                <li><strong>Availability:</strong> We may change the brands, amounts and fees offered at any time. The terms in effect when an order is placed apply to it.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">7. Your content</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>You keep ownership of what you add to QuestNest, such as chore names, notes and photos.</li>
                                <li>You give us a limited licence to store, process and display that content only to provide QuestNest to you and your family.</li>
                                <li>Don&apos;t upload content that is unlawful, harmful, or that you don&apos;t have the right to share.</li>
                                <li>Proof photos should show the completed chore. Avoid including people&apos;s faces or personal details where you can.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">8. Acceptable use</h2>
                            <p>You agree not to:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>misuse QuestNest, or try to access other families&apos; data;</li>
                                <li>interfere with the service, or reverse-engineer it except where the law allows;</li>
                                <li>use QuestNest for unlawful purposes or to harm anyone;</li>
                                <li>use payment methods you&apos;re not authorized to use.</li>
                            </ul>
                            <p>We may suspend or close accounts that break these Terms.</p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">9. Third-party services</h2>
                            <p>QuestNest relies on third parties, including Apple, Google, Stripe and Giftbit. Your use of their services may be subject to their terms. We are not responsible for third-party services.</p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">10. Changes and availability</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>We may update QuestNest, add or remove features, or stop offering it.</li>
                                <li>If we stop offering QuestNest, we will give reasonable notice and explain how any remaining wallet balance will be handled.</li>
                                <li>We may update these Terms. If the changes are material, we will tell you in the app. Continuing to use QuestNest after changes take effect means you accept them.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">11. Disclaimers</h2>
                            <p>QuestNest is provided &quot;as is&quot; and &quot;as available&quot;. To the extent permitted by law, we make no warranties about QuestNest, including that it will be uninterrupted or error-free.</p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">12. Limitation of liability</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>To the extent permitted by law, RezPoint is not liable for indirect, incidental, special or consequential damages.</li>
                                <li>Our total liability for any claim relating to QuestNest is limited to the greater of:
                                    <ul className="list-disc pl-6 space-y-1">
                                        <li>the amount you paid us in the 12 months before the claim; or</li>
                                        <li>CAD $50.</li>
                                    </ul>
                                </li>
                                <li>Nothing in these Terms limits liability that cannot be limited by law.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">13. Governing law</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>These Terms are governed by the laws of Ontario and the federal laws of Canada that apply there.</li>
                                <li>Courts in Ontario have jurisdiction, unless consumer protection law where you live gives you the right to bring a claim there.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">14. Apple App Store terms</h2>
                            <p>If you downloaded QuestNest from the Apple App Store:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li><strong>Parties:</strong> These Terms are between you and RezPoint only, not Apple. RezPoint, not Apple, is responsible for QuestNest and its content.</li>
                                <li><strong>Licence:</strong> Your licence to use QuestNest is limited to Apple-branded devices you own or control, as permitted by the App Store&apos;s Usage Rules.</li>
                                <li><strong>Support and maintenance:</strong> Apple has no obligation to provide maintenance or support for QuestNest.</li>
                                <li><strong>Warranty:</strong> If QuestNest fails to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price of the app, if any. To the maximum extent permitted by law, Apple has no other warranty obligation for QuestNest.</li>
                                <li><strong>Claims:</strong> RezPoint, not Apple, is responsible for any claims relating to QuestNest or your use of it, including product liability, legal or regulatory compliance, consumer protection, and intellectual property infringement claims.</li>
                                <li><strong>Compliance:</strong> You confirm that you are not located in a country subject to a Canadian or U.S. embargo, and are not on any government list of prohibited or restricted parties.</li>
                                <li><strong>Third-party beneficiary:</strong> Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-headings font-semibold">15. Contact</h2>
                            <p>RezPoint Inc., Ontario, Canada<br /><strong><a href="mailto:atinderpaulk@rezpoint.xyz" className="underline">atinderpaulk@rezpoint.xyz</a></strong></p>
                        </section>

                    </div>
                </div>
            </div>
        </div>
    );
}
