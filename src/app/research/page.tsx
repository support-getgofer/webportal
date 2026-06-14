import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";

const researchAreas = [
  {
    title: "Conversational AI",
    description:
      "Advancing multi-turn dialogue systems that maintain context, handle ambiguity, and deliver natural, helpful interactions at scale.",
  },
  {
    title: "Speech Synthesis",
    description:
      "Developing ultra-realistic text-to-speech models that capture emotion, pacing, and intonation to power truly human-like voice agents.",
  },
  {
    title: "Natural Language Understanding",
    description:
      "Building models that deeply comprehend intent, sentiment, and domain-specific terminology to drive accurate, context-aware automation.",
  },
];

export default function ResearchPage() {
  return (
    <main>
      {/* Hero */}
      <Section className="bg-muted/50">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Badge>Research</Badge>
              <Heading as="h1" className="mt-6">
                Research
              </Heading>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Exploring the frontiers of AI to build agents that communicate,
                understand, and act with human-level nuance.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Coming Soon + Research Areas */}
      <Section>
        <Container>
          <FadeIn>
            <div className="text-center">
              <Badge>Coming Soon</Badge>
              <Heading as="h2" className="mt-6">
                Research publications on the way
              </Heading>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Our team is actively working across several core research areas.
                We will be sharing papers, technical reports, and open-source
                contributions here soon.
              </p>
            </div>
          </FadeIn>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {researchAreas.map((area, index) => (
              <FadeIn key={area.title} delay={index * 0.1} direction="up">
                <Card className="h-full">
                  <Heading as="h3">{area.title}</Heading>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-brand-600 dark:bg-brand-900">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Heading as="h2" className="text-white">
                Stay in the loop
              </Heading>
              <p className="mt-4 text-lg text-brand-100 max-w-xl mx-auto">
                Follow us on social media or check back regularly for the latest
                research updates, publications, and open-source releases from
                the getgofer.ai team.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://twitter.com/goferai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3 text-sm font-medium text-white hover:bg-white/20 transition-colors"
                >
                  Follow on X
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                    />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com/company/goferai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3 text-sm font-medium text-white hover:bg-white/20 transition-colors"
                >
                  Follow on LinkedIn
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </main>
  );
}
