import type { Metadata } from "next";
import Link from "next/link";
import {
  Globe,
  HeartPulse,
  TrendingUp,
  BookOpen,
  Clock,
  Users,
  MapPin,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { jobs, benefits } from "@/content/careers";

export const metadata: Metadata = {
  title: "Careers | getgofer.ai",
  description:
    "Join the getgofer.ai team. Explore open positions and help us build the future of AI-powered customer experience.",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  HeartPulse,
  TrendingUp,
  BookOpen,
  Clock,
  Users,
};

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-muted/50">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Badge className="mb-6">We&apos;re Hiring</Badge>
              <Heading as="h1" className="mb-6">
                Join the Team
              </Heading>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                At getgofer.ai, we&apos;re building intelligent systems that
                transform how businesses connect with their customers. We value
                curiosity, craftsmanship, and collaboration -- and we&apos;re
                looking for people who do too.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Benefits */}
      <Section>
        <Container>
          <FadeIn>
            <div className="text-center mb-16">
              <Heading as="h2" className="mb-4">
                Why getgofer.ai
              </Heading>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We invest in our people so they can do the best work of their
                careers.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => {
              const Icon = iconMap[benefit.icon];
              return (
                <FadeIn key={benefit.title} delay={i * 0.1}>
                  <Card hover={false} className="h-full">
                    {Icon && (
                      <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-brand-50 p-3 dark:bg-brand-900/30">
                        <Icon className="h-6 w-6 text-brand-600 dark:text-brand-400" />
                      </div>
                    )}
                    <h3 className="text-lg font-semibold mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </Card>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Open Positions */}
      <Section className="bg-muted/50">
        <Container>
          <FadeIn>
            <div className="text-center mb-16">
              <Heading as="h2" className="mb-4">
                Open Positions
              </Heading>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Find the role that&apos;s right for you. We&apos;re growing fast
                and always looking for exceptional talent.
              </p>
            </div>
          </FadeIn>

          <div className="space-y-4 max-w-4xl mx-auto">
            {jobs.map((job, i) => (
              <FadeIn key={job.slug} delay={i * 0.08}>
                <Link href={`/careers/${job.slug}`}>
                  <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <Badge>{job.department}</Badge>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section>
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Heading as="h3" className="mb-4">
                Don&apos;t see the right role?
              </Heading>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                We&apos;re always interested in meeting talented people. Send us
                your resume and tell us how you&apos;d like to contribute.
              </p>
              <Button href="mailto:careers@getgofer.ai" size="lg">
                Get in Touch
              </Button>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
