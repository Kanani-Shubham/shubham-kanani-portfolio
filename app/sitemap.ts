import { projects } from "@/content/projects";
import { paths, origin } from "@/content/site";
export const dynamic = "force-static";
export default function sitemap() {
  return [...paths, ...projects.map((p) => "/projects/" + p.slug)].map((p) => ({
    url: origin + p + "/",
  }));
}
