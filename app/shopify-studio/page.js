"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export const metadata = {
  title: "Shopify Studio — Eizora Labs",
  description: "Explore Eizora's growing library of Shopify Liquid sections, storefront experiences, and page templates.",
};

const assetGroups = [
  { number: "01", id: "foundations", title: "Storefront foundations", intro: "The building blocks that shape a storefront's first impression and structure.", items: [
    ["Premium Hero", "eizora-premium-hero", "A configurable hero section for campaign messaging and strong first impressions."],
    ["Announcement Bar", "eizora-announcement-bar", "A compact space for shipping updates, promotions, and store notices."],
    ["Product Benefits", "eizora-product-benefits", "Present key product benefits in a clear, scannable layout."],
    ["Featured Collection", "eizora-featured-collection", "Highlight a selected product collection on the homepage."],
    ["Product Gallery", "eizora-product-gallery", "A dedicated product image presentation section."]
  ]},
  { number: "02", id: "storytelling", title: "Product storytelling & trust", intro: "Help shoppers understand products, benefits, and the people behind the brand.", items: [
    ["Trust Badges", "eizora-trust-badges", "Show reassurance points such as shipping, returns, and secure checkout."],
    ["Testimonials", "eizora-testimonials", "Display customer feedback in a structured testimonial layout."],
    ["Before & After Slider", "eizora-before-after", "An interactive visual comparison for suitable products and services."],
    ["Image with Text", "eizora-image-with-text", "Pair editorial imagery with supporting brand or product copy."],
    ["FAQ Accordion", "eizora-faq-accordion", "Organize common customer questions into expandable answers."]
  ]},
  { number: "03", id: "discovery", title: "Product discovery & merchandising", intro: "Make it easier to compare, discover, and explore products and collections.", items: [
    ["Product Comparison", "eizora-product-comparison", "Compare selected product features in one view."],
    ["Product Recommendations", "eizora-product-recommendations", "Surface related products to support further discovery."],
    ["Collection Banner", "eizora-collection-banner", "Give collection pages a configurable visual introduction."],
    ["Featured Product", "eizora-featured-product", "Give one selected product a dedicated promotional feature."],
    ["Blog Posts", "eizora-blog-posts", "Show selected editorial content on storefront pages."]
  ]},
  { number: "04", id: "product-pages", title: "Product page experiences", intro: "Useful interactions that support product evaluation and purchase decisions.", items: [
    ["Main Collection & Quick View", "eizora-main-collection", "A collection grid with sorting, pagination, and optional product quick view."],
    ["Sticky Add to Cart", "eizora-sticky-add-to-cart", "Keep an add-to-cart action accessible as shoppers scroll."],
    ["Product Details Tabs", "eizora-product-tabs", "Organize specifications, details, and supporting product information."],
    ["Size Guide Modal", "eizora-size-guide-modal", "Provide sizing information in an accessible modal experience."],
    ["Quantity Breaks", "eizora-quantity-breaks", "Present quantity-based purchase options and incentives."]
  ]},
  { number: "05", id: "cart", title: "Cart experiences", intro: "Cart-focused components that improve clarity and guide shoppers toward checkout.", items: [
    ["Cart Drawer", "eizora-cart-drawer", "An AJAX cart drawer with quantity updates, removal, subtotal, and checkout."],
    ["Cart Progress Bar", "eizora-cart-progress", "Show configurable cart subtotal milestones. Rewards must also be configured in Shopify."],
    ["Cart Recommendations", "eizora-cart-recommendations", "Suggest selected or collection-based products around the cart experience."]
  ]}
];

const templates = [
  ["Starter Homepage", "index", "A homepage composition using Eizora sections.", "A flexible starting point for a brand's main storefront entry."],
  ["Product Page", "product", "An alternate product-page layout with product-focused sections.", "A product-first structure for storytelling, details, and purchase actions."],
  ["Collection Page", "collection", "An alternate collection layout with grid and discovery features.", "A clearer browsing experience for product ranges."],
  ["Campaign Landing Page", "campaign", "A landing-page composition for launches and campaigns.", "A focused page structure for launches, promotions, and seasonal campaigns."]
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function ShopifyStudioPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const visibleGroups = useMemo(() => assetGroups
    .filter((group) => activeCategory === "all" || group.id === activeCategory)
    .map((group) => ({ ...group, items: group.items.filter(([name, id, description]) => `${name} ${id} ${description} ${group.title}`.toLowerCase().includes(searchTerm.toLowerCase().trim())) }))
    .filter((group) => group.items.length > 0), [activeCategory, searchTerm]);
  const totalVisible = visibleGroups.reduce((count, group) => count + group.items.length, 0);
  return (
    <main className="shopify-studio-page">
      <header className="shopify-studio-nav">
        <Link className="wordmark" href="/"><span className="mark">E</span><span>EIZORA<span className="wordmark-light"> LABS</span></span></Link>
        <nav aria-label="Shopify Studio navigation"><a href="#library">Components</a><a href="#templates">Templates</a><a href="#quality">Quality notes</a></nav>
        <Link className="shopify-nav-cta" href="/start-project">Discuss a build <Arrow /></Link>
      </header>

      <section className="shopify-studio-hero">
        <div className="shopify-hero-kicker"><span>AN EIZORA LABS SPECIALIZED STUDIO</span><span>SHOPIFY / LIQUID / STOREFRONT UX</span></div>
        <div className="shopify-hero-grid">
          <div>
            <p className="shopify-eyebrow">A GROWING STOREFRONT COMPONENT LIBRARY</p>
            <h1>Better stores.<br /><em>By design.</em></h1>
            <p className="shopify-hero-copy">Thoughtful Shopify sections and page experiences for brands that want more from every part of their storefront.</p>
            <div className="shopify-hero-actions"><a href="#library">Explore components <Arrow /></a><a href="#templates">See page templates <Arrow /></a></div>
          </div>
          <div className="shopify-hero-visual" aria-label="Abstract storefront interface preview">
            <div className="shopify-window-bar"><span></span><span></span><span></span><small>STOREFRONT / PREVIEW</small></div>
            <div className="shopify-window-content">
              <div className="shopify-window-nav"><b>YOUR BRAND</b><span>SHOP&nbsp;&nbsp; ABOUT&nbsp;&nbsp; JOURNAL</span><i> BAG (0)</i></div>
              <div className="shopify-window-hero"><div><small>DESIGNED FOR EVERY DAY</small><strong>Make room<br />for better.</strong><span>Discover the collection ↗</span></div><div className="shopify-window-product"><span></span><i></i></div></div>
              <div className="shopify-window-foot"><span>01 / FEATURED COLLECTION</span><span>BUILT WITH INTENTION</span></div>
            </div>
            <div className="shopify-visual-note">LAYOUT STUDY / 001</div>
          </div>
        </div>
        <div className="shopify-hero-meta"><span>05 COMPONENT CATEGORIES</span><span>23 LIQUID SECTIONS</span><span>04 STARTER TEMPLATES</span><span>BUILT TO BE USEFUL</span></div>
      </section>

      <section className="shopify-library-section" id="library">
        <div className="shopify-section-head"><span>01 / THE COMPONENT LIBRARY</span><p>Explore the growing collection by the job each component does. Each entry includes a concise description and a direct way to discuss implementation or customization.</p></div>
        <div className="shopify-library-heading"><h2>Small pieces.<br /><em>Better journeys.</em></h2><p>Start with one useful improvement, or bring the pieces together into a more considered storefront.</p></div>
        <div className="shopify-library-controls">
          <label className="shopify-search"><span>FIND A COMPONENT</span><input type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search sections, features, or use cases…" /></label>
          <div className="shopify-filter-row" aria-label="Filter component categories">
            <button type="button" className={activeCategory === "all" ? "is-active" : ""} onClick={() => setActiveCategory("all")}>All components <span>23</span></button>
            {assetGroups.map((group) => <button type="button" key={group.id} className={activeCategory === group.id ? "is-active" : ""} onClick={() => setActiveCategory(group.id)}>{group.title}</button>)}
          </div>
          <p className="shopify-results-count">{String(totalVisible).padStart(2, "0")} COMPONENTS SHOWN <span>·</span> {visibleGroups.length} CATEGORIES</p>
        </div>
        {visibleGroups.length ? visibleGroups.map(group => (
          <section className="shopify-asset-group" id={`category-${group.id}`} key={group.id}>
            <div className="shopify-asset-group-title"><span>{group.number} / CATEGORY</span><div><h3>{group.title}</h3><p>{group.intro}</p></div></div>
            <div className="shopify-component-grid">
              {group.items.map(([name, id, description], index) => (
                <article className="shopify-component-card" id={`asset-${id}`} key={id}>
                  <div className="shopify-component-top"><span>EZ / {group.number}.{String(index + 1).padStart(2, "0")}</span><span>LIQUID SECTION</span></div>
                  <div className="shopify-component-symbol"><span>{group.number}</span><i>+</i></div>
                  <h4>{name}</h4><p>{description}</p>
                  <div className="shopify-component-bottom"><span>IMPLEMENTATION STATUS: DRAFT · QA PENDING</span><Link href={`/start-project?service=Shopify%20Studio&component=${encodeURIComponent(name)}`}>Discuss this component <Arrow /></Link></div>
                </article>
              ))}
            </div>
          </section>
        )) : <div className="shopify-empty-state"><span>NO MATCHES / 00</span><h3>No component found.</h3><p>Try another search term or clear the active category filter.</p><button type="button" onClick={() => { setSearchTerm(""); setActiveCategory("all"); }}>Clear filters ↗</button></div>}
      </section>

      <section className="shopify-template-section" id="templates">
        <div className="shopify-section-head"><span>02 / STOREFRONT TEMPLATES</span><p>Page-level starting points that bring multiple components together into a coherent storefront experience.</p></div>
        <div className="shopify-template-heading"><h2>Layouts to<br /><em>build on.</em></h2><p>Templates are compositions, not one-click theme installs. They need to be adapted and tested against the target store and theme.</p></div>
        <div className="shopify-template-grid">{templates.map(([name, id, description, detail], index) => (
          <article className="shopify-template-card" key={id}>
            <div className="shopify-template-art"><span>PAGE / 0{index + 1}</span><div className={`shopify-template-wireframe wireframe-${index + 1}`}><i></i><i></i><i></i><b></b><b></b></div></div>
            <span className="shopify-template-type">JSON PAGE TEMPLATE · QA PENDING</span><h3>{name}</h3><p>{description}</p><small>{detail}</small>
            <Link href={`/start-project?service=Shopify%20Studio&template=${encodeURIComponent(name)}`}>Discuss this template <Arrow /></Link>
          </article>
        ))}</div>
      </section>

      <section className="shopify-quality-section" id="quality">
        <div><span>03 / IMPLEMENTATION & QUALITY</span><h2>Designed with intent.<br /><em>Tested before launch.</em></h2></div>
        <div className="shopify-quality-copy"><p>This is an actively developing asset library. The listed components and templates are not represented as universally production-ready or compatible with every Shopify theme.</p><ul><li>Theme compatibility must be checked against the target theme.</li><li>Install and test in an unpublished theme first.</li><li>Validate Theme Editor settings, responsive layouts, accessibility, and storefront behavior.</li><li>Cart-related components require dedicated cart and checkout-flow testing.</li></ul><p>Need a component adapted to your store? Tell us about your theme and the experience you are trying to create.</p><Link href="/start-project">Talk to Eizora about Shopify <Arrow /></Link></div>
      </section>

      <section className="shopify-studio-cta"><span>YOUR STOREFRONT, WITH MORE INTENTION</span><h2>Make every<br /><em>section count.</em></h2><p>Bring us a storefront challenge, a component idea, or a page that needs a better experience.</p><Link href="/start-project">Start a Shopify conversation <Arrow /></Link></section>

      <footer className="footer shopify-studio-footer"><Link className="footer-brand" href="/">EIZORA LABS<span>®</span></Link><span>SHOPIFY STUDIO / DIGITAL PRODUCTS & TECHNOLOGY</span><div><Link href="/ecosystem">THE ECOSYSTEM ↗</Link><Link href="/services">SERVICES ↗</Link></div><small>© {new Date().getFullYear()} EIZORA LABS. MADE WITH INTENTION.</small></footer>
    </main>
  );
}
