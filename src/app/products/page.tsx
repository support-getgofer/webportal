import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageSquare, ShieldCheck, GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: "Products | getgofer.ai",
  description:
    "Explore getgofer.ai's suite of intelligent products: Voice Agents, Chat Agents, ResolveMind, and Spark.",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Phone,
  MessageSquare,
  ShieldCheck,
  GraduationCap,
};

const colorMap: Record<string, string> = {
  blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  purple:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  emerald:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  amber:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
};

export default function ProductsPage() {
  return (
    <main>
      {/* Hero */}
      <Section className="pt-32 lg:pt-40">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Badge>Products</Badge>
              <Heading as="h1" className="mt-6">
                Our Products
              </Heading>
              <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                A complete suite of AI-powered tools designed to transform how
                your business communicates, resolves issues, and empowers
                learners.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Product cards grid */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {products.map((product, index) => {
              const Icon = iconMap[product.icon];
              return (
                <FadeIn key={product.slug} delay={index * 0.1}>
                  <Link href={`/products/${product.slug}`} className="block h-full">
                    <Card className="h-full flex flex-col">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${colorMap[product.color]}`}
                      >
                        {Icon && <Icon className="h-6 w-6" />}
                      </div>
                      <Heading as="h3" className="mt-6">
                        {product.name}
                      </Heading>
                      <p className="mt-3 text-muted-foreground flex-1">
                        {product.tagline}
                      </p>
                      <div className="mt-6">
                        <span className="text-brand-600 dark:text-brand-400 font-medium text-sm inline-flex items-center gap-1">
                          Learn more
                          <span aria-hidden="true">&rarr;</span>
                        </span>
                      </div>
                    </Card>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="border-t border-border">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Heading as="h2">Ready to get started?</Heading>
              <p className="mt-4 text-lg text-muted-foreground">
                Talk to our team to find the right products for your business.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button href="/contact" size="lg">
                  Contact Sales
                </Button>
                <Button href="/about" variant="outline" size="lg">
                  Learn About Us
                </Button>
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </main>
  );
}
