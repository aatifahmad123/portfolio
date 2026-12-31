import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OutlineBolt from "@/components/OutlineBolt";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const curiosities = [
  {
    title: "Meridian",
    description:
      "A brutalist world clock to compare time zones across cities with live time, custom time scrubbing, DST support and day/night indicators.",
    tech: ["Time Zones"],
    stats: "🌍 30k+ cities",
    link: "https://meridian.aatifahmad123.workers.dev/",
    linkLabel: "Visit site",
  },
  {
    title: "Firstpod",
    description: "Curiosity, compiled. Regular posts on software, AI, systems, and the ideas shaping the world.",
    tech: ["Tech Blogs"],
    stats: "✍️ 7 posts so far",
    link: "https://firstpod.aatifahmad123.workers.dev",
    linkLabel: "Visit Site",
  },
  {
    title: "Marine Drive",
    description:
      "Prompted Opus5.6 to create a WebGL 2 simulation of a Marine Drive, Mumbai photograph that recomputes the sun, sky, shadows, sea waves, city lights and stars live for any minute of the day.",
    tech: ["Shaders"],
    stats: "18.94393° N, 72.82277° E",
    link: "https://marine-drive.netlify.app",
    linkLabel: "Check simulation",
  },
  {
    title: "PixelView",
    description:
      "Upload, hover or tap, and lock a pixel to get precise color values in different color formats.",
    note: "Simplifying visual color analysis for designers, developers and students.",
    tech: ["Color formats"],
    stats: "🎨 6 color formats",
    link: "https://pixelview.aatifahmad123.workers.dev",
    linkLabel: "Visit site",
  },
  {
    title: "OnlyPGs",
    description:
      "Find PG listings across major cities of India with all details - room types, prices, amenities. Listings are crowdsourced, so anyone can add one. Search your PG without the noise.",
    tech: ["Crowdsourced"],
    stats: "🏠 100+ listings target",
    link: "https://onlypgs.in",
    linkLabel: "Visit site",
  },
  {
    title: "Docker Essentials",
    description: "Practical guide to Docker for smooth deployments, written for beginners.",
    note: "Just follow the article step by step and get ahead of the rest.",
    tech: ["Medium"],
    stats: "👏 50+ claps",
    link: "https://medium.com/@aatifahmad123/docker-essentials-ensuring-smooth-deployments-anytime-anywhere-33588bead5cb",
    linkLabel: "Read article",
  },
  {
    title: "PlanShort",
    description:
      "Minimal task management web app with auth & storage. Features: dark, minimal theme, auth, tasks, deadlines, profile, updates, calendar.",
    tech: ["Supabase"],
    stats: "👥 10+ registered users",
    link: "https://planshort-productivity.vercel.app/",
    linkLabel: "Try app",
  },
  {
    title: "Cricket × Google Trends",
    description:
      "Kaggle notebook comparing search interest of Fab Four of modern cricket: Kohli, Smith, Root and Williamson.",
    tech: ["Kaggle"],
    stats: "🏅 Bronze Medal",
    link: "https://www.kaggle.com/code/aatifahmad123/a-fun-google-trends-look-at-cricket-s-fab-four",
    linkLabel: "View notebook",
  },
  {
    title: "Slate Extension",
    description:
      "A lightweight Chrome extension for high-quality speech-to-text dictation that works on any website. Download the CRX file from the repository and enjoy the extension!",
    note: "Coming soon on Chrome Web Store",
    tech: ["Chrome Extension"],
    stats: "🎙️ STT model from Groq",
    link: "https://github.com/aatifahmad123/slate",
    linkLabel: "View repository",
  },
];

const Curiosities = () => {


  return (
    <>
      <Helmet>
        <title>Curiosities | Aatif Ahmad</title>
        <meta
          name="description"
          content="Curiosities and interests of Aatif Ahmad - thoughts, explorations, and things I find fascinating."
        />
        <link rel="canonical" href="https://aatifahmad123.dev/curiosities" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24">
          <section className="px-4 md:px-8 lg:px-12 py-4">
            <div className="relative isolate overflow-hidden rounded-lg border border-border bg-gradient-hero p-6 md:p-10">
              <OutlineBolt className="right-4 hidden sm:block md:right-12" />
              <Link
                to="/"
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-primary/60 hover:bg-accent hover:text-primary"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Home
              </Link>
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <h1 className="mb-3 text-4xl md:text-5xl font-extrabold text-foreground">Curiosities</h1>
                  <p className="text-sm text-muted-foreground">A collection of experiments and side projects driven by curiosity.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="px-4 md:px-8 lg:px-12 py-4">
            <div className="rounded-lg border border-border bg-card p-6 md:p-8">

              <div className="grid gap-4 md:grid-cols-2">
                {curiosities.map((item, index) => (
                  <div
                    key={index}
                    className="flex h-full flex-col rounded-lg border border-border bg-background p-5"
                  >
                    <h3 className="mb-2 text-base font-bold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    {item.note && <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tech.map((t, i) => (
                        <span key={i} className="sp-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                      <span className="text-xs text-muted-foreground">{item.stats}</span>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-primary/60 hover:bg-accent hover:text-primary"
                        >
                          {item.linkLabel}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Curiosities;
