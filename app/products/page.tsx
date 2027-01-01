import type { Metadata } from "next";
import { siteName, siteTitle, siteUrl } from "../../config/site";

const pageDescription =
  "Explore products in the making at Codreal, a studio bringing design, engineering, and AI together.";

export const metadata: Metadata = {
  title: "Products",
  description: pageDescription,
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName,
    title: "Products in the making | Codreal",
    description: pageDescription,
    url: `${siteUrl}/products`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thecodreal",
    creator: "@thecodreal",
    title: "Products in the making | Codreal",
    description: pageDescription,
    images: [`${siteUrl}/opengraph-image`],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: siteName,
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Products",
      item: `${siteUrl}/products`,
    },
  ],
};

export default function ProductsPage() {
  return (
    <main className="flex-1 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <style>{`
        .products-coming-soon {
          box-sizing: border-box;
          width: min(100%, 1120px);
          min-height: 520px;
          margin: 0 auto;
          padding: 48px 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
        }

        .products-coming-soon__content {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
          text-align: center;
        }

        .products-coming-soon__stack {
          display: block;
          width: 90px;
          height: 78px;
          overflow: visible;
        }

        .products-coming-soon__block {
          opacity: 0;
          transform: translateY(-32px);
          animation-duration: 4.5s;
          animation-iteration-count: infinite;
          animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        }

        .products-coming-soon__block--left {
          animation-name: products-stack-left;
        }

        .products-coming-soon__block--right {
          animation-name: products-stack-right;
        }

        .products-coming-soon__block--top {
          animation-name: products-stack-top;
        }

        @keyframes products-stack-left {
          0% { opacity: 0; transform: translateY(-32px); }
          6.67% { opacity: 1; transform: translateY(0); }
          73% { opacity: 1; transform: translateY(0); }
          80% { opacity: 0; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-32px); }
        }

        @keyframes products-stack-right {
          0%, 6.67% { opacity: 0; transform: translateY(-32px); }
          13.33% { opacity: 1; transform: translateY(0); }
          73% { opacity: 1; transform: translateY(0); }
          80% { opacity: 0; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-32px); }
        }

        @keyframes products-stack-top {
          0%, 13.33% { opacity: 0; transform: translateY(-32px); }
          20% { opacity: 1; transform: translateY(0); }
          73% { opacity: 1; transform: translateY(0); }
          80% { opacity: 0; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-32px); }
        }

        .products-coming-soon__title {
          max-width: 100%;
          margin: 0;
          color: #161614;
          font-family: var(--font-inter), sans-serif;
          font-size: clamp(32px, 4.286vw, 48px);
          font-weight: 500;
          line-height: 1.1;
          letter-spacing: -0.035em;
        }

        .products-coming-soon__subtitle {
          margin: 0;
          color: #6b6862;
          font-family: var(--font-inter), sans-serif;
          font-size: 16px;
          font-weight: 400;
          line-height: 1.4;
        }

        .products-coming-soon__link {
          min-height: 44px;
          padding: 0 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #dddbd5;
          border-radius: 999px;
          background: transparent;
          color: #161614;
          font-family: var(--font-inter), sans-serif;
          font-size: 13px;
          font-weight: 500;
          line-height: 1;
          text-decoration: none;
          transition: border-color 160ms ease;
        }

        .products-coming-soon__link:hover {
          border-color: #aaa69e;
        }

        .products-coming-soon__link:focus-visible {
          outline: 2px solid #161614;
          outline-offset: 4px;
        }

        @media (max-width: 600px) {
          .products-coming-soon__title {
            font-size: clamp(30px, 9vw, 40px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .products-coming-soon__block {
            opacity: 1;
            transform: none;
            animation: none;
          }
        }
      `}</style>
      <section className="products-coming-soon">
        <div className="products-coming-soon__content">
          <svg
            aria-hidden="true"
            className="products-coming-soon__stack"
            viewBox="0 0 90 78"
          >
            <rect
              className="products-coming-soon__block products-coming-soon__block--left"
              x="0.75"
              y="42.75"
              width="40.5"
              height="34.5"
              rx="6"
              fill="none"
              stroke="#161614"
              strokeWidth="1.5"
            />
            <rect
              className="products-coming-soon__block products-coming-soon__block--right"
              x="48.75"
              y="42.75"
              width="40.5"
              height="34.5"
              rx="6"
              fill="none"
              stroke="#161614"
              strokeWidth="1.5"
            />
            <rect
              className="products-coming-soon__block products-coming-soon__block--top"
              x="24"
              y="0"
              width="42"
              height="36"
              rx="6"
              fill="#E0700A"
            />
          </svg>
          <h1 className="products-coming-soon__title">
            Products are being built.
          </h1>
          <p className="products-coming-soon__subtitle">Stay tuned.</p>
          <a
            className="products-coming-soon__link"
            href="mailto:contact@codreal.studio?subject=Let%27s%20talk"
          >
            Have an idea? Let&apos;s talk
          </a>
        </div>
      </section>
    </main>
  );
}
