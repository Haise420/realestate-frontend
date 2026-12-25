
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  noIndex?: boolean;
}

const SITE_URL = "https://nadjigajbu.com";
const DEFAULT_IMAGE = `${SITE_URL}/images/og-image.png`;

export default function SEO({
  title,
  description,
  canonical,
  image = DEFAULT_IMAGE,
  noIndex = false,
}: SEOProps) {
  const location = useLocation();

  const canonicalUrl = canonical
    ? `${SITE_URL}${canonical}`
    : `${SITE_URL}${location.pathname}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow"}
      />

      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="NadjiGajbu" />
      <meta property="og:locale" content="sr_RS" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
