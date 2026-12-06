import Link from 'next/link';
import Footer from '../../components/Footer';
import { CONTACT_INFO } from '../../data/portfolio';

export const metadata = {
  title: 'Refund & Cancellation Policy | Talha Khan',
  description: 'Refund and Cancellation Policy for freelance and agency projects.',
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f9f1e7] text-[#090909] flex flex-col justify-between">
      <main className="max-w-4xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-24">
        <Link href="/" className="text-xs font-extrabold uppercase tracking-wider text-[#e80000] hover:underline">
          ← Back to Home
        </Link>
        <h1 className="font-barabara text-4xl sm:text-6xl text-[#090909] mt-4 mb-2">
          REFUND POLICY
        </h1>
        <p className="text-xs font-bold uppercase tracking-wider text-[#716b64] mb-10">
          Last updated: December 2026
        </p>

        <div className="space-y-8 text-[#49453f] text-sm sm:text-base leading-relaxed border border-[#090909]/15 bg-[#efe4d5] p-6 sm:p-10">
          <section>
            <h2 className="font-barabara text-xl text-[#090909] mb-2">1. PROJECT CANCELLATION</h2>
            <p>
              Clients may request cancellation before work begins on a milestone. Once design, development, or AI engineering has commenced, payments covering completed work are non-refundable.
            </p>
          </section>

          <section>
            <h2 className="font-barabara text-xl text-[#090909] mb-2">2. MILESTONE APPROVAL</h2>
            <p>
              Each milestone is reviewed and approved by the client before moving to the next phase. Approved milestones are considered final.
            </p>
          </section>

          <section>
            <h2 className="font-barabara text-xl text-[#090909] mb-2">3. SUPPORT</h2>
            <p>
              If any deliverable does not match the agreed specification, we resolve it promptly. Reach out on WhatsApp at{' '}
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
