import "../styles/legal.css";

const sections = [
  {
    title: "Introduction",
    paragraphs: [
      "Welcome to VedanAI.",
      "At VedanAI, we respect your privacy and are committed to protecting the personal information you share with us.",
      "This Privacy Policy explains how we collect, use, process, store, and protect your information when you visit our website, submit an inquiry, or use our services.",
      "By using our website, you acknowledge this Privacy Policy.",
    ],
  },
  {
    title: "Information We Collect",
    paragraphs: ["We may collect the following categories of information:"],
    subsections: [
      {
        title: "2.1 Personal Information",
        paragraphs: ["When you contact us or submit an inquiry, we may collect:"],
        items: [
          "Full name.",
          "Email address.",
          "Phone number, if provided.",
          "Company or business name.",
          "Project requirements and messages.",
          "Other information you voluntarily provide.",
        ],
      },
      {
        title: "2.2 Technical Information",
        paragraphs: [
          "When you visit our website, certain technical information may be collected automatically, depending on the services and technologies we use:",
        ],
        items: [
          "IP address.",
          "Browser type and version.",
          "Device information.",
          "Operating system.",
          "Pages visited.",
          "Referring website.",
          "Date and time of access.",
        ],
        ending:
          "We collect only information that is reasonably necessary for operating and improving our website and services.",
      },
    ],
  },
  {
    title: "How We Use Your Information",
    paragraphs: ["We may use collected information for the following purposes:"],
    items: [
      "Responding to inquiries and business requests.",
      "Understanding project requirements.",
      "Providing website development and digital services.",
      "Communicating with clients and potential clients.",
      "Improving website functionality and user experience.",
      "Maintaining website security.",
      "Preventing spam, fraud, and unauthorized activities.",
      "Complying with applicable legal obligations.",
    ],
    ending:
      "We do not intentionally collect more personal information than necessary for these purposes.",
  },
  {
    title: "Contact Forms and Email Communication",
    paragraphs: [
      "When you submit information through our website's contact forms, the information you provide may be processed and transmitted through our email communication infrastructure.",
      "We use submitted information to respond to your inquiries and discuss potential projects.",
      "Please avoid submitting passwords, financial account details, sensitive personal information, or other confidential information through our contact forms.",
    ],
  },
  {
    title: "Cookies and Similar Technologies",
    paragraphs: [
      "Our website may use cookies or similar technologies to improve functionality and understand website usage.",
      "These technologies may be used to:",
    ],
    items: [
      "Maintain website functionality.",
      "Understand visitor interactions.",
      "Improve website performance.",
      "Analyze website traffic, if analytics tools are enabled.",
    ],
    ending:
      "You can manage or disable cookies through your browser settings. Disabling certain cookies may affect some website functionality.",
  },
  {
    title: "Third-Party Services",
    paragraphs: [
      "We may use third-party services to operate, maintain, and improve our website and business operations.",
      "These services may include:",
    ],
    items: [
      "Website hosting and deployment providers.",
      "Email delivery providers.",
      "Website analytics providers, if enabled.",
      "Security and spam prevention services.",
      "External links and integrated services.",
    ],
    ending:
      "These providers may process certain information according to their own privacy policies and contractual obligations. We do not control the independent privacy practices of third-party services.",
  },
  {
    title: "Information Sharing and Disclosure",
    paragraphs: [
      "We do not sell your personal information.",
      "We may share information only when reasonably necessary:",
    ],
    items: [
      "With trusted service providers who support our operations.",
      "To respond to legal requests or comply with applicable laws.",
      "To protect our rights, website, users, or business.",
      "With your consent or at your direction.",
    ],
    ending:
      "We take reasonable steps to ensure that information is shared only for legitimate purposes.",
  },
  {
    title: "Data Storage and Security",
    paragraphs: [
      "We take reasonable technical and organizational measures to protect personal information against unauthorized access, loss, misuse, alteration, or disclosure.",
      "However, no method of electronic transmission or storage is completely secure.",
      "We cannot guarantee absolute security of information transmitted over the internet.",
      "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, subject to applicable legal requirements.",
    ],
  },
  {
    title: "Data Retention",
    paragraphs: [
      "We retain information according to its purpose and applicable legal obligations.",
      "For example:",
    ],
    items: [
      "Inquiry information may be retained to respond to requests and manage business communications.",
      "Client-related information may be retained for project management and necessary business records.",
      "Technical information may be retained according to the retention settings of the relevant service providers.",
    ],
    ending:
      "When information is no longer required, we take reasonable steps to delete or anonymize it, where appropriate and legally permitted.",
  },
  {
    title: "Your Privacy Rights",
    paragraphs: [
      "Subject to applicable law, you may have the right to:",
    ],
    items: [
      "Request access to your personal information.",
      "Request correction of inaccurate information.",
      "Request deletion of personal information.",
      "Withdraw consent where processing is based on consent.",
      "Raise concerns about how your information is handled.",
      "Request information about the processing of your personal data.",
    ],
    ending:
      "To exercise applicable rights, please contact us using the details provided below. We may need to verify your identity before processing certain requests.",
  },
  {
    title: "Children's Privacy",
    paragraphs: [
      "Our website and services are not specifically directed toward children.",
      "We do not knowingly collect personal information from children in violation of applicable laws.",
      "If you believe a child has provided personal information without appropriate authorization, please contact us so that we can take appropriate action.",
    ],
  },
  {
    title: "External Website Links",
    paragraphs: [
      "Our website may contain links to external websites or third-party platforms.",
      "We are not responsible for the privacy policies, content, or security practices of those websites.",
      "We encourage visitors to review the privacy policies of external websites before sharing personal information.",
    ],
  },
  {
    title: "International Data Processing",
    paragraphs: [
      "Some third-party service providers may process or store information on servers located outside India.",
      "Where applicable, we take reasonable steps to ensure that such processing is conducted in accordance with applicable data protection requirements.",
    ],
  },
  {
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes in our services, technologies, business practices, or legal requirements.",
      "Any updates will be published on this page with a revised Last Updated date.",
      "We encourage visitors to review this page periodically.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <article className="legal-page" aria-labelledby="privacy-heading">
      <header className="legal-page__header">
        <p className="legal-page__eyebrow">Legal Information</p>
        <h1 id="privacy-heading">Privacy Policy</h1>
        <p>
          Learn how VedanAI collects, uses, and protects information when you
          visit our website or use our services.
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
        {sections.map(({ title, paragraphs, items, ending, subsections }, index) => (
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
            {subsections?.map(({ title: subsectionTitle, paragraphs: subsectionParagraphs, items: subsectionItems, ending: subsectionEnding }) => (
              <div className="legal-section__subsection" key={subsectionTitle}>
                <h3>{subsectionTitle}</h3>
                {subsectionParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <ul>
                  {subsectionItems.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {subsectionEnding && <p>{subsectionEnding}</p>}
              </div>
            ))}
          </section>
        ))}

        <section className="legal-section" aria-labelledby="privacy-contact-heading">
          <h2 id="privacy-contact-heading">
            <span>15</span>
            Contact Us
          </h2>
          <p>
            If you have questions, concerns, or requests regarding this Privacy
            Policy or your personal information, please contact us:
          </p>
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
