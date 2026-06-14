import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Briefcase, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { jobs } from "@/content/careers";

export async function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = jobs.find((j) => j.slug === slug);

  if (!job) {
    return { title: "Job Not Found | getgofer.ai" };
  }

  return {
    title: `${job.title} | Careers | getgofer.ai`,
    description: job.description,
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = jobs.find((j) => j.slug === slug);

  if (!job) {
    notFound();
  }

  return (
    <>
      {/* Header */}
      <Section className="bg-muted/50">
        <Container narrow>
          <FadeIn>
            <Button
              href="/careers"
              variant="outline"
              size="sm"
              className="mb-8"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              All Positions
            </Button>

            <Heading as="h1" className="mb-4">
              {job.title}
            </Heading>

            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
              <Badge>{job.department}</Badge>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {job.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" />
                {job.type}
              </span>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Job Details */}
      <Section>
        <Container narrow>
          {/* Description */}
          <FadeIn>
            <div className="mb-12">
              <Heading as="h3" className="mb-4">
                About the Role
              </Heading>
              <p className="text-muted-foreground leading-relaxed">
                {job.description}
              </p>
            </div>
          </FadeIn>

          {/* Responsibilities */}
          <FadeIn delay={0.1}>
            <div className="mb-12">
              <Heading as="h3" className="mb-4">
                Responsibilities
              </Heading>
              <ul className="space-y-3">
                {job.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Requirements */}
          <FadeIn delay={0.2}>
            <div className="mb-12">
              <Heading as="h3" className="mb-4">
                Requirements
              </Heading>
              <ul className="space-y-3">
                {job.requirements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Nice to Have */}
          <FadeIn delay={0.3}>
            <div className="mb-16">
              <Heading as="h3" className="mb-4">
                Nice to Have
              </Heading>
              <ul className="space-y-3">
                {job.niceToHave.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Apply CTA */}
          <FadeIn delay={0.4}>
            <div className="rounded-2xl border border-border bg-muted/50 p-8 lg:p-12 text-center">
              <Heading as="h3" className="mb-3">
                Interested in this role?
              </Heading>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Send us your resume and a brief note about why you&apos;re
                excited about getgofer.ai. We&apos;d love to hear from you.
              </p>
              <Button
                href={`mailto:careers@getgofer.ai?subject=Application: ${job.title}`}
                size="lg"
              >
                Apply Now
              </Button>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
