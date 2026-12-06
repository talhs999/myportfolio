import Link from 'next/link';
import Footer from '../../components/Footer';
import { CONTACT_INFO } from '../../data/portfolio';

export const metadata = {
  title: 'Terms & Conditions | Talha Khan',
  description: 'Terms and Conditions for web development, design, and AI engineering services by Talha Khan.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#f9f1e7] text-[#090909] flex flex-col justify-between">
      <main className="max-w-4xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-24">
        <Link href="/" className="text-xs font-extrabold uppercase tracking-wider text-[#e80000] hover:underline">
          ← Back to Home
        </Link>
        <h1 className="font-barabara text-4xl sm:text-6xl text-[#090909] mt-4 mb-2">
          TERMS &amp; CONDITIONS
        </h1>
        <p className="text-xs font-bold uppercase tracking-wider text-[#716b64] mb-10">
          Last updated: December 2026
        </p>

        <div className="space-y-8 text-[#49453f] text-sm sm:text-base leading-relaxed border border-[#090909]/15 bg-[#efe4d5] p-6 sm:p-10">
          <section>
            <h2 className="font-barabara text-xl text-[#090909] mb-2">1. SCOPE OF SERVICES</h2>
            <p>
              All software development, WordPress, e-commerce, UI/UX design, and Agentic AI services provided by Muhammad Talha Khan or through{' '}
              <a href={CONTACT_INFO.agencyUrl} target="_blank" rel="noreferrer" className="text-[#e80000] underline">
                Luma Softs
              </a>{' '}
              are governed by the written proposal and milestones agreed prior to kickoff.
            </p>
          </section>

          <section>
            <h2 className="font-barabara text-xl text-[#090909] mb-2">2. INTELLECTUAL PROPERTY</h2>
            <p>
              Upon full and final payment, all custom source code, UI designs, and project deliverables created specifically for the client transfer to the client.
            </p>
          </section>

          <section>
            <h2 className="font-barabara text-xl text-[#090909] mb-2">3. REVISIONS &amp; MILESTONES</h2>
            <p>
              Projects are delivered in agreed milestones. Reasonable revisions within the original scope are included; new feature additions are quoted separately.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
