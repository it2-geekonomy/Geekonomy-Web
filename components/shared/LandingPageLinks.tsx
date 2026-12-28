import landingPagesBySlug from "@/lib/landingpage/landingpageslug.json";

const otherurls = [
  "/blog/author/rahul-dutta",
  "/blog/author/aaron-roshan",
  "/blog/author/aniljith",
  "case-studies"
];

export default function LandingPageLinks() {
  const paths = new Set([
    ...landingPagesBySlug.map((slug) => `/${slug}`),
    ...otherurls,
  ]);

  return (
    <nav className="sr-only">
      {Array.from(paths, (path) => (
        <a key={path} href={path} tabIndex={-1}>
          {path}
        </a>
      ))}
    </nav>
  );
}
