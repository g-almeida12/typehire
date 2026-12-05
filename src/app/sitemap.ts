import { ENV_CLIENT } from "@/utils/env/env.client";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${ENV_CLIENT.NEXT_PUBLIC_BASE_URL}/login`,
      lastModified: new Date(),
      changeFrequency: "never",
      priority: 1.0,
    },
    {
      url: `${ENV_CLIENT.NEXT_PUBLIC_BASE_URL}/register`,
      lastModified: new Date(),
      changeFrequency: "never",
      priority: 1.0
    }
  ];
}
