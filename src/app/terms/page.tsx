import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";

export default function TermsOfServicePage() {
  return (
    <Section>
      <Container narrow>
        <Heading as="h1">Terms of Service</Heading>
        <p className="mt-4 text-muted-foreground">Last updated: March 2026</p>

        <div className="prose mt-12">
          <h2>Acceptance of Terms</h2>
          <p>
            By accessing or using getgofer.ai, you agree to be bound by these Terms
            of Service and all applicable laws and regulations. If you do not
            agree with any of these terms, you are prohibited from using or
            accessing our services. These terms apply to all visitors, users, and
            others who access or use the service.
          </p>

          <h2>Description of Service</h2>
          <p>
            getgofer.ai provides an artificial intelligence platform that helps
            businesses automate workflows and enhance productivity. We reserve
            the right to modify, suspend, or discontinue any aspect of the
            service at any time, with or without notice. We may also impose
            limits on certain features or restrict access to parts of the service
            without notice or liability.
          </p>

          <h2>User Accounts</h2>
          <p>
            When you create an account with us, you must provide accurate,
            complete, and current information. You are responsible for
            safeguarding the password you use to access the service and for any
            activities or actions under your account. You agree to notify us
            immediately of any unauthorized use of your account. We are not
            liable for any loss or damage arising from your failure to maintain
            the security of your account.
          </p>

          <h2>Acceptable Use</h2>
          <p>You agree not to use getgofer.ai to:</p>
          <ul>
            <li>
              Violate any applicable local, state, national, or international
              law
            </li>
            <li>
              Infringe upon the rights of others, including intellectual property
              rights
            </li>
            <li>
              Transmit any harmful, threatening, abusive, or otherwise
              objectionable content
            </li>
            <li>
              Attempt to gain unauthorized access to any part of the service or
              its related systems
            </li>
            <li>
              Interfere with or disrupt the integrity or performance of the
              service
            </li>
            <li>
              Use the service to develop competing products or services
            </li>
          </ul>

          <h2>Intellectual Property</h2>
          <p>
            The service and its original content, features, and functionality are
            owned by getgofer.ai and are protected by international copyright,
            trademark, patent, trade secret, and other intellectual property
            laws. You retain ownership of any content you submit, post, or
            display on or through the service. By submitting content, you grant
            us a worldwide, non-exclusive license to use, reproduce, and process
            that content solely for the purpose of providing the service.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by applicable law, getgofer.ai shall
            not be liable for any indirect, incidental, special, consequential,
            or punitive damages, or any loss of profits or revenues, whether
            incurred directly or indirectly, or any loss of data, use, goodwill,
            or other intangible losses resulting from your access to or use of
            the service. In no event shall our aggregate liability exceed the
            amount you paid us in the twelve months preceding the claim.
          </p>

          <h2>Contact</h2>
          <p>
            If you have any questions about these Terms of Service, please
            contact us at{" "}
            <a href="mailto:legal@gofer.ai">legal@gofer.ai</a>.
          </p>
        </div>
      </Container>
    </Section>
  );
}
