import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { customers, testimonials } from "@/content/customers";

export default function CustomersPage() {
  return (
    <main>
      {/* Hero */}
      <Section className="bg-muted/50">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Badge>Customers</Badge>
              <Heading as="h1" className="mt-6">
                Trusted by Industry Leaders
              </Heading>
              <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                From fast-growing startups to Fortune 500 enterprises, teams
                across every industry rely on getgofer.ai to transform their
                operations.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Customer Grid */}
      <Section>
        <Container>
          <FadeIn>
            <div className="text-center mb-16">
              <Heading as="h2">Our Customers</Heading>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                12 companies across technology, healthcare, finance, retail, and
                education trust getgofer.ai to power their workflows.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {customers.map((customer, index) => (
              <FadeIn key={customer.name} delay={index * 0.05}>
                <Card className="text-center">
                  <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-brand-50 dark:bg-brand-900/30 mx-auto mb-4">
                    <span className="text-xl font-bold text-brand-600 dark:text-brand-400">
                      {customer.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  </div>
                  <Heading as="h4" className="text-lg">
                    {customer.name}
                  </Heading>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {customer.industry}
                  </p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section className="bg-muted/50">
        <Container>
          <FadeIn>
            <div className="text-center mb-16">
              <Badge>Testimonials</Badge>
              <Heading as="h2" className="mt-6">
                What Our Customers Say
              </Heading>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.author} delay={index * 0.1}>
                <Card className="flex flex-col h-full">
                  <blockquote className="flex-1">
                    <p className="text-muted-foreground leading-relaxed">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </blockquote>
                  <div className="mt-6 flex items-center gap-4 pt-6 border-t border-border">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white text-sm font-medium">
                      {testimonial.author
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </Card>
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
              <Heading as="h2">Ready to Join Them?</Heading>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                See why leading companies choose getgofer.ai to automate their
                workflows and delight their customers.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button href="/contact" size="lg">
                  Get Started
                </Button>
                <Button href="/products" variant="outline" size="lg">
                  Explore Products
                </Button>
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </main>
  );
}
