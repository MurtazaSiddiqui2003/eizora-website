import { caseStudies } from "./work/case-studies";
import ProjectPreview from "./components/ProjectPreview";

const featuredProducts = [
  { name: "Size Guide Studio", type: "E-COMMERCE UTILITY", status: "IN DEVELOPMENT", description: "Create clean, consistent size charts for modern online stores.", href: null, mark: "SIZE / 01" },
  { name: "Murimagine", type: "CREATIVE TOOL", status: "PERSONAL TOOL · EVOLVING", description: "An image-generation workspace for product and creative visual concepts.", href: null, mark: "MURI / 02" },
];

const featuredStudios = [
  { name: "Product Studio", type: "AI PRODUCT IMAGERY", status: "DEPLOYED · EVOLVING", description: "Create product photography concepts and visual variations from ordinary product images.", href: "https://eizora-product-studio.vercel.app", number: "01" },
  { name: "Content Studio", type: "CONTENT & SEO", status: "DEPLOYED · EVOLVING", description: "Plan and create structured content for brands, websites, and search discovery.", href: "https://eizora-content-studio.vercel.app", number: "02" },
  { name: "CRO Studio", type: "CONVERSION OPTIMIZATION", status: "DEPLOYED · EVOLVING", description: "Inspect storefront experiences and organize practical conversion improvements.", href: "https://eizora-cro-studio.vercel.app", number: "03" },
  { name: "Social Studio", type: "SOCIAL MEDIA WORKFLOW", status: "DEPLOYED · EVOLVING", description: "Plan, create, and organize social content across brand channels.", href: "https://eizora-social-studio.vercel.app", number: "04" },
  { name: "AI Studio", type: "AI RESEARCH & WORKFLOWS", status: "DEPLOYED · EVOLVING", description: "An evolving workspace for AI-powered research, model exploration, and useful workflows.", href: null, number: "05" },
  { name: "Shopify Studio", type: "STOREFRONT ASSETS", status: "ACTIVE BUILD", description: "A growing library of reusable storefront sections, product experiences, and page templates.", href: "/shopify-studio", number: "06" },
];

const services = [
  ["01", "Shopify development", "Storefronts with a clear point of view, built around the way your customers actually shop."],
  ["02", "Custom websites", "Fast, considered websites that give growing businesses a stronger digital home."],
  ["03", "E-commerce refinement", "Sharper product pages, smoother journeys, and practical improvements to the details that matter."],
  ["04", "Landing pages", "Focused pages that make your offer easier to understand — and easier to act on."],
];

const steps = [
  ["01", "Listen first", "We get to know the business, the people it serves, and what needs to change."],
  ["02", "Make with intent", "We design and build around the real brief. No unnecessary layers, no mystery."],
  ["03", "Leave it better", "We test, refine, and hand over work you can confidently move forward with."],
];

export default function Home() {
  return (
    <main id="top">
      <header className="masthead">
        <a className="wordmark" href="#top" aria-label="Eizora Labs home"><span className="mark">E</span><span>EIZORA<span className="wordmark-light"> LABS</span></span></a>
        <nav aria-label="Main navigation"><a href="#products">Products</a><a href="#studios">Studios</a><a href="#shopify-assets">Shopify Assets</a><a href="/services">Services</a><a href="/portfolio">Work</a></nav>
        <a className="masthead-cta" href="/start-project">Start a project <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-kicker"><span className="kicker-line" /> DIGITAL PRODUCTS & TECHNOLOGY STUDIO <span className="hero-location">KARACHI · WORKING EVERYWHERE</span></div>
        <div className="hero-title-wrap">
          <h1>Make digital<br /><em>mean</em> business<span className="hero-period">.</span></h1>
          <div className="hero-aside"><span className="aside-index">[ E / 001 ]</span><p>We turn good ideas into useful digital experiences — built with clarity, craft, and a healthy respect for the details.</p><a href="/ecosystem">Explore the Eizora ecosystem <span>↗</span></a></div>
        </div>
        <div className="hero-bottom">
          <span>STRATEGY / DESIGN / DEVELOPMENT</span>
          <span className="hero-stamp">BUILT TO BE USEFUL<span>®</span></span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="art-core" /><div className="art-ring ring-a" /><div className="art-ring ring-b" /><div className="art-cross">E</div><div className="art-caption">FORM FOLLOWS<br />FUNCTION.</div><div className="art-number">001—026</div></div>
      </section>

      <div className="signal-marquee" aria-label="Eizora builds digital products, studios, and storefront systems"><div className="signal-marquee-track"><span>PRODUCTS</span><b>✳</b><span>PLATFORMS</span><b>✳</b><span>STOREFRONTS</span><b>✳</b><span>EXPERIENCES</span><b>✳</b><span>PRODUCTS</span><b>✳</b><span>PLATFORMS</span><b>✳</b><span>STOREFRONTS</span><b>✳</b><span>EXPERIENCES</span><b>✳</b></div></div>\n\n      <section className="home-spotlight-section" id="built-here">
        <div className="section-topline"><span>01 / BUILT INSIDE EIZORA</span><span>PRODUCTS · STUDIOS · STOREFRONT SYSTEMS</span></div>
        <div className="spotlight-heading"><h2>Ideas are easy.<br /><em>We build the useful part.</em></h2><p>Our own products and focused studios turn real workflows into tools people can put to work.</p></div>
        <div className="spotlight-grid">
          <a className="spotlight-card spotlight-product" href="https://eizora-product-studio.vercel.app" target="_blank" rel="noreferrer">
            <div className="spotlight-card-meta"><span>01 / PRODUCT STUDIO</span><span>LIVE WORKSPACE ↗</span></div>
            <div className="spotlight-product-ui"><div className="spotlight-ui-sidebar"><b>E /</b><i></i><i></i><i></i><i></i></div><div className="spotlight-ui-main"><div className="spotlight-ui-top"><span>PRODUCT WORKSPACE</span><b>NEW PROJECT +</b></div><div className="spotlight-ui-title">Make the product<br /><em>the centrepiece.</em></div><div className="spotlight-ui-bottom"><span>IMAGE INPUT</span><span>VISUAL DIRECTION</span><span>GENERATE ↗</span></div></div></div>
            <div className="spotlight-card-foot"><div><span>AI PRODUCT IMAGERY</span><h3>Product Studio</h3></div><span className="spotlight-arrow">↗</span></div>
          </a>
          <a className="spotlight-card spotlight-cro" href="https://eizora-cro-studio.vercel.app" target="_blank" rel="noreferrer">
            <div className="spotlight-card-meta"><span>02 / CRO STUDIO</span><span>LIVE WORKSPACE ↗</span></div>
            <div className="spotlight-cro-ui"><div className="spotlight-cro-top"><b>STORE REVIEW</b><span>01 / OVERVIEW</span></div><div className="spotlight-cro-score"><strong>UX</strong><div><i></i><i></i><i></i><i></i><i></i></div></div><div className="spotlight-cro-lines"><i></i><i></i><i></i></div><div className="spotlight-cro-tags"><span>OBSERVED</span><span>OPPORTUNITIES</span><span>PRIORITIES</span></div></div>
            <div className="spotlight-card-foot"><div><span>CONVERSION EXPERIENCE</span><h3>CRO Studio</h3></div><span className="spotlight-arrow">↗</span></div>
          </a>
          <a className="spotlight-card spotlight-shopify" href="/shopify-studio">
            <div className="spotlight-card-meta"><span>03 / SHOPIFY STUDIO</span><span>EXPLORE LIBRARY ↗</span></div>
            <div className="spotlight-shop-ui"><div className="spotlight-shop-nav"><b>YOUR BRAND</b><span>SHOP&nbsp;&nbsp; ABOUT&nbsp;&nbsp; JOURNAL</span><i>BAG (0)</i></div><div className="spotlight-shop-main"><div><small>DESIGNED FOR EVERY DAY</small><strong>Make room<br />for better.</strong><span>DISCOVER THE COLLECTION ↗</span></div><div className="spotlight-shop-product"></div></div><div className="spotlight-shop-foot">01 / FEATURED COLLECTION <span>BUILT WITH INTENTION</span></div></div>
            <div className="spotlight-card-foot"><div><span>SHOPIFY LIQUID COMPONENTS</span><h3>Shopify Studio</h3></div><span className="spotlight-arrow">↗</span></div>
          </a>
        </div>
      </section>





      <section className="work-section" id="work">
        <div className="section-topline"><span>02 / SELECTED WORK</span><span>BUILT, NOT JUST IMAGINED</span></div>
        <div className="work-heading"><h2>Work with<br /><em>a point of view.</em></h2><p>A mix of live builds and visual explorations. Every project is clearly identified — because good work deserves honest context.</p></div>
        <div className="featured-work-grid">
          {["sterling-bloom", "crc-core", "naeem-impex", "forme"].map((slug) => {
            const project = caseStudies[slug];
            return (
              <article className="featured-work-card" key={slug}>
                <ProjectPreview url={project.url} title={project.title} />
                <div className="featured-work-info">
                  <div><span className="project-type">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p></div>
                  <a href={`/work/${slug}`} className="featured-work-detail">PROJECT DETAILS ↗</a>
                </div>
              </article>
            );
          })}
        </div>
        <div className="work-archive-cta"><a href="/portfolio">SEE MORE WORK <span>↗</span></a><p>Explore the wider collection of projects, concepts, and experiments.</p></div>
      </section>


      <section className="home-products-section" id="products">
        <div className="section-topline"><span>03 / DIGITAL PRODUCTS</span><a href="/ecosystem#products">VIEW THE ECOSYSTEM ↗</a></div>
        <div className="home-ecosystem-heading"><h2>Useful things.<br /><em>Made real.</em></h2><p>Not just client projects. We build our own tools and products to solve specific problems in the digital world.</p></div>
        <div className="home-product-grid">{featuredProducts.map((item, i) => <article className="home-product-card" key={item.name}>
          <div className="home-product-art"><span>{item.mark}</span><strong>{item.name.split(" ")[0]}<i>.</i></strong><small>{item.type}</small></div>
          <div className="home-ecosystem-card-meta"><span>{item.type}</span><span>{item.status}</span></div>
          <h3>{item.name}</h3><p>{item.description}</p>
          {item.href ? <a href={item.href} target="_blank" rel="noreferrer">EXPLORE PRODUCT ↗</a> : <span className="home-card-coming">OVERVIEW COMING SOON</span>}
        </article>)}</div>
      </section>

      <section className="home-studios-section" id="studios">
        <div className="section-topline"><span>04 / SPECIALIZED STUDIOS</span><a href="/ecosystem#studios">ALL STUDIOS & DETAILS ↗</a></div>
        <div className="home-ecosystem-heading"><h2>Different tools.<br /><em>One mindset.</em></h2><p>Focused workspaces built around the real workflows businesses need—from product imagery and content to conversion and social.</p></div>
        <div className="home-studio-grid">{featuredStudios.map((item) => <article className="home-studio-card" key={item.name}>
          <div className="home-studio-card-top"><span>{item.number} / STUDIO</span><span>{item.status}</span></div>
          <div><span className="home-studio-type">{item.type}</span><h3>{item.name}</h3><p>{item.description}</p></div>
          {item.href ? (item.href.startsWith("/") ? <a href={item.href}>EXPLORE STUDIO ↗</a> : <a href={item.href} target="_blank" rel="noreferrer">OPEN STUDIO ↗</a>) : <span className="home-card-coming">OVERVIEW COMING SOON</span>}
        </article>)}</div>
      </section>

      <section className="home-shopify-section" id="shopify-assets">
        <div className="section-topline"><span>05 / SHOPIFY ASSETS</span><a href="/shopify-studio">EXPLORE THE CATALOGUE ↗</a></div>
        <div className="home-shopify-inner"><div><span className="home-studio-type">EIZORA SHOPIFY STUDIO</span><h2>Better storefronts.<br /><em>One section at a time.</em></h2><p>Reusable Shopify Liquid sections, product-page experiences, cart components, and complete storefront templates—built as a growing asset library.</p><a href="/shopify-studio">EXPLORE THE COMPONENT LIBRARY ↗</a></div><div className="home-shopify-counts"><div><strong>05</strong><span>ASSET CATEGORIES</span></div><div><strong>23</strong><span>LIQUID SECTIONS</span></div><div><strong>04</strong><span>PAGE TEMPLATES</span></div></div></div>
      </section>



      <section className="intro-band">
        <div className="section-index">06 / THE POINT OF VIEW</div>
        <div className="intro-copy"><p>Good digital work is not decoration. It should make things <em>clearer, easier, faster</em> — for the people using it and the people running the business.</p><span>That’s the standard we work towards.</span></div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-topline"><span>07 / WHAT WE DO</span><a href="/services">EXPLORE SERVICES ↗</a></div>
        <div className="section-heading-row"><h2>Build the<br /><em>right thing.</em></h2><p>From the first click to the final checkout, we make digital touchpoints work harder for the brands behind them.</p></div>
        <div className="service-list">{services.map(([n, title, desc]) => <a className="service-row" href="/services" key={n}><span className="row-number">{n}</span><h3>{title}</h3><p>{desc}</p><span className="row-arrow">↗</span></a>)}</div>
      </section>

      <section className="approach-section">
        <div className="section-topline"><span>08 / THE METHOD</span><span>NO SMOKE. NO MIRRORS.</span></div>
        <div className="approach-layout"><h2>Clear heads.<br /><em>Good work.</em></h2><div className="steps">{steps.map(([n, title, desc]) => <article className="step" key={n}><span>{n} /</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div></div>
      </section>

      <section className="studio-section" id="studio">
        <div className="studio-graphic"><span className="studio-e">E</span><span className="studio-graphic-note">INDEPENDENT BY NATURE<br />INTENTIONAL BY DESIGN</span></div>
        <div className="studio-copy"><div className="section-index">09 / THE STUDIO</div><h2>Small studio.<br /><em>Wide lens.</em></h2><p>Eizora Labs is an independent digital studio founded by Murtaza Siddiqui. We bring design thinking and hands-on development together to help growing businesses build a stronger presence online.</p><p>We believe in useful ideas, honest collaboration, and making every detail earn its place.</p><div className="founder-line"><span>MURTAZA SIDDIQUI</span><span>FOUNDER / BUILDER</span></div></div>
      </section>

      <section className="ecosystem-home-promo"><div className="section-topline"><span>10 / THE EIZORA ECOSYSTEM</span><a href="/ecosystem">EXPLORE PRODUCTS & STUDIOS ↗</a></div><div className="ecosystem-home-promo-inner"><h2>Built to be<br /><em>useful.</em></h2><p>Explore our digital products, specialized studios, and growing library of Shopify storefront assets — all under one roof.</p><a href="/ecosystem">Explore the ecosystem <span>↗</span></a></div></section>

      <section className="contact-section" id="contact"><div className="section-topline"><span>11 / YOUR NEXT MOVE</span><span>GOOD THINGS START WITH A CONVERSATION</span></div><div className="contact-main"><h2>Have a good<br />one in <em>mind?</em></h2><div className="contact-right"><p>Tell us what you’re building, fixing, or figuring out. We’ll bring curiosity and a practical point of view.</p><a className="contact-link" href="/start-project">Tell us about your project <span>↗</span></a><a className="contact-whatsapp" href="https://wa.me/923099864045" target="_blank" rel="noreferrer">Or message us on WhatsApp ↗</a></div></div></section>

      <footer className="footer"><a className="footer-brand" href="#top">EIZORA LABS<span>®</span></a><span>DIGITAL PRODUCTS & TECHNOLOGY STUDIO</span><div><a href="/services">SERVICES ↗</a><a href="/start-project">START A PROJECT ↗</a></div><small>© {new Date().getFullYear()} EIZORA LABS. MADE WITH INTENTION.</small></footer>
    </main>
  );
}
