import "./globals.css";

export const metadata = {
  title: "Eizora Labs — Make digital mean business",
  description: "An independent digital products and technology studio building useful tools, specialized studios, Shopify storefront experiences, and thoughtful digital work.",
  openGraph: {
    title: "Eizora Labs — Make digital mean business",
    description: "Digital products and technology. We build, improve, and grow useful digital experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
