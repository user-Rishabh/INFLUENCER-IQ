import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Metrics } from '@/components/landing/Metrics';
import { Features } from '@/components/landing/Features';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { ExceptionalFeatures } from '@/components/landing/ExceptionalFeatures';
import { DemoAccounts } from '@/components/landing/DemoAccounts';
import { CTASection, Footer } from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-luxury-black font-sans selection:bg-gold selection:text-luxury-black">
      <Navbar />
      <Hero />
      <Metrics />
      <Features />
      <HowItWorks />
      <ExceptionalFeatures />
      <DemoAccounts />
      <CTASection />
      <Footer />
    </main>
  );
}
