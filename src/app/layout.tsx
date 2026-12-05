import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import '../index.css';
import Header from '../components/Header';
import WhatsAppFloat from '../components/WhatsAppFloat';

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'Talha Khan | 3D Full-Stack & Agentic AI Portfolio',
  description:
    'Portfolio of Muhammad Talha Khan — Co-Founder of Luma Softs, Full-Stack & WordPress Developer, UI/UX Designer, and Agentic AI Engineer.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased`}>
      <body className="bg-[#030712] text-[#f8fafc] font-sans">
        <Header />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
