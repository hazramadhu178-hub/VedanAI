import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowIcon, ButtonLink, SectionLabel } from "../components/Shared.jsx";
import { servicesBySlug } from "../serviceCatalog.js";
import "../styles/services.css";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = servicesBySlug[slug];

  if (!service) return <Navigate to="/services" replace />;

  return (
    <article className="service-detail" aria-labelledby="service-detail-heading">
      <div className="site-container service-detail__inner">
        <nav className="service-detail__breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/services">Services</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{service.name}</span>
        </nav>

        <header className="service-detail__hero" data-reveal>
          <SectionLabel>{service.eyebrow || "VedanAI Services"}</SectionLabel>
          <h1 id="service-detail-heading">{service.title}</h1>
          {(service.introParagraphs || [service.intro]).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="service-detail__actions">
            <ButtonLink to="/contact">
              {service.primaryCta || "DISCUSS A PROJECT"}
            </ButtonLink>
            <Link className="services-ghost-button" to="/services">
              {service.secondaryCta || "All services"} <ArrowIcon />
            </Link>
          </div>
        </header>

        {service.staticWebsiteContent ? (
          <div className="service-detail__content">
            <section
              className="service-detail__content-section"
              aria-labelledby="static-build-heading"
            >
              <h2 id="static-build-heading">What We Build</h2>
              <div className="service-detail__content-grid">
                {service.staticWebsiteContent.buildTypes.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul>
                      {item.items.map((listItem) => <li key={listItem}>{listItem}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="static-included-heading"
            >
              <h2 id="static-included-heading">
                What's Included in Our Static Website Development?
              </h2>
              <div className="service-detail__content-grid service-detail__content-grid--three">
                {service.staticWebsiteContent.included.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="static-advantages-heading"
            >
              <h2 id="static-advantages-heading">Why Choose a Static Website?</h2>
              <div className="service-detail__content-grid">
                {service.staticWebsiteContent.advantages.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="static-technologies-heading"
            >
              <h2 id="static-technologies-heading">Technologies We Use</h2>
              <p className="service-detail__content-lead">
                VedanAI uses established frontend technologies to create static websites
                according to the project's requirements.
              </p>
              <div className="service-detail__content-grid service-detail__content-grid--three">
                {service.staticWebsiteContent.technologies.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
              <p className="service-detail__content-note">
                {service.staticWebsiteContent.technologyNote}
              </p>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="static-process-heading"
            >
              <h2 id="static-process-heading">Our Development Process</h2>
              <ol className="service-detail__process-list">
                {service.staticWebsiteContent.process.map((step) => (
                  <li className="service-detail__process-card" key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="static-audiences-heading"
            >
              <h2 id="static-audiences-heading">Who Needs a Static Website?</h2>
              <p className="service-detail__content-lead">
                Static websites are particularly suitable for:
              </p>
              <div className="service-detail__content-grid service-detail__content-grid--three">
                {service.staticWebsiteContent.audiences.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        ) : service.backendDevelopmentContent ? (
          <div className="service-detail__content">
            <section
              className="service-detail__content-section"
              aria-labelledby="backend-build-heading"
            >
              <h2 id="backend-build-heading">What We Build</h2>
              <div className="service-detail__content-grid">
                {service.backendDevelopmentContent.buildTypes.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul>
                      {item.items.map((listItem) => <li key={listItem}>{listItem}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="backend-included-heading"
            >
              <h2 id="backend-included-heading">
                What's Included in Our Backend Development Services
              </h2>
              <p className="service-detail__content-lead">
                Depending on your project requirements, our backend development
                services can include:
              </p>
              <div className="service-detail__content-grid service-detail__content-grid--three">
                {service.backendDevelopmentContent.included.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="backend-technologies-heading"
            >
              <h2 id="backend-technologies-heading">Technologies We Use</h2>
              <p className="service-detail__content-lead">
                VedanAI uses the following backend technologies to develop
                server-side applications.
              </p>
              <div className="service-detail__content-grid service-detail__content-grid--three">
                {service.backendDevelopmentContent.technologies.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
              <p className="service-detail__content-note">
                {service.backendDevelopmentContent.technologyNote}
              </p>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="backend-architecture-heading"
            >
              <h2 id="backend-architecture-heading">How Backend Development Works</h2>
              <p className="service-detail__content-lead">
                {service.backendDevelopmentContent.architectureIntro}
              </p>
              <div className="service-detail__content-grid service-detail__content-grid--three">
                {service.backendDevelopmentContent.architecture.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
              <p className="service-detail__content-note">
                {service.backendDevelopmentContent.architectureNote}
              </p>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="backend-process-heading"
            >
              <h2 id="backend-process-heading">Our Backend Development Process</h2>
              <ol className="service-detail__process-list">
                {service.backendDevelopmentContent.process.map((step) => (
                  <li className="service-detail__process-card" key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="backend-audiences-heading"
            >
              <h2 id="backend-audiences-heading">Who Needs Backend Development?</h2>
              <div className="service-detail__content-grid service-detail__content-grid--three">
                {service.backendDevelopmentContent.audiences.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        ) : service.seoContent ? (
          <div className="service-detail__content">
            <section
              className="service-detail__content-section"
              aria-labelledby="seo-offers-heading"
            >
              <h2 id="seo-offers-heading">What We Offer</h2>
              <div className="service-detail__content-grid">
                {service.seoContent.offers.map((offer) => (
                  <article className="service-detail__content-card" key={offer.title}>
                    <h3>{offer.title}</h3>
                    <p>{offer.description}</p>
                    <ul>
                      {offer.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    {offer.note && <p>{offer.note}</p>}
                  </article>
                ))}
              </div>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="seo-differences-heading"
            >
              <h2 id="seo-differences-heading">
                SEO, GEO &amp; AEO: What's the Difference?
              </h2>
              <div className="service-detail__content-grid service-detail__content-grid--three">
                {service.seoContent.differences.map((item) => (
                  <article className="service-detail__content-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
              <p className="service-detail__content-note">
                {service.seoContent.differencesNote}
              </p>
            </section>

            <section
              className="service-detail__deliverables"
              aria-labelledby="seo-included-heading"
            >
              <h2 id="seo-included-heading">What's Included in Our SEO Services?</h2>
              <p className="service-detail__content-lead">
                Depending on your selected service and project requirements, our work
                may include:
              </p>
              <ul>
                {service.seoContent.included.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="service-detail__content-note">
                {service.seoContent.includedNote}
              </p>
            </section>

            <section
              className="service-detail__content-section"
              aria-labelledby="seo-process-heading"
            >
              <h2 id="seo-process-heading">Our SEO &amp; Digital Growth Process</h2>
              <ol className="service-detail__process-list">
                {service.seoContent.process.map((step) => (
                  <li className="service-detail__process-card" key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section
              className="service-detail__target"
              aria-labelledby="seo-audiences-heading"
            >
              <h2 id="seo-audiences-heading">Who Needs SEO, GEO &amp; AEO Services?</h2>
              <ul>
                {service.seoContent.audiences.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>
        ) : (
          <div className="service-detail__sections">
            {service.sections.map((section) => (
              <section className="service-detail__section" key={section.title}>
                <h2>{section.title}</h2>
                <ul>
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            ))}
          </div>
        )}

        {service.categories && (
          <section className="service-detail__categories" aria-labelledby="web-categories-heading">
            <h2 id="web-categories-heading">Choose the right web development category</h2>
            <div className="service-detail__category-grid">
              {service.categories.map((category) => (
                <article className="service-detail__category" key={category.title}>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {service.deliverables && (
          <section className="service-detail__deliverables" aria-labelledby="web-deliverables-heading">
            <h2 id="web-deliverables-heading">Development deliverables</h2>
            <ul>
              {service.deliverables.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        )}

        {service.targetClients && (
          <section className="service-detail__target" aria-labelledby="web-target-heading">
            <h2 id="web-target-heading">Who this service is for</h2>
            <ul>
              {service.targetClients.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        )}

        {service.process && (
          <section className="service-detail__process" aria-labelledby="web-process-heading">
            <h2 id="web-process-heading">Development process</h2>
            <ol>
              {service.process.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {service.stack && (
          <section className="service-detail__stack" aria-labelledby="web-stack-heading">
            <h2 id="web-stack-heading">Technology stack</h2>
            <ul>
              {service.stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        )}

        {!service.staticWebsiteContent &&
          !service.backendDevelopmentContent &&
          !service.seoContent && (
          <section className="service-detail__technology">
            <h2>{service.slug === "web-development" ? "Implementation approach" : "Technology and implementation"}</h2>
            <p>{service.technologyNote}</p>
          </section>
        )}

        <section className="service-detail__faq" aria-labelledby="service-faq-heading">
          <SectionLabel>Questions</SectionLabel>
          <h2 id="service-faq-heading">Frequently Asked Questions</h2>
          <div className="service-detail__faq-list">
            {service.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <aside className="service-detail__cta">
          <div>
            <h2>{service.cta?.title || "Have a project in mind?"}</h2>
            <p>
              {service.cta?.description ||
                "Share your requirements and discuss whether this service fits your project."}
            </p>
            {service.cta?.detail && <p>{service.cta.detail}</p>}
          </div>
          <div className="service-detail__cta-actions">
            <ButtonLink to="/contact">
              {service.cta?.button || "CONTACT VEDANAI"}
            </ButtonLink>
            {service.cta?.secondaryButton && (
              <Link className="services-ghost-button" to="/contact">
                {service.cta.secondaryButton} <ArrowIcon />
              </Link>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}
