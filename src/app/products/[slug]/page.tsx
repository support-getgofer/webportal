import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Phone,
  MessageSquare,
  ShieldCheck,
  GraduationCap,
  Brain,
  Globe,
  HeartPulse,
  ArrowRightLeft,
  AudioWaveform,
  BarChart3,
  Layers,
  BookOpen,
  UserCircle,
  ArrowUpCircle,
  History,
  Image,
  Tag,
  Gauge,
  Search,
  Plug,
  Clock,
  Lightbulb,
  Route,
  MessageCircle,
  CheckSquare,
  TrendingUp,
  PlayCircle,
  Accessibility,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { products } from "@/content/products";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Phone,
  MessageSquare,
  ShieldCheck,
  GraduationCap,
  Brain,
  Globe,
  HeartPulse,
  ArrowRightLeft,
  AudioWaveform,
  BarChart3,
  Layers,
  BookOpen,
  UserCircle,
  ArrowUpCircle,
  History,
  Image,
  Tag,
  Gauge,
  Search,
  Plug,
  Clock,
  Lightbulb,
  Route,
  MessageCircle,
  CheckSquare,
  TrendingUp,
  PlayCircle,
  Accessibility,
};

const colorMap: Record<string, { badge: string; icon: string; stat: string }> =
  {
    blue: {
      badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
      icon: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
      stat: "text-blue-600 dark:text-blue-400",
    },
    purple: {
      badge:
        "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
      icon: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
      stat: "text-purple-600 dark:text-purple-400",
    },
    emerald: {
      badge:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
      icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
      stat: "text-emerald-600 dark:text-emerald-400",
    },
    amber: {
      badge:
        "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
      icon: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
      stat: "text-amber-600 dark:text-amber-400",
    },
  };

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return { title: "Product Not Found | getgofer.ai" };
  }

  return {
    title: `${product.name} | getgofer.ai`,
    description: product.tagline,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const colors = colorMap[product.color];
  return (
    <main>
      {/* Hero */}
      <Section className="pt-32 lg:pt-40">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Badge className={colors.badge}>{product.name}</Badge>
              <Heading as="h1" className="mt-6">
                {product.tagline}
              </Heading>
              <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                {product.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button href="/contact" size="lg">
                  Get Started
                </Button>
                <Button href="/products" variant="outline" size="lg">
                  All Products
                </Button>
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Stats */}
      <Section className="border-t border-border">
        <Container>
          <FadeIn>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {product.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className={`text-3xl font-bold lg:text-4xl ${colors.stat}`}
                  >
                    {stat.value}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Features */}
      <Section>
        <Container>
          <FadeIn>
            <div className="text-center">
              <Badge className={colors.badge}>Features</Badge>
              <Heading as="h2" className="mt-4">
                Everything you need
              </Heading>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                {product.name} comes packed with powerful capabilities out of
                the box.
              </p>
            </div>
          </FadeIn>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature, index) => {
              const FeatureIcon = iconMap[feature.icon];
              return (
                <FadeIn key={feature.title} delay={index * 0.08}>
                  <Card hover={false} className="h-full">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${colors.icon}`}
                    >
                      {FeatureIcon && <FeatureIcon className="h-5 w-5" />}
                    </div>
                    <Heading as="h4" className="mt-4">
                      {feature.title}
                    </Heading>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </Card>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Use Cases */}
      <Section className="border-t border-border">
        <Container>
          <FadeIn>
            <div className="text-center">
              <Badge className={colors.badge}>Use Cases</Badge>
              <Heading as="h2" className="mt-4">
                Built for real-world impact
              </Heading>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                See how teams use {product.name} to solve meaningful problems.
              </p>
            </div>
          </FadeIn>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {product.useCases.map((useCase, index) => (
              <FadeIn key={useCase.title} delay={index * 0.1}>
                <Card className="h-full">
                  <Heading as="h4">{useCase.title}</Heading>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {useCase.description}
                  </p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="border-t border-border">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Heading as="h2">
                Ready to try {product.name}?
              </Heading>
              <p className="mt-4 text-lg text-muted-foreground">
                Get in touch with our team for a personalized demo and see how{" "}
                {product.name} can work for your business.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button href="/contact" size="lg">
                  Request a Demo
                </Button>
                <Button href="/products" variant="outline" size="lg">
                  Explore All Products
                </Button>
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </main>
  );
}
