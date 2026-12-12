export const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://shubham-kanani.chivalroustanager2.chatgpt.site";
export const title = "Shubham Kanani — AI Engineer & Full Stack Developer";
export const description =
  "Explore Shubham Kanani’s AI engineering projects, technical case studies, research and internship experience in Gujarat, India.";
export const paths = [
  "",
  "/projects",
  "/recruiter",
  "/resume",
  "/lab",
  "/about",
  "/experience",
  "/achievements",
  "/contact",
];
export function meta(name: string, path: string, desc = description) {
  return {
    title: name,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: name,
      description: desc,
      url: path,
      images: [{ url: "/social.jpg", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: name,
      description: desc,
      images: ["/social.jpg"],
    },
  };
}
