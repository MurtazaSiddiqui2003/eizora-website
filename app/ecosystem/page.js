import Link from "next/link";

const products = [
  { name: "Murimagine", type: "Creative tool", status: "Personal tool / evolving", description: "An image-generation workspace focused on turning product and creative references into polished visual concepts.", href: null },
  { name: "Size Guide Studio", type: "E-commerce utility", status: "In development", description: "A practical size-chart creation workflow for stores that need clear, consistent product sizing.", href: "https://github.com/MurtazaSiddiqui2003/size-chart-studio" },
];

const studios = [
  { name: "Product Studio", tag: "AI product imagery", status: "Deployed · evolving", description: "Create product photography concepts and visual variations from ordinary product images.", href: "https://eizora-product-studio.vercel.app" },
  { name: "Content Studio", tag: "Content & SEO", status: "Deployed · evolving", description: "Plan and create structured content for brands, websites, and search discovery.", href: "https://eizora-content-studio.vercel.app" },
  { name: "CRO Studio", tag: "Conversion optimization", status: "Deployed · evolving", description: "Inspect storefront experiences, surface usability opportunities, and organize practical improvements.", href: "https://eizora-cro-studio.vercel.app" },
  { name: "Social Studio", tag: "Social media workflow", status: "Deployed · evolving", description: "A workspace for planning, creating, and organizing social content across brand channels.", href: "https://eizora-social-studio.vercel.app" },
  { name: "AI Studio", tag: "AI research & workflows", status: "Deployed · evolving", description: "An evolving home for AI-powered research, model exploration, and useful workflows.", href: "https://github.com/MurtazaSiddiqui2003/eizora-ai-studio" },
  { name: "Shopify Studio", tag: "Storefront assets", status: "Active build", description: "A growing library of reusable Shopify Liquid sections, product experiences, and storefront templates.", href: "https://github.com/MurtazaSiddiqui2003/Shopify-Liquid" },
];

const assetGroups = [
  { number: "01", title: "Storefront foundations", description: "Core sections for the first impression and structure of a storefront.", items: [
    ["Premium Hero", "sections/eizora-premium-hero.liquid", "A configurable hero section for key campaigns and storefront messaging."],
    ["Announcement Bar", "sections/eizora-announcement-bar.liquid", "A compact space for shipping updates, promotions, and store notices."],
    ["Product Benefits", "sections/eizora-product-benefits.liquid", "Present key product benefits in a clear, scannable layout."],
    ["Featured Collection", "sections/eizora-featured-collection.liquid", "Highlight a selected product collection on the homepage."],
    ["Product Gallery", "sections/eizora-product-gallery.liquid", "A dedicated product image presentation section."]
  ]},
  { number: "02", title: "Product storytelling & trust", description: "Help shoppers understand products, benefits, and the people behind the brand.", items: [
    ["Trust Badges", "sections/eizora-trust-badges.liquid", "Show reassurance points such as shipping, returns, and secure checkout."],
    ["Testimonials", "sections/eizora-testimonials.liquid", "Display customer feedback in a structured testimonial layout."],
    ["Before & After Slider", "sections/eizora-before-after.liquid", "An interactive visual comparison for suitable products and services."],
    ["Image with Text", "sections/eizora-image-with-text.liquid", "Pair editorial imagery with supporting brand or product copy."],
    ["FAQ Accordion", "sections/eizora-faq-accordion.liquid", "Organize common customer questions into expandable answers."]
  ]},
  { number: "03", title: "Product discovery & merchandising", description: "Make it easier to compare, discover, and explore products and collections.", items: [
    ["Product Comparison", "sections/eizora-product-comparison.liquid", "Compare selected product features in one view."],
    ["Product Recommendations", "sections/eizora-product-recommendations.liquid", "Surface related products to support further discovery."],
    ["Collection Banner", "sections/eizora-collection-banner.liquid", "Give collection pages a configurable visual introduction."],
    ["Featured Product", "sections/eizora-featured-product.liquid", "Give one selected product a dedicated promotional feature."],
    ["Blog Posts", "sections/eizora-blog-posts.liquid", "Show selected editorial content on storefront pages."]
  ]},
  { number: "04", title: "Product page experiences", description: "Useful interactions that support product evaluation and purchase decisions.", items: [
    ["Main Collection & Quick View", "sections/eizora-main-collection.liquid", "A collection grid with sorting, pagination, and optional product quick view."],
    ["Sticky Add to Cart", "sections/eizora-sticky-add-to-cart.liquid", "Keep an add-to-cart action accessible as shoppers scroll."],
    ["Product Details Tabs", "sections/eizora-product-tabs.liquid", "Organize specifications, details, and supporting product information."],
    ["Size Guide Modal", "sections/eizora-size-guide-modal.liquid", "Provide sizing information in an accessible modal experience."],
    ["Quantity Breaks", "sections/eizora-quantity-breaks.liquid", "Present quantity-based purchase options and incentives."]
  ]},
  { number: "05", title: "Cart experiences", description: "Cart-focused components to improve clarity and guide shoppers toward checkout.", items: [
    ["Cart Drawer", "sections/eizora-cart-drawer.liquid", "An AJAX cart drawer with quantity updates, removal, subtotal, and checkout."],
    ["Cart Progress Bar", "sections/eizora-cart-progress.liquid", "Show configurable cart subtotal milestones. Rewards must also be configured in Shopify."],
    ["Cart Recommendations", "sections/eizora-cart-recommendations.liquid", "Suggest selected or collection-based products around the cart experience."]
  ]}
];

const storefrontTemplates = [
  ["Starter Homepage", "templates/index.json", "A homepage composition using Eizora sections."],
  ["Product Page", "templates/product.eizora.json", "An alternate product-page layout with product-focused sections."],
  ["Collection Page", "templates/collection.eizora.json", "An alternate collection layout with grid and discovery features."],
  ["Campaign Landing Page", "templates/page.eizora-landing.json", "A landing-page composition for launches and campaigns."]
];

const githubFile = (path) => `https://github.com/MurtazaSiddiqui2003/Shopify-Liquid/blob/main/${path}`;

function Arrow() { return <span aria-hidden="true">↗</span>; }

function SectionLabel({ children }) {
  return <div className="ecosystem-label">{children}</div>;
}

function StudioCard({ item, index }) {
  return (
    <article className="ecosystem-card">
      <div className="ecosystem-card-top"><span>0{index + 1} / STUDIO</span><span className="ecosystem-status">{item.status}</span></div>
      <div><span className="ecosystem-tag">{item.tag}</span><h3>{item.name}</h3><p>{item.description}</p></div>
      <a href={item.href} target="_blank" rel="noreferrer">Explore studio <Arrow /></a>
    </article>
  );
}

export default function EcosystemPage() {
  return (
    <main className="ecosystem-page">
      <header className="ecosystem-nav">
        <Link className="wordmark" href="/"><span className="mark">E</span><span>EIZORA<span className="wordmark-light"> LABS</span></span></Link>
        <nav aria-label="Ecosystem navigation"><a href="#products">Products</a><a href="#studios">Studios</a><a href="#shopify-assets">Shopify assets</a></nav>
        <a className="masthead-cta" href="/start-project">Work with us <Arrow /></a>
      </header>

      <section className="ecosystem-hero">
        <SectionLabel>THE EIZORA ECOSYSTEM / 001</SectionLabel>
        <p className="ecosystem-eyebrow">DIGITAL PRODUCTS · SPECIALIZED STUDIOS · REUSABLE ASSETS</p>
        <h1>More than<br />a <em>studio.</em></h1>
        <div className="ecosystem-hero-bottom"><p>We build useful digital products, focused technology studios, and practical assets that help businesses move forward.</p><a href="#products">Explore the ecosystem ↓</a></div>
        <div className="ecosystem-orbit" aria-hidden="true"><span>E</span></div>
      </section>

      <section className="ecosystem-section" id="products">
        <div className="ecosystem-section-head"><SectionLabel>01 / DIGITAL PRODUCTS</SectionLabel><p>Focused tools designed to solve real, specific problems. Some are evolving; each is presented with its current status.</p></div>
        <h2>Useful by<br /><em>design.</em></h2>
        <div className="ecosystem-product-grid">{products.map((item, i) => <article className="ecosystem-product" key={item.name}><div className="ecosystem-product-art"><span>EZ / 0{i + 1}</span><strong>{item.name.split(" ")[0]}<i>.</i></strong><small>{item.type.toUpperCase()}</small></div><div className="ecosystem-card-top"><span>{item.type}</span><span className="ecosystem-status">{item.status}</span></div><h3>{item.name}</h3><p>{item.description}</p>{item.href ? <a href={item.href} target="_blank" rel="noreferrer">Explore product <Arrow /></a> : <span className="ecosystem-coming-soon">Product overview coming soon</span> }</article>)}</div>
      </section>

      <section className="ecosystem-section ecosystem-studios" id="studios">
        <div className="ecosystem-section-head"><SectionLabel>02 / SPECIALIZED STUDIOS</SectionLabel><p>Connected by one point of view, each studio focuses on a different part of the digital workflow.</p></div>
        <h2>Different tools.<br /><em>One mindset.</em></h2>
        <div className="ecosystem-studio-grid">{studios.map((item, i) => <StudioCard item={item} index={i} key={item.name} />)}</div>
      </section>

      <section className="ecosystem-section ecosystem-assets" id="shopify-assets">
        <div className="ecosystem-section-head"><SectionLabel>03 / SHOPIFY ASSETS</SectionLabel><p>A growing collection of reusable Liquid sections and page templates, built to make storefront work faster and more consistent.</p></div>
        <h2>Build better<br /><em>storefronts.</em></h2>
        <div className="ecosystem-assets-intro"><div><strong>Shopify Studio</strong><p>Reusable sections, product experiences, and complete storefront layouts.</p></div><a href="https://github.com/MurtazaSiddiqui2003/Shopify-Liquid" target="_blank" rel="noreferrer">Browse the GitHub library <Arrow /></a></div>
        <div className="ecosystem-catalogue">
          {assetGroups.map(group => <section className="ecosystem-asset-group" key={group.number}>
            <div className="ecosystem-asset-group-head"><span>{group.number} / ASSET CATEGORY</span><div><h3>{group.title}</h3><p>{group.description}</p></div></div>
            <div className="ecosystem-asset-cards">{group.items.map(([name, path, description]) => <article className="ecosystem-asset-card" key={path}>
              <div className="ecosystem-asset-card-top"><span>LIQUID SECTION</span><span>DRAFT · QA PENDING</span></div>
              <h4>{name}</h4><p>{description}</p>
              <a href={githubFile(path)} target="_blank" rel="noreferrer">View source <Arrow /></a>
            </article>)}</div>
          </section>)}
        </div>
        <div className="ecosystem-template-catalogue">
          <div className="ecosystem-template-heading"><span>06 / STOREFRONT TEMPLATES</span><h3>Layouts to build on.</h3><p>JSON templates that compose the Eizora sections into useful starting points.</p></div>
          <div className="ecosystem-template-grid">{storefrontTemplates.map(([name, path, description]) => <article className="ecosystem-template-card" key={path}>
            <span>JSON TEMPLATE · QA PENDING</span><h4>{name}</h4><p>{description}</p><a href={githubFile(path)} target="_blank" rel="noreferrer">View template <Arrow /></a>
          </article>)}</div>
        </div>
        <p className="ecosystem-disclaimer">These assets are draft implementations. Schema and JSON checks do not guarantee compatibility with every Shopify theme. Install in an unpublished theme and complete Theme Editor, storefront, mobile, accessibility, and cart-flow QA before production use. The library README includes installation notes and dependencies.</p>
      </section>

      <section className="ecosystem-cta"><SectionLabel>04 / BUILT TO BE USEFUL</SectionLabel><h2>Have something<br />worth <em>building?</em></h2><p>From a focused tool to a complete digital experience, let&apos;s make the right thing with intent.</p><a href="/start-project">Start a conversation <Arrow /></a></section>

      <footer className="footer ecosystem-footer"><Link className="footer-brand" href="/">EIZORA LABS<span>®</span></Link><span>DIGITAL PRODUCTS & TECHNOLOGY STUDIO</span><div><a href="/services">SERVICES ↗</a><a href="/portfolio">WORK ↗</a></div><small>© {new Date().getFullYear()} EIZORA LABS. MADE WITH INTENTION.</small></footer>
    </main>
  );
}
