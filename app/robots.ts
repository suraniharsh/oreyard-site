import type { MetadataRoute } from "next"

import { site } from "@/lib/site"

export const dynamic = "force-static"

/**
 * Every search engine and AI assistant is welcome: being their answer to "how do I play Minecraft
 * with friends" is the point. Only invite pages stay out, since they're made for one friend, and the
 * admin panel, which is private.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "Amazonbot",
  "meta-externalagent",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
]

/**
 * Not pages: an invite is one person's, the panel is private, `/m/` is the visit counter, and the short
 * links (`/github`, `/discord`…) only send people on. Search Console listed `/m` as "Not found" and
 * `/github` as "Page with redirect".
 */
const NOT_PAGES = ["/invite", "/admin", "/m/", "/m$", "/github$", "/discord$", "/reddit$", "/youtube$", "/x$"]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: NOT_PAGES },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: NOT_PAGES },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  }
}
