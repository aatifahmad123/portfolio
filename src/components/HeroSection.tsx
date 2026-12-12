import { Github, Linkedin, Play, BadgeCheck, MapPin, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import profileImage from "@/assets/profile.png";
import catAvatar from "@/assets/cat.jpeg";

const HeroSection = () => {
  const [age, setAge] = useState("0.0000000");
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const calculateAge = () => {
      const birthDate = new Date(2005, 2, 15, 0, 0, 0, 0); // March 15, 2005
      const now = new Date();
      const meanTropicalYearInMilliseconds = 365.242189 * 24 * 60 * 60 * 1000;
      const elapsedYears = (now.getTime() - birthDate.getTime()) / meanTropicalYearInMilliseconds;

      setAge(elapsedYears.toFixed(7));
    };

    calculateAge();
    const interval = setInterval(calculateAge, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="px-4 md:px-8 lg:px-12 pt-24 pb-10">
      <div className="overflow-hidden rounded-lg border border-border bg-gradient-hero px-6 md:px-12 py-12 md:py-16">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-end gap-12 lg:gap-20">
          <div className="flex-shrink-0 flex flex-col items-center pb-4">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-label="Flip profile picture"
              aria-pressed={flipped}
              className="group relative rounded-full [perspective:1200px] focus-visible:outline-none"
            >
              {/* thin rotating violet line */}
              <span
                className="pointer-events-none absolute -inset-[7px] rounded-full p-[2px] animate-[spin_6s_linear_infinite]"
                style={{
                  background: "conic-gradient(from 0deg, hsl(var(--primary)), hsl(var(--primary) / 0) 70%)",
                  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  WebkitMaskComposite: "xor",
                  mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"
                }}
                aria-hidden="true"
              />
              {/* flip card */}
              <span
                className={`relative block h-48 w-48 md:h-56 md:w-56 transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${flipped ? "[transform:rotateY(180deg)]" : ""}`}
              >
                <span className="absolute inset-0 overflow-hidden rounded-full [backface-visibility:hidden]">
                  <img src={profileImage} alt="Portrait of Aatif Ahmad" className="h-full w-full object-cover" />
                </span>
                <span className="absolute inset-0 overflow-hidden rounded-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <img src={catAvatar} alt="Avatar of Aatif Ahmad" className="h-full w-full object-cover" />
                </span>
              </span>
              {/* age banner, overlapping the frame */}
              <span className="absolute -bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-card px-3 py-1 shadow-md">
                <span className="flex h-3 items-end gap-[2px]">
                  <span className="block w-[3px] bg-primary animate-equalize" style={{ height: "100%", animationDelay: "0ms" }} />
                  <span className="block w-[3px] bg-primary animate-equalize" style={{ height: "100%", animationDelay: "200ms" }} />
                  <span className="block w-[3px] bg-primary animate-equalize" style={{ height: "100%", animationDelay: "400ms" }} />
                </span>
                <span className="text-xs text-muted-foreground">
                  <span className="font-bold text-primary">{age}</span> years old
                </span>
              </span>
            </button>
          </div>

          <div className="flex-1 text-center lg:text-left">
            <p className="mb-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-foreground">
              <BadgeCheck className="h-4 w-4 text-primary" />
              Verified Builder
            </p>
            <h1 className="mb-5 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-foreground">
              Aatif Ahmad
            </h1>
            <p className="mb-4 max-w-2xl font-sans text-base md:text-lg font-normal text-foreground/80 mx-auto lg:mx-0">
              SWE - Agentic AI @ ICICI Bank | IITJ’26 | Occasional Hiker
            </p>
            <p className="mb-9 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              Mumbai, India
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <a
                href="https://linkedin.com/in/aatifahmad123"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:border-primary/80 hover:bg-primary/90"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                LinkedIn
              </a>
              <a
                href="https://github.com/aatifahmad123"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary/60 hover:bg-accent hover:text-primary"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://drive.google.com/drive/folders/1TFm9bMAmkrcLn2GTiphImRWKdJmncgzX?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary/60 hover:bg-accent hover:text-primary"
              >
                <FileText className="h-4 w-4" />
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
