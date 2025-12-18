'use client';

import { useState, ComponentType, Dispatch, SetStateAction } from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { PersonaSelector } from '@/components/sections/PersonaSelector';
import { TrustTriumvirate } from '@/components/sections/TrustTriumvirate';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PERSONAS } from '@/lib/constants';

const PersonaSelectorComponent = PersonaSelector as ComponentType<{
  selectedPersona: keyof typeof PERSONAS | null;
  onSelectPersona: Dispatch<SetStateAction<keyof typeof PERSONAS | null>>;
}>;

export default function Home() {
  const [selectedPersona, setSelectedPersona] = useState<keyof typeof PERSONAS | null>(null);

  const renderPersonaContent = () => {
    if (!selectedPersona) return null;

    const personaContent: Record<
      keyof typeof PERSONAS,
      { headline: string; description: string; benefits: string[]; cta: string; ctaLink: string }
    > = {
      FIELD_MSL: {
        headline: 'Arrive Prepared, Without the Prep Work',
        description:
          'Cut meeting preparation from 2 hours to 15 minutes. Get AI-powered summaries of the latest publications, competitor insights, and KOL profiles—all before you walk into the room.',
        benefits: [
          'AI-powered publication intelligence on your therapeutic area',
          'Pre-meeting KOL profile snapshots with conversation guides',
          'Real-time alerts on new safety data or clinical trial results',
          'Compliance-verified talking points and evidence summaries',
        ],
        cta: 'See Field MSL Demo',
        ctaLink: '/solutions/field-msl',
      },
      MANAGER: {
        headline: 'Transform Team Insights into Strategic Action',
        description:
          "Get real-time visibility into your teams KOL engagements, automatically synthesize field insights, and measure the true impact of your Medical Affairs strategy—not just activity metrics.",
        benefits: [
          'Aggregated field intelligence dashboards with trend analysis',
          'Team performance analytics beyond activity metrics',
          'Automated insight synthesis for leadership reporting',
          'Coaching tools to improve team engagement quality',
        ],
        cta: 'See Manager Demo',
        ctaLink: '/solutions/manager',
      },
      VP: {
        headline: 'Data Rich. Insight Rich. Action Ready.',
        description:
          'Stop drowning in data. Synthesize scientific literature, field insights, and market signals into strategic recommendations. Make confident decisions backed by comprehensive intelligence.',
        benefits: [
          'Executive intelligence dashboard with macro-trend identification',
          'Automated evidence generation tracking and ROI measurement',
          'Strategic stakeholder engagement mapping and optimization',
          'Real-World Evidence integration and regulatory alignment',
        ],
        cta: 'See VP Demo',
        ctaLink: '/solutions/vp',
      },
    };

    const content = personaContent[selectedPersona];

    return (
      <div className="mt-16 space-y-12 animate-fadeIn">
        <div className="text-center space-y-6">
          <h3 className="text-4xl font-bold text-[#0F172A] leading-tight">{content.headline}</h3>
          <p className="text-lg text-[#64748B] max-w-3xl mx-auto leading-relaxed">{content.description}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mt-10">
          {content.benefits.map((benefit) => (
            <Card key={benefit} className="p-6 hover:bg-[#F8FAFC] transition-colors duration-300">
              <div className="flex gap-4">
                <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#14B8A6] to-[#0D9488]">
                  <svg
                    className="h-4 w-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-[#0F172A] leading-relaxed font-medium">{benefit}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex justify-center pt-8">
          <Button href={content.ctaLink} variant="primary" className="px-10 py-3 text-lg">
            {content.cta}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      {/* Hero Section */}
      <HeroSection />

      {/* Trust Triumvirate */}
      <Container className="py-24 md:py-32">
        <TrustTriumvirate />
      </Container>

      {/* Persona Selector */}
      <Container className="py-24 md:py-32">
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-6 leading-tight">
              Choose Your Path
            </h2>
            <p className="text-lg text-[#64748B] max-w-3xl mx-auto leading-relaxed">
              MSL Assistant adapts to your role. Select below to see how we help you succeed.
            </p>
          </div>

          <PersonaSelectorComponent selectedPersona={selectedPersona} onSelectPersona={setSelectedPersona} />

          {renderPersonaContent()}
        </div>
      </Container>

{/* Features Overview Section */}
<section className="w-full bg-[#F8FAFC] py-24 md:py-32">
  <Container>
    <div className="space-y-16">
      {/* Section Header */}
      <div className="text-center space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] leading-tight tracking-tight mb-4">
          The MSL Assistant Platform
        </h2>
        <p className="text-lg text-[#64748B] max-w-3xl mx-auto leading-relaxed">
          Built on three pillars: AI-powered intelligence, compliance-first architecture, and proactive assistance.
        </p>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid gap-8 md:gap-12 lg:gap-16 md:grid-cols-3">
        {/* Card 1: AI Publication Intelligence */}
        <Card className="p-8 md:p-10 space-y-6 h-full flex flex-col hover:border-[#6366F1] hover:border-2 transition-all duration-300 group border border-gray-100 rounded-xl bg-white shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#6366F1] bg-opacity-15 group-hover:bg-opacity-25 transition-all duration-300 flex-shrink-0">
            <svg
              className="h-6 w-6 text-[#6366F1]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <div className="space-y-4 flex-grow">
            <h3 className="text-xl md:text-2xl font-bold text-[#0F172A] leading-snug">AI Publication Intelligence</h3>
            <p className="text-[#64748B] leading-relaxed text-base">
              Synthesize thousands of publications instantly. Get evidence summaries, safety alerts, and competitive insights tailored to your therapeutic area.
            </p>
          </div>
        </Card>

        {/* Card 2: Compliance Verified */}
        <Card className="p-8 md:p-10 space-y-6 h-full flex flex-col hover:border-[#14B8A6] hover:border-2 transition-all duration-300 group border border-gray-100 rounded-xl bg-white shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#14B8A6] bg-opacity-15 group-hover:bg-opacity-25 transition-all duration-300 flex-shrink-0">
            <svg
              className="h-6 w-6 text-[#14B8A6]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div className="space-y-4 flex-grow">
            <h3 className="text-xl md:text-2xl font-bold text-[#0F172A] leading-snug">Compliance Verified</h3>
            <p className="text-[#64748B] leading-relaxed text-base">
              Every recommendation, talking point, and insight is reviewed through our compliance framework to ensure medical accuracy and regulatory adherence.
            </p>
          </div>
        </Card>

        {/* Card 3: Proactive Alerts */}
        <Card className="p-8 md:p-10 space-y-6 h-full flex flex-col hover:border-[#F43F5E] hover:border-2 transition-all duration-300 group border border-gray-100 rounded-xl bg-white shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F43F5E] bg-opacity-15 group-hover:bg-opacity-25 transition-all duration-300 flex-shrink-0">
            <svg
              className="h-6 w-6 text-[#F43F5E]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </div>
          <div className="space-y-4 flex-grow">
            <h3 className="text-xl md:text-2xl font-bold text-[#0F172A] leading-snug">Proactive Alerts</h3>
            <p className="text-[#64748B] leading-relaxed text-base">
              Receive timely notifications on new publications, safety signals, and KOL activity. Stay ahead, not behind.
            </p>
          </div>
        </Card>
      </div>
    </div>
  </Container>
</section>
      {/* The Problem We Solve */}
      <section className="w-full bg-[#FFFFFF] py-24 md:py-32">
        <Container>
          <div className="space-y-16">
            {/* Section Header */}
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] leading-tight">
                Why MSL Assistant?
              </h2>
              <p className="text-lg text-[#64748B] max-w-3xl mx-auto leading-relaxed">
                The evolution of Medical Affairs demands more than data management. It demands intelligence.
              </p>
            </div>

            {/* Comparison Grid */}
            <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
              {/* Yesterday's Approach Card */}
              <Card className="p-10 space-y-8 border-l-4 border-l-[#F43F5E] hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-3xl font-bold text-[#0F172A]">Yesterday's Approach</h3>
                <div className="space-y-4">
                  <p className="text-[#64748B] flex items-start gap-4 leading-relaxed">
                    <span className="text-[#F43F5E] text-lg font-bold flex-shrink-0 mt-1">→</span>
                    <span>System of Record: CRM platforms managing activity logs</span>
                  </p>
                  <p className="text-[#64748B] flex items-start gap-4 leading-relaxed">
                    <span className="text-[#F43F5E] text-lg font-bold flex-shrink-0 mt-1">→</span>
                    <span>Manual preparation and reactive workflows</span>
                  </p>
                  <p className="text-[#64748B] flex items-start gap-4 leading-relaxed">
                    <span className="text-[#F43F5E] text-lg font-bold flex-shrink-0 mt-1">→</span>
                    <span>Compliance through retrospective documentation</span>
                  </p>
                  <p className="text-[#64748B] flex items-start gap-4 leading-relaxed">
                    <span className="text-[#F43F5E] text-lg font-bold flex-shrink-0 mt-1">→</span>
                    <span>Data-rich, insight-poor decision making</span>
                  </p>
                </div>
              </Card>

              {/* Today's Opportunity Card */}
              <Card className="p-10 space-y-8 border-l-4 border-l-[#14B8A6] hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-3xl font-bold text-[#0F172A]">Today's Opportunity</h3>
                <div className="space-y-4">
                  <p className="text-[#64748B] flex items-start gap-4 leading-relaxed">
                    <span className="text-[#14B8A6] text-lg font-bold flex-shrink-0 mt-1">✓</span>
                    <span>System of Action: AI-powered assistant enabling proactive work</span>
                  </p>
                  <p className="text-[#64748B] flex items-start gap-4 leading-relaxed">
                    <span className="text-[#14B8A6] text-lg font-bold flex-shrink-0 mt-1">✓</span>
                    <span>Automated preparation and strategic focus</span>
                  </p>
                  <p className="text-[#64748B] flex items-start gap-4 leading-relaxed">
                    <span className="text-[#14B8A6] text-lg font-bold flex-shrink-0 mt-1">✓</span>
                    <span>Compliance embedded in every recommendation</span>
                  </p>
                  <p className="text-[#64748B] flex items-start gap-4 leading-relaxed">
                    <span className="text-[#14B8A6] text-lg font-bold flex-shrink-0 mt-1">✓</span>
                    <span>Actionable intelligence at every level</span>
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-gradient-to-r from-[#0F172A] to-[#1E293B] py-24 md:py-32">
        <Container>
          <div className="flex flex-col items-center justify-center space-y-16">
            {/* CTA Content Header */}
            <div className="w-full max-w-3xl text-center space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight">
                Ready to Transform Your Medical Affairs Strategy?
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed">
                Join leading Medical Affairs teams who are moving from reactive to proactive intelligence.
              </p>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto justify-center">
              <Button
                href="#"
                variant="primary"
                className="bg-[#6366F1] hover:bg-[#4F46E5] active:bg-[#4338CA] px-10 py-4 text-base md:text-lg font-semibold rounded-lg transition-all duration-300 whitespace-nowrap"
              >
                Request a Demo
              </Button>
              <Button
                href="/resources"
                variant="secondary"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0F172A] active:bg-white/90 px-10 py-4 text-base md:text-lg font-semibold rounded-lg transition-all duration-300 whitespace-nowrap"
              >
                Explore Resources
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}