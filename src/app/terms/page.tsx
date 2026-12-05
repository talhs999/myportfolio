import Link from 'next/link';
import Footer from '../../components/Footer';
import { CONTACT_INFO } from '../../data/portfolio';

export const metadata = {
  title: 'Terms & Conditions | Talha Khan',
  description: 'Terms and Conditions for web development, design, and AI engineering services by Talha Khan.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-[#f8fafc] pt-28 flex flex-col justify-between">
      <main className="max-w-4xl mx-auto w-full px-5 sm:px-8 pb-20">
        <Link href="/" className="text-xs font-semibold text-[#38bdf8] hover:underline">
          ← Back to Home
        </Link>
        <h1 className="text-3xl sm:text-5xl font-black text-white mt-4 mb-3">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-[#94a3b8] mb-10">
          Last updated: December 2026
        </p>

        <div className="space-y-8 text-[#cbd5e1] text-sm sm:text-base leading-relaxed card-cyan-border rounded-2xl p-6 sm:p-10">
          <section>
            <h2 className="text-lg font-bold text-white mb-2">1. Scope of Services</h2>
            <p>
              All software development, WordPress, e-commerce, UI/UX design, and Agentic AI services provided by Muhammad Talha Khan or through{' '}
              <a href={CONTACT_INFO.agencyUrl} target="_blank" rel="noreferrer" className="text-[#38bdf8] underline">
                Luma Softs
              </a>{' '}
              are governed by the written proposal, timeline, and deliverables agreed upon prior to project kickoff.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">2. Intellectual Property</h2>
            <p>
              Upon full and final payment, all custom source code, UI designs, and project deliverables created specifically for the client transfer to the client, excluding open-source libraries or pre-existing agency frameworks.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">3. Revisions &amp; Milestones</h2>
            <p>
              Projects are delivered in agreed milestones. Reasonable design and functional revisions within the original project scope are included; new feature additions outside the agreed scope are quoted separately.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">4. Contact</h2>
            <p>
              For questions regarding these terms, reach out via WhatsApp at{' '}
              <strong className="text-white">{CONTACT_INFO.whatsappPrimary.display}</strong> or through{' '}
              <a href={CONTACT_INFO.agencyUrl} target="_blank" rel="noreferrer" className="text-[#38bdf8] underline">
                lumasofts.com
              </a>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
