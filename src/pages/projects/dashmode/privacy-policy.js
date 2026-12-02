import { NextSeo } from "next-seo";
import Link from "next/link";

export default function DashModePP() {
    return (
        <div className="min-h-screen bg-artic-blue dark:bg-midnight-black text-custom-black dark:text-artic-blue flex flex-col gap-10 py-32">
            <NextSeo
                title="RezPoint | DashMode Privacy Policy"
                description="Read the Privacy Policy for DashMode, an iOS car dashboard app for Apple Music."
                canonical="https://www.rezpoint.xyz/projects/dashmode/privacy-policy"
                openGraph={{
                    url: "https://www.rezpoint.xyz/projects/dashmode/privacy-policy",
                    title: "RezPoint | DashMode Privacy Policy",
                    description:
                        "Read the Privacy Policy for DashMode, an iOS car dashboard app for Apple Music.",
                    images: [
                        {
                            url: "https://www.rezpoint.xyz/projects/dashmodeLogo.png",
                            width: 1024,
                            height: 1024,
                            alt: "DashMode App Icon",
                            type: "image/png"
                        }
                    ],
                    siteName: "RezPoint"
                }}
            />

            {/* Privacy Policy */}
            <div className="mx-auto w-full max-w-5xl px-6">
                <div className="rounded-2xl border border-custom-black/10 dark:border-artic-blue/15 bg-white/70 dark:bg-custom-black backdrop-blur-md shadow-sm px-6 sm:px-10 py-8">
                    <h1 className="text-4xl sm:text-5xl font-headings font-semibold tracking-tight text-center">DashMode Privacy Policy</h1>
                    <p className="mt-3 text-sm opacity-80 text-center font-dText">Last Updated: Sep 6, 2026</p>

                    <div className="mt-8 space-y-7 text-base leading-relaxed font-dText">
                        <p>
                            DashMode (&quot;we&quot;, &quot;our&quot;, &quot;the app&quot;) turns your iPhone or iPad into a landscape car dashboard for Apple Music, with library browsing, voice search, and synced lyrics. DashMode has no accounts, no sign-in, and no servers of our own. Your music and your preferences stay on your device.
                        </p>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Information We Collect</h2>
                            <p>
                                DashMode does not collect personal information. There is no account to create, nothing is uploaded to RezPoint, and the app contains no analytics, advertising, or tracking software.
                            </p>
                            <p>The only information DashMode stores is kept on your device:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Lyric sheets for songs you have played, cached as files in the app&apos;s own temporary storage</li>
                                <li>Your app preferences, including theme, lyrics display and text size, playlist sort order, and whether the screen stays awake</li>
                            </ul>
                            <p>
                                DashMode does not collect your name, email address, phone number, contacts, or location, and it does not create or use any advertising or device identifier.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Apple Music and Your Library</h2>
                            <p>
                                With your permission, DashMode uses Apple&apos;s MusicKit framework to read your Apple Music library and play music. This includes your songs, playlists, albums, and artists, results from searching the Apple Music catalog, and the current playback state needed to display what is playing.
                            </p>
                            <p>
                                Playback requires an active Apple Music subscription. DashMode reads your library only to display and play it; it does not add, edit, remove, or otherwise modify anything in your library, and it does not copy your library to any server.
                            </p>
                            <p>
                                Your use of Apple Music is governed by Apple&apos;s own privacy policy.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Microphone and Voice Search</h2>
                            <p>
                                Typing while driving is unsafe, so DashMode lets you search by voice. The microphone is used only while you have started dictation, and listening stops as soon as you finish speaking or tap the button again.
                            </p>
                            <p>
                                Speech is converted to text using Apple&apos;s Speech Recognition framework, which may process audio on Apple&apos;s servers and is governed by Apple&apos;s privacy policy. DashMode uses the resulting text to fill the search field and then discards it. The app does not save recordings, does not write audio to disk, and does not transmit audio or transcripts to RezPoint or any other third party.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Lyrics</h2>
                            <p>
                                Apple does not provide a lyrics API, so DashMode requests lyrics from LRCLIB (lrclib.net), a free community lyrics database. This is the only request DashMode makes to a service outside of Apple.
                            </p>
                            <p>
                                To find the right lyric sheet, the app sends only information about the track itself: the track title, artist name, album name, and duration, along with a header identifying the request as coming from DashMode and its version number. No account, user identifier, device identifier, or other personal information is sent, and LRCLIB is not told who is listening.
                            </p>
                            <p>
                                Lyrics that are found are cached on your device so replaying a song works instantly and without a network connection, which matters in a car where connectivity comes and goes.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">How We Use Information</h2>
                            <p>Information is used only to run the app on your device, specifically to:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Play music and manage the playback queue</li>
                                <li>Browse and search your library and the Apple Music catalog</li>
                                <li>Fill the search field from your voice instead of the keyboard</li>
                                <li>Find and display synced lyrics for the current song</li>
                                <li>Remember your theme, lyrics, and sorting preferences between launches</li>
                                <li>Keep the display awake while the device is docked on a dash mount</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Third-Party Services</h2>
                            <p>DashMode relies on the following services to operate:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Apple Music and MusicKit, which provide your library, catalog search, and music playback</li>
                                <li>Apple Speech Recognition, which converts your speech to text for voice search</li>
                                <li>LRCLIB, which supplies lyrics for the song that is playing</li>
                            </ul>
                            <p>
                                Each of these services is governed by its own privacy policy. DashMode does not use any analytics, advertising, crash reporting, or attribution service.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Sharing</h2>
                            <p>
                                We do not sell your information, and we have no servers that receive it. Nothing is shared beyond the services described above, and nothing is used for advertising, marketing, tracking, profiling, or data mining.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Storage and Security</h2>
                            <p>
                                Cached lyrics and your preferences are stored inside DashMode&apos;s own sandboxed container on your device, protected by the standard iOS app sandbox and device security such as your passcode and encryption.
                            </p>
                            <p>
                                The lyrics request to LRCLIB is sent over an encrypted HTTPS connection. However, no method of electronic transmission or storage is completely secure.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Data Retention and Deletion</h2>
                            <p>
                                Cached lyrics are kept in the app&apos;s temporary storage, which iOS may clear on its own when the device needs space. Your preferences are kept until you change them.
                            </p>
                            <p>
                                Deleting DashMode from your device removes all cached lyrics and preferences it created. Because the app has no account and no backend, there is nothing stored on a server for us to delete.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Your Choices</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>You choose whether to grant Media &amp; Apple Music, Microphone, and Speech Recognition access when the app asks</li>
                                <li>You can review or revoke any of these permissions at any time in iOS Settings</li>
                                <li>Declining or revoking Apple Music access means DashMode cannot browse or play your music</li>
                                <li>Declining or revoking Microphone or Speech Recognition access disables voice search only; the rest of the app continues to work and you can still search by typing</li>
                                <li>You can delete the app to remove every file and preference it stores on your device</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="text-2xl font-headings font-semibold">Children&apos;s Privacy</h2>
                            <p>
                                DashMode is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided information to the app, contact us so we can take appropriate action.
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
                            <p>DashMode is published by RezPoint Inc., Ontario, Canada.</p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}
