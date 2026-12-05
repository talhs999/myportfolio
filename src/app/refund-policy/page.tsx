import Link from 'next/link';
import Footer from '../../components/Footer';
import { CONTACT_INFO } from '../../data/portfolio';

export const metadata = {
  title: 'Refund & Cancellation Policy | Talha Khan',
  description: 'Refund and Cancellation Policy for freelance and agency projects.',
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-[#f8fafc] pt-28 flex flex-col justify-between">
      <main className="max-w-4xl mx-auto w-full px-5 sm:px-8 pb-20">
        <Link href="/" className="text-xs font-semibold text-[#38bdf8] hover:underline">
          ← Back to Home
        </Link>
        <h1 className="text-3xl sm:text-5xl font-black text-white mt-4 mb-3">
          Refund &amp; Cancellation Policy
        </h1>
        <p className="text-sm text-[#94a3b8] mb-10">
          Last updated: December 2026
        </p>

        <div className="space-y-8 text-[#cbd5e1] text-sm sm:text-base leading-relaxed card-cyan-border rounded-2xl p-6 sm:p-10">
          <section>
            <h2 className="text-lg font-bold text-white mb-2">1. Project Cancellation</h2>
            <p>
              Clients may request cancellation before work begins on a milestone. Once design, development, or AI workflow engineering has commenced, payments covering completed work and reserved engineering hours are non-refundable.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">2. Milestone Approval</h2>
            <p>
              Each milestone is reviewed and approved by the client before moving to the next phase. Approved milestones are considered final and non-refundable.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">3. Resolution &amp; Support</h2>
            <p>
              If any deliverable does not match the agreed specification, we prioritize fixing and resolving it promptly. Reach out on WhatsApp at{' '}
              <strong className="text-white">{CONTACT_INFO.whatsappPrimary.display}</strong> or{' '}
              <strong className="text-white">{CONTACT_INFO.whatsappSecondary.display}</strong> for immediate support.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
