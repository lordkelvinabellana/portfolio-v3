import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortraitPop } from "./PortraitPop";

const HEADLINE = ["Systems that run", "your business.", "Videos that", "sell it."];
/* Stagger index for the CSS entrance in globals.css (.hero-line, .hero-item). */
const step = (i: number) => ({ ["--i" as string]: i }) as CSSProperties;

export function HeroSection({ workflowCount, visitorCount }: { workflowCount: number; visitorCount: number | null }) {
  return (
    <section className="site-container !pt-8 !pb-10 md:!pt-10 md:!pb-16">
      <div>
        <div className="grid items-center gap-10 max-sm:overflow-x-clip lg:grid-cols-[minmax(0,1fr)_24rem] xl:grid-cols-[minmax(0,1fr)_28rem] xl:gap-14">
          <div className="max-w-3xl">
            <p style={step(0)} className="hero-item mb-5 flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
              <span className="status-dot animate-pulse-gentle" aria-hidden="true" />
              Available for client projects and full-time roles
            </p>

            <h1 className="display-heading hero-heading">
              {HEADLINE.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && " "}
                  <span className="hero-line block" style={step(i)}>
                    <span className="block">{line}</span>
                  </span>
                </Fragment>
              ))}
            </h1>

            <p style={step(1)} className="hero-item quiet-text mt-5 max-w-[58ch] text-lg leading-8">
              I build client portals, scorecards and onboarding automation for agencies and growing brands, and I make animated <span className="whitespace-nowrap">short-form</span>{" "}
              videos with AI for my own YouTube channel.
            </p>

            <div style={step(2)} className="hero-item mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="focusable inline-flex min-h-11 items-center gap-2 rounded-md border border-primary bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Hire me <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="focusable inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                See my work
              </Link>
            </div>

            {/* Proof as one line of text, not stat tiles. Every number is backed by a case study. */}
            <ul style={step(3)} className="hero-item mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5 text-sm">
              {[
                ["3+ years", "shipping software"],
                [String(workflowCount), "n8n workflows built"],
                ["58 videos", "on my YouTube channel"],
                ...(!visitorCount ? [] : [[visitorCount.toLocaleString("en-US"), visitorCount === 1 ? "visitor so far" : "visitors so far"]]),
              ].map(([figure, label]) => (
                <li key={label}>
                  <span className="font-semibold tabular-nums text-foreground">{figure}</span> <span className="quiet-text">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Kelvin, cut out, with his tools flying out from behind him on hover. Sized so the
              tiles (which reach about 75% past the portrait's edges) never clip or cover the text. */}
          <div className="order-first mx-auto w-full max-w-[13.5rem] sm:max-w-[18rem] lg:order-none lg:max-w-[19rem] xl:max-w-[21rem]">
            <PortraitPop priority />
          </div>
        </div>
      </div>
    </section>
  );
}
