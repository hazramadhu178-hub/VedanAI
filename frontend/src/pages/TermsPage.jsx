import "../styles/legal.css";

const sections = [
  {
    title: "Introduction",
    paragraphs: [
      "Welcome to VedanAI.",
      "These Terms and Conditions govern your access to and use of the VedanAI website and services. By accessing our website, submitting an inquiry, or engaging our services, you agree to comply with these terms.",
      "If you do not agree with these Terms and Conditions, please discontinue using our website and services.",
    ],
  },
  {
    title: "About Our Services",
    paragraphs: [
      "VedanAI provides digital and technology-related services, which may include:",
    ],
    items: [
      "Website design and development.",
      "Frontend and backend development.",
      "Business website development.",
      "Website redesign and maintenance.",
      "Technical Search Engine Optimization (SEO).",
      "Generative Engine Optimization (GEO).",
      "Answer Engine Optimization (AEO).",
      "Website performance optimization.",
      "Technical consultation and related digital solutions.",
    ],
    ending:
      "The availability, scope, and pricing of services may vary depending on individual project requirements.",
  },
  {
    title: "Use of Our Website",
    paragraphs: ["By using our website, you agree that you will:"],
    items: [
      "Provide accurate and complete information when submitting inquiries.",
      "Use the website only for lawful purposes.",
      "Not attempt to damage, disrupt, or gain unauthorized access to our systems.",
      "Not upload or transmit malicious code, spam, or harmful content.",
      "Not misuse our website, services, or communication channels.",
    ],
    ending:
      "We reserve the right to restrict access if we reasonably believe these terms have been violated.",
  },
  {
    title: "Client Responsibilities",
    paragraphs: ["Clients engaging our services agree to:"],
    items: [
      "Provide accurate project requirements and necessary information.",
      "Supply all required content, images, branding materials, and credentials.",
      "Ensure they have permission to use any materials provided to us.",
      "Review project progress and provide feedback within reasonable timeframes.",
      "Make payments according to the agreed project terms.",
    ],
    ending:
      "Delays in providing information, approvals, or materials may affect project delivery timelines.",
  },
  {
    title: "Project Scope and Delivery",
    paragraphs: [
      "Project requirements, deliverables, timelines, and pricing will be discussed and agreed upon before work begins.",
      "Any additional features, revisions, or requirements outside the original project scope may involve additional charges and delivery time.",
      "Estimated delivery dates are provided in good faith but are not guaranteed unless explicitly agreed in writing.",
    ],
  },
  {
    title: "Payments and Refund Policy",
    paragraphs: [
      "Payment terms will be communicated and agreed upon before the commencement of a project.",
      "Depending on the project, payments may involve an advance payment, milestone-based payments, or full payment.",
      "Once work has commenced, payments for completed work and resources already allocated may be non-refundable, subject to applicable law and the individual project agreement.",
      "Any refund requests will be evaluated based on the agreed terms, work completed, and applicable legal requirements.",
    ],
  },
  {
    title: "Intellectual Property Rights",
    paragraphs: ["Unless otherwise agreed in writing:"],
    items: [
      "Clients retain ownership of original materials they provide.",
      "Upon receipt of full payment, ownership of specifically commissioned final deliverables will be transferred to the client, subject to third-party licenses and other applicable restrictions.",
      "VedanAI retains ownership of its pre-existing tools, frameworks, reusable components, development methods, and internal resources.",
      "Third-party software, libraries, fonts, images, and other licensed materials remain subject to their respective license terms.",
    ],
    ending:
      "Neither party may use the other party's intellectual property without appropriate permission.",
  },
  {
    title: "SEO, GEO and AEO Disclaimer",
    paragraphs: [
      "VedanAI may provide SEO, GEO, and AEO optimization services intended to improve website discoverability, technical performance, search visibility, and content accessibility.",
      "However, we do not guarantee:",
    ],
    items: [
      "Specific Google search rankings.",
      "Immediate search engine indexing.",
      "Featured snippets or rich search results.",
      "Inclusion or recommendations by AI search engines.",
      "A specific amount of organic traffic, leads, or sales.",
    ],
    ending:
      "Search engines and AI platforms use independent algorithms and policies that are outside our control. Our services are intended to improve technical and content-related factors, not guarantee specific outcomes.",
  },
  {
    title: "Website Availability",
    paragraphs: [
      "We aim to maintain website availability and provide reliable services.",
      "However, we do not guarantee uninterrupted access or error-free operation.",
      "We may temporarily suspend website access for maintenance, security updates, technical issues, or circumstances beyond our reasonable control.",
    ],
  },
  {
    title: "Third-Party Services and Links",
    paragraphs: [
      "Our website or services may contain links to third-party websites, tools, platforms, or services.",
      "We do not control or take responsibility for the availability, accuracy, security, or privacy practices of third-party websites.",
      "Your use of third-party services is subject to their respective terms and policies.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by applicable law, VedanAI shall not be liable for indirect, incidental, special, or consequential damages arising from the use of our website or services.",
      "We are not responsible for losses resulting from:",
    ],
    items: [
      "Third-party service interruptions.",
      "Search engine algorithm changes.",
      "Unauthorized access caused by circumstances outside our reasonable control.",
      "Client-provided inaccurate information or materials.",
      "Improper use of delivered websites or software.",
    ],
    ending:
      "Nothing in these terms excludes liability that cannot legally be excluded under applicable law.",
  },
  {
    title: "Privacy and Data Protection",
    paragraphs: [
      "We respect your privacy.",
      "Information submitted through our contact forms or other communication channels may be used to:",
    ],
    items: [
      "Respond to inquiries.",
      "Discuss project requirements.",
      "Provide requested services.",
      "Communicate project-related updates.",
      "Maintain necessary business records.",
    ],
    ending:
      "We handle personal information in accordance with our Privacy Policy and applicable data protection laws. Please review our Privacy Policy for additional information about how personal information is collected and handled.",
  },
  {
    title: "Termination of Services",
    paragraphs: [
      "Either party may terminate a project or service according to the applicable project agreement.",
      "VedanAI reserves the right to suspend or discontinue services in cases involving:",
    ],
    items: [
      "Violation of these terms.",
      "Fraudulent or unlawful activities.",
      "Non-payment of agreed fees.",
      "Abusive or inappropriate conduct.",
    ],
    ending:
      "Outstanding payment obligations and applicable contractual responsibilities will survive termination.",
  },
  {
    title: "Changes to These Terms",
    paragraphs: [
      "We reserve the right to modify or update these Terms and Conditions at any time.",
      "Updated versions will be published on this page with a revised Last Updated date.",
      "Continued use of our website after changes are published constitutes acceptance of the updated terms, to the extent permitted by applicable law.",
    ],
  },
  {
    title: "Governing Law and Jurisdiction",
    paragraphs: [
      "These Terms and Conditions shall be governed by the laws of India.",
      "Any disputes arising in connection with these terms shall be subject to the jurisdiction of the competent courts in the applicable jurisdiction in India.",
    ],
  },
];

export default function TermsPage() {
  return (
    <article className="legal-page" aria-labelledby="terms-heading">
      <header className="legal-page__header">
        <p className="legal-page__eyebrow">Legal Information</p>
        <h1 id="terms-heading">Terms and Conditions</h1>
        <p>
          These terms govern your use of the VedanAI website and services.
        </p>
        <dl className="legal-page__dates">
          <div>
            <dt>Effective Date</dt>
            <dd>December 2, 2026</dd>
          </div>
          <div>
            <dt>Last Updated</dt>
            <dd>December 2, 2026</dd>
          </div>
        </dl>
      </header>

      <div className="legal-page__content">
        {sections.map(({ title, paragraphs, items, ending }, index) => (
          <section className="legal-section" key={title}>
            <h2>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {title}
            </h2>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {items && (
              <ul>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {ending && <p>{ending}</p>}
          </section>
        ))}

        <section className="legal-section" aria-labelledby="terms-contact-heading">
          <h2 id="terms-contact-heading">
            <span>16</span>
            Contact Information
          </h2>
          <p>If you have any questions regarding these Terms and Conditions, please contact us:</p>
          <address>
            <strong>Business:</strong> VedanAI<br />
            <strong>Website:</strong>{" "}
            <a href="https://vedanai.pages.dev/">https://vedanai.pages.dev/</a><br />
            <strong>Email:</strong>{" "}
            <a href="mailto:hello@vedanai.com">hello@vedanai.com</a>
          </address>
        </section>
      </div>
    </article>
  );
}
