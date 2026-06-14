import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { tools } from "@/content/tools";
import { Phone, MessageSquare, ShieldCheck } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Phone,
  MessageSquare,
  ShieldCheck,
};

export default function ToolsPage() {
  return (
    <main>
      {/* Hero */}
      <Section className="bg-muted/50">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Badge>Tools</Badge>
              <Heading as="h1" className="mt-6">
                Tools &amp; Demos
              </Heading>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Get hands-on with getgofer.ai. Explore interactive demos and
                developer tools that showcase our voice, chat, and triage
                capabilities.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Tool Cards */}
      <Section>
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool, index) => {
              const Icon = iconMap[tool.icon];
              return (
                <FadeIn key={tool.name} delay={index * 0.1} direction="up">
                  <Card hover className="flex flex-col h-full">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                      {Icon && (
                        <Icon className="h-6 w-6 text-brand-600 dark:text-brand-400" />
                      )}
                    </div>
                    <Heading as="h3" className="mt-4">
                      {tool.name}
                    </Heading>
                    <p className="mt-3 text-muted-foreground leading-relaxed flex-1">
                      {tool.description}
                    </p>
                    <div className="mt-6">
                      {tool.comingSoon ? (
                        <Badge>Coming Soon</Badge>
                      ) : (
                        <Button href={tool.href} variant="primary" size="sm">
                          Try it
                        </Button>
                      )}
                    </div>
                  </Card>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </Section>
    </main>
  );
}
