import { Hero } from '@/components/landing/Hero';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0EB] font-sans selection:bg-[#F5C842] selection:text-[#1A1A2E]">
      <Navbar />
      <Hero />
      <Footer />
    </main>
  );
}
