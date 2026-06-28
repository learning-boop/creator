import AnimatedU from "./_components/AnimatedU";
import ScrollVideo from "./_components/ScrollVideo";
import HeroBg from "./_components/HeroBg";

const badges = [
  { title: "Since 2008", sub: "BEFORE YOU EVEN SCROLLED" },
  { title: "100+", sub: "CLIENTS SAID YES" },
  { title: "WEB · AI", sub: "NOT JUST MARKETING" },
];

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-screen flex-col bg-[#f7f7f5]">
        <HeroBg />

        {/* Content */}
        <div className="relative z-[1] flex flex-1 flex-col justify-between px-5 pb-8 pt-16 sm:px-8 md:px-12 md:pb-11 md:pt-[90px]">

          {/* Big headline */}
          <div className="flex flex-1 items-center">
            <div className="w-full font-[var(--font-geist-sans),Arial,sans-serif] font-extrabold leading-[0.92] tracking-[-0.05em]">

              {/* Line 1 — Uplift ✦ */}
              <div className="flex items-start gap-3 overflow-visible">
                <span className="inline-flex items-baseline whitespace-nowrap text-[clamp(58px,9vw,112px)] text-[#111]">
                  <AnimatedU />
                  <span>plift</span>
                </span>
                <span className="mt-1 shrink-0 text-[clamp(28px,3vw,40px)] leading-none text-[#111]">
                  ✦
                </span>
              </div>

              {/* Line 2 — your brand */}
              <p className="block whitespace-nowrap text-[clamp(58px,9vw,112px)] leading-none text-grad-pink
                            translate-x-[0.65em]
                            max-sm:translate-x-0">
                your brand
              </p>

              {/* Line 3 — create */}
              <p className="block whitespace-nowrap text-[clamp(58px,9vw,112px)] leading-none text-[#111]
                            translate-x-[1.18em]
                            max-sm:translate-x-0">
                create
              </p>

              {/* Line 4 — [video] and grow */}
              <div className="flex items-center gap-[0.2em] whitespace-nowrap
                              translate-x-[1.45em]
                              max-sm:translate-x-0">
                <ScrollVideo />
                <p className="text-[clamp(58px,9vw,112px)] leading-none text-[#111]">
                  and <span className="text-grad-pink">grow</span>
                </p>
              </div>

            </div>
          </div>

          {/* Bottom row */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-6 max-md:grid-cols-1">
            {/* Left — stat badges */}
            <div className="flex flex-wrap items-start gap-x-6 gap-y-4">
              {badges.map((b) => (
                <div
                  key={b.title}
                  className="flex flex-col gap-1 pl-3"
                >
                  <span className="text-[15px] font-bold leading-none tracking-tight text-[#111]">
                    {b.title}
                  </span>
                  <span className="type-caption text-[#888]">
                    {b.sub}
                  </span>
                </div>
              ))}
            </div>

            {/* Right — description */}
            <p className="type-body-sm text-[#555] max-md:border-t max-md:border-black/[0.06] max-md:pt-4">
              Yes, we&apos;re talking to you. Your brand has only seconds to earn trust.{" "}
              <strong className="font-semibold text-[#111]">
                We make those seconds impossible to ignore.
              </strong>
            </p>

          </div>
        </div>
      </section>
    </main>
  );
}
