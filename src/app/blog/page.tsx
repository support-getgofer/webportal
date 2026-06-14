import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export default function BlogPage() {
  return (
    <main>
      {/* Hero */}
      <Section className="bg-muted/50">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Badge>Blog</Badge>
              <Heading as="h1" className="mt-6">
                Blog
              </Heading>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Insights from the getgofer.ai team on conversational AI, product
                updates, and the future of intelligent automation.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Coming Soon */}
      <Section>
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/30">
                <svg
                  className="h-8 w-8 text-brand-600 dark:text-brand-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5"
                  />
                </svg>
              </div>
              <Heading as="h2" className="mt-6">
                Articles are on the way
              </Heading>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
                We are putting the finishing touches on our first batch of
                articles covering product deep-dives, engineering insights, and
                industry perspectives. Check back soon.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Newsletter Signup */}
      <Section className="bg-muted/50">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Badge>Stay Updated</Badge>
              <Heading as="h2" className="mt-6">
                Subscribe to our newsletter
              </Heading>
              <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
                Get the latest articles, product updates, and AI insights
                delivered straight to your inbox.
              </p>
              <form className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="you@company.com"
                  required
                  className="w-full flex-1 rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
                <Button variant="primary" size="lg">
                  Subscribe
                </Button>
              </form>
              <p className="mt-3 text-xs text-muted-foreground">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </main>
  );
}
