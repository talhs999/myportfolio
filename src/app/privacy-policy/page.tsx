import Link from 'next/link';
import Footer from '../../components/Footer';
import { CONTACT_INFO } from '../../data/portfolio';

export const metadata = {
  title: 'Privacy Policy | Talha Khan',
  description: 'Privacy Policy for Muhammad Talha Khan portfolio and digital services.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f9f1e7] text-[#090909] flex flex-col justify-between">
      <main className="max-w-4xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-24">
        <Link href="/" className="text-xs font-extrabold uppercase tracking-wider text-[#e80000] hover:underline">
          ← Back to Home
        </Link>
        <h1 className="font-barabara text-4xl sm:text-6xl text-[#090909] mt-4 mb-2">
          PRIVACY POLICY
        </h1>
        <p className="text-xs font-bold uppercase tracking-wider text-[#716b64] mb-10">
          Last updated: December 2026
        </p>

        <div className="space-y-8 text-[#49453f] text-sm sm:text-base leading-relaxed border border-[#090909]/15 bg-[#efe4d5] p-6 sm:p-10">
          <section>
            <h2 className="font-barabara text-xl text-[#090909] mb-2">1. INFORMATION WE COLLECT</h2>
            <p>
              When you submit a project inquiry on this portfolio or contact Muhammad Talha Khan / Luma Softs via WhatsApp or external links, we only receive the contact details and project information you voluntarily provide.
            </p>
          </section>

          <section>
            <h2 className="font-barabara text-xl text-[#090909] mb-2">2. HOW WE USE YOUR INFORMATION</h2>
            <p>
              Your information is used solely to respond to your inquiries, prepare project proposals, deliver web development / AI automation / design services, and communicate project updates. We never sell or rent your data.
            </p>
          </section>

          <section>
            <h2 className="font-barabara text-xl text-[#090909] mb-2">3. THIRD-PARTY SERVICES</h2>
            <p>
              This website links to WhatsApp, LinkedIn, GitHub, and{' '}
              <a href={CONTACT_INFO.agencyUrl} target="_blank" rel="noreferrer" className="text-[#e80000] underline">
                lumasofts.com
              </a>
              . When you interact with those external platforms, their respective privacy policies apply.
            </p>
          </section>

          <section>
            <h2 className="font-barabara text-xl text-[#090909] mb-2">4. CONTACT</h2>
            <p>
              For any data inquiries, contact us directly on WhatsApp at{' '}
              <strong className="text-[#090909]">{CONTACT_INFO.whatsappPrimary.display}</strong> or{' '}
              <strong className="text-[#090909]">{CONTACT_INFO.whatsappSecondary.display}</strong>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
