import { Header, Footer } from "@/components/navigation";
import { profile } from "@/content/profile";
import { meta, title, origin } from "@/content/site";
import "./globals.css";
export const metadata = { metadataBase: new URL(origin), ...meta(title, "/") };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="font"
          href="/fonts/inter.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              url: origin,
              jobTitle: "AI Engineer",
              sameAs: [profile.github, profile.linkedin, profile.game],
              knowsAbout: [
                "Artificial Intelligence",
                "Software development",
                "Web development",
              ],
              affiliation: {
                "@type": "CollegeOrUniversity",
                name: profile.university,
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
