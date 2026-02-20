import RoundedButton from "@/components/buttons/roundedButton";
import { NextSeo } from "next-seo";

export default function UltimateWatchlistPP() {
    return (
        <div className="min-h-screen bg-artic-blue dark:bg-midnight-black text-custom-black dark:text-artic-blue flex flex-col gap-10 py-12">
            <NextSeo
                title="RezPoint UI | Ultimate Watchlist Privacy Policy"
                description="Read the Privacy Policy for Ultimate Watchlist — track TV shows, movies, and anime across iOS and macOS."
                canonical="https://www.rezpoint.xyz/projects/ultimate-watchlist/privacy-policy"
                openGraph={{
                    url: "https://www.rezpoint.xyz/projects/ultimate-watchlist/privacy-policy",
                    title: "RezPoint UI | Ultimate Watchlist Privacy Policy",
                    description:
                        "Read the Privacy Policy for Ultimate Watchlist — track TV shows, movies, and anime across iOS and macOS.",
                    images: [
                        {
                            url: '/rezpointLogo-light.png',
                            width: 500,
                            height: 500,
                            alt: 'RezPoint Banner Light',
                            type: 'image/png'
                        }
                    ],
                    siteName: 'RezPoint UI'
                }}
            />

            {/* Privacy Policy */}
            
            <div className="mx-auto w-full max-w-5xl px-6">
                <div className="rounded-2xl border border-custom-black/10 dark:border-artic-blue/15 bg-white/70 dark:bg-custom-black backdrop-blur-md shadow-sm px-6 sm:px-10 py-8">
                    <h1 className="text-4xl sm:text-5xl font-headings font-semibold tracking-tight text-center">Ultimate Watchlist Privacy Policy</h1>
                    <p className="mt-3 text-sm opacity-80 text-center font-dText">Last Updated: Feb 20, 2026</p>

                    <div className="mt-8 space-y-7 text-base leading-relaxed font-dText">
                        <p>
                            Ultimate Watchlist ("we", "our", "the app") is designed to work without creating accounts and without collecting personal data. By default, your watchlist and library are stored locally on your device. When you use the app while signed in to iCloud, it automatically syncs your library and watch progress to your personal iCloud account to keep data consistent across your devices; we do not receive or access this data.
                        </p>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">What Ultimate Watchlist Does</h2>
                            <p>
                                Ultimate Watchlist helps you track and organize your TV shows, movies, and anime. You can search titles, add them to your library, and manage your watch progress.
                            </p>
                            <p>
                                On macOS only, you may optionally link a local folder for a library item. When linked, the app can display the files/episodes found in that folder and can open selected files in an external video player.
                            </p>
                            <p>
                                On iOS and macOS, when you are signed in to iCloud and have iCloud Drive enabled for Ultimate Watchlist, the app automatically syncs your library and watch progress across devices that use the same Apple ID.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Information We Collect</h2>
                            <p>Ultimate Watchlist does not collect personal information.</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Your library and watchlist are stored locally on your device (not uploaded to our servers).</li>
                                <li>Search queries you enter are sent to third-party content APIs to return results (see below).</li>
                                <li>
                                    macOS only (optional): if you link a local folder, the app stores the folder reference/path locally so it can list local files and open them in an external player.
                                </li>
                                <li>
                                    CloudKit sync (automatic when iCloud is available): your library items and watch progress are stored in your personal iCloud account’s private database. Apple, as the CloudKit provider, may receive device and account metadata needed to operate iCloud; we do not receive your Apple ID, name, or library contents.
                                </li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">How We Use Information</h2>
                            <p>We use information only to provide app functionality:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Perform searches and display title information returned from third-party content APIs.</li>
                                <li>Maintain your local library, watchlist, and progress on your device.</li>
                                <li>On macOS, list local files from a folder you choose and open selected files in your external player.</li>
                                <li>Sync your library and watch progress between your devices when iCloud/CloudKit is available.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Third-Party Content APIs</h2>
                            <p>
                                Ultimate Watchlist fetches title metadata and search results from third-party APIs. When you search for a title, your search query and basic request information may be sent to these services to return results:
                            </p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>MyAnimeList API (anime metadata and search)</li>
                                <li>TVmaze API (TV show metadata and search)</li>
                                <li>OMDb API (movie and TV metadata)</li>
                            </ul>
                            <p>
                                These services are governed by their own privacy policies and terms. Ultimate Watchlist does not control how these providers process requests.
                            </p>
                            <p>
                                We do not send your name, email, or any account identifiers to these providers because the app does not use accounts.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Local Media on macOS</h2>
                            <p>
                                If you choose to link a local folder on macOS, Ultimate Watchlist uses standard system permissions to access the folder you select. The app reads file names and folder structure to display episodes/content and can open selected files in your chosen external player.
                            </p>
                            <p>
                                We do not upload, store, or transmit your local media files. Linking a folder is optional and can be removed at any time.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Sharing</h2>
                            <p>
                                Ultimate Watchlist does not sell your personal information. Aside from requests you initiate to the third-party content APIs when searching, we do not share personal data with third parties. When CloudKit sync runs, your data is stored within your personal iCloud account and processed by Apple subject to Apple’s privacy policy; we do not have access to that synced data.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Storage and Security</h2>
                            <p>
                                Your watchlist and library data are stored locally on your device. If you enable folder linking on macOS, the selected folder reference/path is stored locally. When CloudKit sync is available, your library and watch progress are also stored in your private iCloud database tied to your Apple ID. Apple encrypts iCloud data in transit and at rest; we do not operate a server-side database for your library.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Children’s Privacy</h2>
                            <p>
                                Ultimate Watchlist is not directed to children under 13. We do not knowingly collect personal information from children without parental consent.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Your Choices</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>You can edit or delete items from your library within the app.</li>
                                <li>On macOS, you can unlink any previously linked local folder at any time.</li>
                                <li>You can stop CloudKit sync by disabling iCloud Drive/CloudKit for Ultimate Watchlist in your device settings or by signing out of iCloud. You can delete synced data from iCloud via your device settings.</li>
                                <li>You can request support by contacting us at the email below.</li>
                            </ul>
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
                                <a className="underline underline-offset-4 hover:text-eazy-main-100" href="mailto:atinderpaulk@rezpoint.xyz">
                                    atinderpaulk@rezpoint.xyz
                                </a>
                            </p>
                        </section>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-5 left-5">
                <div className="rounded-full bg-white/70 dark:bg-custom-black/40 border border-custom-black/10 dark:border-artic-blue/15 backdrop-blur-md">
                    <RoundedButton page={"/projects"} value={"← All Projects"} />
                </div>
            </div>
        </div>
    )
}
