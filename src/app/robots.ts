import { ENV_CLIENT } from "@/utils/env/env.client";
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/login", "/register"],
      disallow: ["/"],
    },
    sitemap: `${ENV_CLIENT.NEXT_PUBLIC_BASE_URL}/sitemap.xml`,
  };
}
