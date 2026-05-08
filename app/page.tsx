<<<<<<< HEAD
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
=======
import { Hero } from '@/components/landing/Hero';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0EB] font-sans selection:bg-[#F5C842] selection:text-[#1A1A2E]">
      <Navbar />
      <Hero />
>>>>>>> master
      <Footer />
    </main>
  );
}
