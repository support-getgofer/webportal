import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";

export default function PrivacyPolicyPage() {
  return (
    <Section>
      <Container narrow>
        <Heading as="h1">Privacy Policy</Heading>
        <p className="mt-4 text-muted-foreground">Last updated: March 2026</p>

        <div className="prose mt-12">
          <h2>Information We Collect</h2>
          <p>
            When you use getgofer.ai, we may collect certain information to provide
            and improve our services. This includes information you provide
            directly, such as your name, email address, and payment details when
            you create an account. We also collect usage data automatically,
            including your IP address, browser type, device information, and how
            you interact with our platform.
          </p>

          <h2>How We Use Information</h2>
          <p>
            We use the information we collect to operate, maintain, and improve
            getgofer.ai. Specifically, we use your information to:
          </p>
          <ul>
            <li>Provide and deliver the services you request</li>
            <li>Process transactions and send related information</li>
            <li>
              Send technical notices, updates, security alerts, and
              administrative messages
            </li>
            <li>Respond to your comments, questions, and support requests</li>
            <li>
              Monitor and analyze trends, usage, and activities to improve our
              services
            </li>
            <li>
              Detect, investigate, and prevent fraudulent transactions and other
              illegal activities
            </li>
          </ul>

          <h2>Data Sharing</h2>
          <p>
            We do not sell your personal information to third parties. We may
            share your information with trusted service providers who assist us
            in operating our platform, conducting our business, or serving you,
            provided that those parties agree to keep your information
            confidential. We may also disclose your information when required by
            law or to protect our rights, privacy, safety, or property.
          </p>

          <h2>Security</h2>
          <p>
            We implement industry-standard security measures to protect your
            personal information against unauthorized access, alteration,
            disclosure, or destruction. This includes encryption of data in
            transit and at rest, regular security audits, and access controls.
            However, no method of transmission over the Internet or electronic
            storage is completely secure, and we cannot guarantee absolute
            security.
          </p>

          <h2>Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal
            information at any time. You may also request a copy of the data we
            hold about you or ask us to restrict processing of your information.
            To exercise any of these rights, please contact us using the
            information below. We will respond to your request within 30 days.
          </p>

          <h2>Contact</h2>
          <p>
            If you have any questions about this Privacy Policy or our data
            practices, please contact us at{" "}
            <a href="mailto:privacy@gofer.ai">privacy@gofer.ai</a>.
          </p>
        </div>
      </Container>
    </Section>
  );
}
