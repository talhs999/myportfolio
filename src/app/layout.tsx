import type { Metadata } from 'next';
import '../index.css';
import Header from '../components/Header';
import WhatsAppFloat from '../components/WhatsAppFloat';

export const metadata: Metadata = {
  title: 'Talha Khan | Built by Talha — Full-Stack, WordPress & Agentic AI',
  description:
    'Portfolio of Muhammad Talha Khan — Co-Founder of Luma Softs, Full-Stack & WordPress Developer, UI/UX Designer, and Agentic AI Engineer.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <body className="bg-[#f9f1e7] text-[#090909] font-sans" suppressHydrationWarning>
        <Header />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
