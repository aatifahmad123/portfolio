import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OutlineBolt from "@/components/OutlineBolt";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <title>Page not found | Aatif Ahmad</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24">
          <section className="px-4 md:px-8 lg:px-12 py-4">
            <div className="relative isolate flex min-h-[60vh] items-center justify-center overflow-hidden rounded-lg border border-border bg-gradient-hero px-6 py-16 md:px-10">
              <OutlineBolt className="left-1/2 hidden -translate-x-1/2 sm:block" />

              <div className="flex max-w-xl flex-col items-center text-center">
                <h1 className="font-serif text-[clamp(6rem,20vw,11rem)] font-bold leading-[0.85] tracking-[-0.05em] text-foreground">
                  404
                </h1>
                <p className="mt-6 text-base text-muted-foreground md:text-lg">
                  We couldn't find the page you were looking for.
                </p>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default NotFound;
