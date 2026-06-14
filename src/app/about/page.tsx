import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { team } from "@/content/team";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const avatarColors = [
  "bg-brand-600",
  "bg-brand-500",
  "bg-brand-700",
  "bg-brand-400",
  "bg-brand-800",
  "bg-brand-300 text-brand-900",
];

const values = [
  {
    title: "Innovation",
    description:
      "We push the boundaries of what AI agents can do, investing in research and engineering that turns ambitious ideas into reliable, production-grade products.",
  },
  {
    title: "Customer-first",
    description:
      "Every feature, integration, and design decision starts with a real customer problem. We listen closely, ship fast, and iterate based on feedback.",
  },
  {
    title: "Transparency",
    description:
      "We believe trust is built through openness. From our pricing to our AI decision-making processes, we default to clarity over complexity.",
  },
  {
    title: "Impact",
    description:
      "We measure success by the measurable outcomes our customers achieve -- hours saved, revenue unlocked, and teams empowered to focus on work that matters.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <Section className="bg-muted/50">
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Badge>About Us</Badge>
              <Heading as="h1" className="mt-6">
                About getgofer.ai
              </Heading>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                We are building AI agents that enhance human work -- not replace
                it. Our mission is to give every team an intelligent partner that
                handles the repetitive, so people can focus on the creative,
                strategic, and deeply human.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Mission / Vision */}
      <Section>
        <Container narrow>
          <FadeIn>
            <div className="text-center">
              <Badge>Our Mission</Badge>
              <Heading as="h2" className="mt-6">
                Empowering teams with intelligent automation
              </Heading>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                getgofer.ai was founded on a simple observation: knowledge workers
                spend too much of their day on tasks that machines can handle
                better. We are building a new generation of AI agents that
                understand context, learn from interactions, and integrate
                seamlessly into existing workflows.
              </p>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Our vision is a world where every team -- from a five-person
                startup to a global enterprise -- has access to AI that
                genuinely amplifies their capabilities and frees them to do
                their best work.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Team Grid */}
      <Section className="bg-muted/50">
        <Container>
          <FadeIn>
            <div className="text-center">
              <Badge>Our Team</Badge>
              <Heading as="h2" className="mt-6">
                Meet the people behind getgofer.ai
              </Heading>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                A diverse team of engineers, researchers, designers, and
                operators united by a shared belief in the potential of AI to
                transform work.
              </p>
            </div>
          </FadeIn>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <FadeIn key={member.name} delay={index * 0.1} direction="up">
                <Card className="flex flex-col items-center text-center h-full">
                  {/* Avatar with initials */}
                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-full text-xl font-bold text-white ${avatarColors[index % avatarColors.length]}`}
                  >
                    {getInitials(member.name)}
                  </div>

                  <Heading as="h3" className="mt-4 text-lg">
                    {member.name}
                  </Heading>
                  <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-400">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                    {member.bio}
                  </p>

                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center text-sm font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 transition-colors"
                  >
                    LinkedIn
                    <svg
                      className="ml-1 h-4 w-4"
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
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section>
        <Container>
          <FadeIn>
            <div className="text-center">
              <Badge>Our Values</Badge>
              <Heading as="h2" className="mt-6">
                What we stand for
              </Heading>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                These principles guide every decision we make, from product
                development to hiring to how we support our customers.
              </p>
            </div>
          </FadeIn>

          <div className="mt-16 grid gap-8 sm:grid-cols-2">
            {values.map((value, index) => (
              <FadeIn key={value.title} delay={index * 0.1} direction="up">
                <Card className="h-full">
                  <Heading as="h3">{value.title}</Heading>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {value.description}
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
                Join the team
              </Heading>
              <p className="mt-4 text-lg text-brand-100 max-w-xl mx-auto">
                We are always looking for talented people who are passionate
                about AI and want to make a real impact. Come build the future
                of work with us.
              </p>
              <div className="mt-8">
                <Button
                  href="/careers"
                  variant="secondary"
                  size="lg"
                >
                  View open positions
                </Button>
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </main>
  );
}
