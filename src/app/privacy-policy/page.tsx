import Link from 'next/link';
import Footer from '../../components/Footer';
import { CONTACT_INFO } from '../../data/portfolio';

export const metadata = {
  title: 'Privacy Policy | Talha Khan',
  description: 'Privacy Policy for Muhammad Talha Khan portfolio and digital services.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-[#f8fafc] pt-28 flex flex-col justify-between">
      <main className="max-w-4xl mx-auto w-full px-5 sm:px-8 pb-20">
        <Link href="/" className="text-xs font-semibold text-[#38bdf8] hover:underline">
          ← Back to Home
        </Link>
        <h1 className="text-3xl sm:text-5xl font-black text-white mt-4 mb-3">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#94a3b8] mb-10">
          Last updated: December 2026
        </p>

        <div className="space-y-8 text-[#cbd5e1] text-sm sm:text-base leading-relaxed card-cyan-border rounded-2xl p-6 sm:p-10">
          <section>
            <h2 className="text-lg font-bold text-white mb-2">1. Information We Collect</h2>
            <p>
              When you submit a project inquiry on this portfolio or contact Muhammad Talha Khan / Luma Softs via WhatsApp or external links, we only receive the contact details and project information you voluntarily provide (such as your name, email address, phone number, and project scope).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">2. How We Use Your Information</h2>
            <p>
              Your information is used solely to respond to your inquiries, prepare project proposals, deliver web development / AI automation / design services, and communicate project updates. We never sell, rent, or trade your personal data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">3. Third-Party Services</h2>
            <p>
              This website includes direct links to WhatsApp, LinkedIn, GitHub, and{' '}
              <a href={CONTACT_INFO.agencyUrl} target="_blank" rel="noreferrer" className="text-[#38bdf8] underline">
                lumasofts.com
              </a>
              . When you interact with those external platforms, their respective privacy policies apply.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">4. Data Security &amp; Contact</h2>
            <p>
              If you would like any previously shared project data updated or deleted, please contact us directly on WhatsApp at{' '}
              <strong className="text-white">{CONTACT_INFO.whatsappPrimary.display}</strong> or{' '}
              <strong className="text-white">{CONTACT_INFO.whatsappSecondary.display}</strong>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
