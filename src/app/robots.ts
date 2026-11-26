import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/private/", "/blog", "/blog/"],
    },
    sitemap: "https://spiros-portfolio.vercel.app/sitemap.xml",
  };
}
