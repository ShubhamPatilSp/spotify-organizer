// app/page.tsx
import type { Metadata } from 'next';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import StatsBar from '@/components/landing/StatsBar';
import Features from '@/components/landing/Features';
import HowItWorks from '@/components/landing/HowItWorks';
import CTASection from '@/components/landing/CTASection';
import Footer from '@/components/landing/Footer';
import ParticleBackground from '@/components/landing/ParticleBackground';

export const metadata: Metadata = {
  title: 'Moodify — AI Spotify Playlist Organizer',
  description:
    'Connect Spotify, let Claude AI analyze your entire library, and get 10 perfectly curated mood playlists in under 2 minutes.',
};

export default function LandingPage() {
  return (
    <main className="relative min-h-screen bg-[#080808] overflow-x-hidden">
      <ParticleBackground />
      <Navbar />
      <Hero />
      <StatsBar />
      <Features />
      <HowItWorks />
      <CTASection />
      <Footer />
    </main>
  );
}
