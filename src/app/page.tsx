import { Phone, MessageSquare, ShieldCheck, GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { products } from "@/content/products";
import { customers, testimonials } from "@/content/customers";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Phone,
  MessageSquare,
  ShieldCheck,
  GraduationCap,
};

const stats = [
  { value: "3M+", label: "Calls handled monthly" },
  { value: "500K+", label: "Tickets triaged" },
  { value: "100K+", label: "Active learners" },
  { value: "95%", label: "Customer satisfaction" },
];

export default function Page() {
  return (
    <>
      {/* Hero */}
      <Section className="relative overflow-hidden pt-32 lg:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -top-40 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(37,99,235,0.15),transparent)]"
        />
        <Container narrow>
          <FadeIn className="flex flex-col items-center text-center">
            <Badge>Launching the future of work</Badge>
            <Heading as="h1" className="mt-6 text-foreground">
              AI Agents That Work{" "}
              <span className="text-black">For You</span>
            </Heading>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              getgofer.ai builds intelligent agents that handle voice calls, chat
              conversations, ticket triage, and personalized learning — so your
              team can focus on what matters most.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button href="/contact" size="lg">
                Get Started
              </Button>
              <Button href="/products" variant="secondary" size="lg">
                Learn More
              </Button>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Logo bar */}
      <Section className="py-16 lg:py-20">
        <Container>
          <FadeIn>
            <p className="text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Trusted by industry leaders
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {customers.map((customer) => (
                <span
                  key={customer.name}
                  className="text-lg font-semibold text-muted-foreground/60 grayscale transition-colors hover:text-foreground"
                >
                  {customer.name}
                </span>
              ))}
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Products overview */}
      <Section>
        <Container>
          <FadeIn className="text-center">
            <Badge>Products</Badge>
            <Heading as="h2" className="mt-4 text-foreground">
              Everything you need to automate intelligently
            </Heading>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Four purpose-built AI products designed to transform how your
              organization communicates, supports, and educates.
            </p>
          </FadeIn>

          <div className="mt-16 grid gap-8 sm:grid-cols-2">
            {products.map((product, i) => {
              const Icon = iconMap[product.icon];
              return (
                <FadeIn key={product.slug} delay={i * 0.1}>
                  <a href={`/products/${product.slug}`} className="block h-full">
                    <Card className="flex h-full flex-col">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
                        {Icon && <Icon className="h-6 w-6" />}
                      </div>
                      <Heading as="h3" className="text-foreground">
                        {product.name}
                      </Heading>
                      <p className="mt-2 flex-1 text-muted-foreground">
                        {product.tagline}
                      </p>
                      <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-600">
                        Learn more
                        <svg
                          className="ml-1 h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </span>
                    </Card>
                  </a>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Stats */}
      <Section className="bg-brand-600">
        <Container>
          <FadeIn>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-display-md font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-base text-brand-100">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section>
        <Container>
          <FadeIn className="text-center">
            <Badge>Testimonials</Badge>
            <Heading as="h2" className="mt-4 text-foreground">
              Loved by teams everywhere
            </Heading>
          </FadeIn>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <FadeIn key={testimonial.author} delay={i * 0.1}>
                <Card hover={false} className="flex h-full flex-col">
                  <blockquote className="flex-1 text-muted-foreground">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6 border-t border-border pt-6">
                    <p className="font-semibold text-foreground">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-muted">
        <Container narrow>
          <FadeIn className="flex flex-col items-center text-center">
            <Heading as="h2" className="text-foreground">
              Ready to put AI to work?
            </Heading>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Join thousands of organizations using getgofer.ai to automate
              conversations, resolve issues faster, and deliver personalized
              learning at scale.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="/contact" size="lg">
                Get Started
              </Button>
              <Button href="/products" variant="outline" size="lg">
                Explore Products
              </Button>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
