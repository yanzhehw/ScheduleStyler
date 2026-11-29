import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';

// Public, crawlable Privacy Policy and Terms of Service (also linked from the
// landing-page footer, as Google's OAuth brand verification requires).
const LAST_UPDATED = 'November 29, 2026';
const CONTACT_EMAIL = 'support@schedulestyler.com';
const SITE = 'https://schedulestyler.com';

function LegalLayout({ title, description, path, children }: { title: string; description: string; path: string; children: React.ReactNode }) {
  return <div className="min-h-screen bg-zinc-950 text-white">
    <Helmet>
      <title>{`${title} - Schedule Styler`}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={`${SITE}${path}`} />
    </Helmet>
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-zinc-400 transition-colors hover:text-white"><ArrowLeft className="h-4 w-4" />Back to Home</Link>
      <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
      <p className="mt-3 text-sm text-zinc-500">Last updated {LAST_UPDATED}</p>
      <div className="mt-10 space-y-10 text-[15px] leading-7 text-zinc-300 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_li]:mt-2 [&_p+p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
      <p className="mt-14 border-t border-white/10 pt-6 text-sm text-zinc-500">
        <Link to="/privacy">Privacy Policy</Link> · <Link to="/terms">Terms of Service</Link> · <Link to="/">ScheduleStyler home</Link>
      </p>
    </div>
  </div>;
}

export function PrivacyPage() {
  return <LegalLayout title="Privacy Policy" path="/privacy" description="How ScheduleStyler collects, uses and protects your information, including data received through Sign in with Google.">
    <section>
      <p>ScheduleStyler (“we”, “us”) is a web app at <a href={SITE}>schedulestyler.com</a> that turns a class timetable into a styled schedule image. This policy explains what information we collect, why, who processes it for us, and the choices you have. It applies to the website and its account features.</p>
    </section>

    <section>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Account information.</strong> When you create an account we store your email address, a securely hashed password (if you choose one), whether your email is confirmed, and sign-in timestamps. Accounts are managed with Supabase Auth.</li>
        <li><strong>Google sign-in (optional).</strong> If you continue with Google, Google shares your name, email address, profile picture and a Google account identifier with us. We use them only to create and sign in to your ScheduleStyler account.</li>
        <li><strong>GitHub account link (optional).</strong> If you link GitHub to claim the star reward, we receive your GitHub username, account identifier and public profile details. We use a temporary GitHub access token once to check whether you starred the ScheduleStyler repository; we do not store that token.</li>
        <li><strong>Rewards.</strong> Your invitation code, referral redemptions and credit balance.</li>
        <li><strong>Schedule screenshots.</strong> If you upload a timetable image for automatic extraction, it is sent to our server and on to an AI provider to read your classes (see below). We do not keep the image after the request. If you use your own Gemini API key, it is forwarded to Google for that request only and not stored.</li>
        <li><strong>Schedule drafts.</strong> The classes, colors and styles you edit are kept in your browser’s storage on your device. Exported images are created in your browser.</li>
        <li><strong>Usage and device information.</strong> Pages visited, interactions, approximate location derived from IP address, browser and device type, and performance measurements, collected through the analytics tools listed below. We also count image downloads in aggregate.</li>
        <li><strong>Emails.</strong> Account emails (confirmation, password reset, security notices) and their delivery status.</li>
      </ul>
    </section>

    <section>
      <h2>How we use information</h2>
      <ul>
        <li>To create your account, sign you in, keep it secure and send account emails you request or need.</li>
        <li>To extract classes from a timetable you upload and to provide the editing and export features.</li>
        <li>To run invitation and GitHub-star rewards and prevent abuse of them.</li>
        <li>To understand how the site is used, fix problems and improve performance.</li>
        <li>To measure the effectiveness of our advertising (Google tag).</li>
      </ul>
      <p>We do not sell your personal information, and we do not use your schedule images to train AI models.</p>
    </section>

    <section>
      <h2>Google user data</h2>
      <p>When you sign in with Google we request only basic profile scopes (your name, email address and profile picture). This information is used solely to create, identify and sign in to your ScheduleStyler account and to display your account details to you. It is not shared with third parties except the service providers that host our authentication and infrastructure, not used for advertising, not sold, and not used to develop or train AI or machine-learning models. Humans do not read it except with your permission, to investigate abuse or security issues, or where required by law.</p>
      <p>ScheduleStyler’s use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
      <p>You can remove ScheduleStyler’s access at any time from your Google Account’s <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">third-party connections</a> page.</p>
    </section>

    <section>
      <h2>Service providers</h2>
      <p>We share information only with providers that process it on our behalf:</p>
      <ul>
        <li><strong>Supabase</strong>: account authentication and database.</li>
        <li><strong>Vercel</strong>: website and API hosting, plus Vercel Web Analytics and Speed Insights.</li>
        <li><strong>Anthropic and Google (Gemini)</strong>: AI models that read uploaded timetable screenshots.</li>
        <li><strong>Cloudflare R2</strong>: storage and delivery of background and example images.</li>
        <li><strong>Resend</strong>: delivery of account emails.</li>
        <li><strong>Contentsquare and PostHog</strong>: product analytics on the production site, which can include recordings of how pages are used.</li>
        <li><strong>Google</strong>: Google sign-in, and the Google tag for advertising measurement.</li>
        <li><strong>GitHub</strong>: optional account linking and star verification.</li>
      </ul>
      <p>We may also disclose information if required by law or to protect the rights, safety and security of our users and service.</p>
    </section>

    <section>
      <h2>Cookies and local storage</h2>
      <p>We use your browser’s storage to keep you signed in and to save your schedule draft. Our analytics and advertising tools (Contentsquare, PostHog and the Google tag) set cookies or similar identifiers to recognize repeat visits and measure campaigns. You can clear or block these in your browser settings; the site still works without analytics cookies, but signing in requires storage.</p>
    </section>

    <section>
      <h2>Retention and deletion</h2>
      <p>We keep account information while your account exists. To delete your account and its associated data, email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the address on the account. Records of completed rewards may be kept in a de-identified form to prevent abuse. Analytics data is kept according to our providers’ retention settings.</p>
    </section>

    <section>
      <h2>Your choices and rights</h2>
      <p>You can update your email or password from your account page, unlink providers through your Google or GitHub settings, and ask us to access, correct, export or delete your personal information. Depending on where you live, you may have additional rights under local law, including the right to complain to a data protection authority.</p>
    </section>

    <section>
      <h2>Security</h2>
      <p>Connections use HTTPS, passwords are hashed by our authentication provider, and server credentials are never sent to your browser. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.</p>
    </section>

    <section>
      <h2>Children</h2>
      <p>ScheduleStyler is intended for students aged 13 and older. We do not knowingly collect personal information from children under 13. If you believe a child has given us information, contact us and we will delete it.</p>
    </section>

    <section>
      <h2>Changes and contact</h2>
      <p>We will post changes to this policy on this page and update the date above. Questions or requests: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </section>
  </LegalLayout>;
}

export function TermsPage() {
  return <LegalLayout title="Terms of Service" path="/terms" description="The terms for using ScheduleStyler, the schedule maker that turns class timetables into styled images.">
    <section>
      <p>These terms govern your use of ScheduleStyler at <a href={SITE}>schedulestyler.com</a>. By creating an account or using the service, you agree to them. If you do not agree, please do not use ScheduleStyler.</p>
    </section>

    <section>
      <h2>The service</h2>
      <p>ScheduleStyler lets you upload or enter a class schedule, edit it, style it and export it as an image. Automatic extraction from screenshots uses AI models and can make mistakes; always check your schedule against your official timetable. Features may change, and the service may be unavailable from time to time.</p>
    </section>

    <section>
      <h2>Your account</h2>
      <ul>
        <li>You must be at least 13 years old, and old enough to agree to these terms where you live.</li>
        <li>Provide an email address you control and keep your password secure. You are responsible for activity on your account.</li>
        <li>One person per account. Do not create accounts to abuse invitations, referrals or other rewards.</li>
      </ul>
    </section>

    <section>
      <h2>Your content</h2>
      <p>You keep ownership of the schedules and images you upload or create. You give us permission to process them only as needed to provide the service, for example sending a screenshot to an AI provider to extract your classes. Only upload content you have the right to use, and do not upload other people’s personal information without permission.</p>
    </section>

    <section>
      <h2>Acceptable use</h2>
      <ul>
        <li>Do not misuse the service: no attempts to break security, overload our systems, scrape at scale, or access other users’ accounts or data.</li>
        <li>Do not use ScheduleStyler for anything unlawful, harmful or infringing.</li>
        <li>If you use your own AI provider API key, you are responsible for that provider’s terms and any charges.</li>
      </ul>
    </section>

    <section>
      <h2>Credits and rewards</h2>
      <p>Invitation, referral and GitHub-star credits have no cash value, cannot be sold or transferred, and are subject to the limits shown in your account. We may adjust or remove credits obtained through abuse or error.</p>
    </section>

    <section>
      <h2>Open source and third-party services</h2>
      <p>ScheduleStyler’s source code is published on <a href="https://github.com/yanzhehw/ScheduleStyler" target="_blank" rel="noopener noreferrer">GitHub</a> under its own license, which governs use of that code. Sign-in with Google or GitHub is also subject to those providers’ terms. Fonts, images and other assets remain subject to their own licenses.</p>
    </section>

    <section>
      <h2>Ending your use</h2>
      <p>You can stop using ScheduleStyler at any time and ask us to delete your account by emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We may suspend or close accounts that break these terms or put the service or other users at risk.</p>
    </section>

    <section>
      <h2>Disclaimers and liability</h2>
      <p>ScheduleStyler is provided “as is” and “as available”, without warranties of any kind, to the extent permitted by law. We are not responsible for missed classes or other consequences of inaccurate schedules. To the extent permitted by law, our total liability for any claim relating to the service is limited to the amount you paid us for it in the twelve months before the claim, or zero if the service was free.</p>
    </section>

    <section>
      <h2>Changes and contact</h2>
      <p>We may update these terms and will post the new version here with a new date. Continued use after an update means you accept it. Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Our <Link to="/privacy">Privacy Policy</Link> explains how we handle your information.</p>
    </section>
  </LegalLayout>;
}
