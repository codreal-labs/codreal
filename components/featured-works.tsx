import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
});

function DashboardPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[14px] border border-black/[0.06] bg-[#fafaf9] p-4 sm:p-5">
      <div className="flex h-full flex-col gap-3 rounded-[11px] border border-black/[0.07] bg-white p-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.04)]">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-black/[0.06] pb-2.5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[#f07e11]" />
            <span className="h-2 w-16 rounded-full bg-[#141311]/85" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-5 w-14 rounded-[5px] bg-[#f4f1ec]" />
            <span
              className="h-5 w-12 rounded-[5px]"
              style={{
                background:
                  "linear-gradient(180deg, #ffa033 0%, #f07e11 45%, #d4550b 100%)",
              }}
            />
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "mrr", value: "$48.2k", delta: "+18%" },
            { label: "tenants", value: "312", delta: "+24" },
            { label: "uptime", value: "99.98%", delta: "live" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-[8px] border border-black/[0.06] bg-[#fafaf9] p-2.5"
            >
              <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#71717a]">
                {stat.label}
              </p>
              <p className="mt-1 text-[13px] font-semibold tracking-[-0.02em] text-[#141311] sm:text-[15px]">
                {stat.value}
              </p>
              <p className="mt-0.5 font-mono text-[9px] text-[#cc540e]">
                {stat.delta}
              </p>
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div className="mt-auto flex h-[78px] items-end gap-2 rounded-[8px] border border-black/[0.05] bg-[#fafaf9] px-3 pb-2.5 pt-4">
          {[32, 46, 41, 58, 52, 68, 63, 79, 74, 92, 86, 100].map((h, idx) => (
            <span
              key={idx}
              className="flex-1 rounded-t-[3px]"
              style={{
                height: `${h}%`,
                background:
                  idx >= 9
                    ? "linear-gradient(180deg, #ffa033 0%, #d4550b 100%)"
                    : "rgba(39, 39, 42, 0.14)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function WorkflowPreview() {
  return (
    <div
      className="relative flex h-[176px] w-full flex-col justify-between overflow-hidden rounded-[14px] border border-black/[0.06] bg-[#fafaf9] p-4"
      style={{
        backgroundImage:
          "radial-gradient(rgba(20, 19, 17, 0.08) 0.85px, transparent 0.85px)",
        backgroundSize: "14px 14px",
      }}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-2.5 py-1 font-mono text-[9.5px] text-[#27272a]">
          <span className="size-1.5 rounded-full bg-[#f07e11]" />
          agent run complete
        </span>
        <span className="font-mono text-[9.5px] text-[#71717a]">0.4s</span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="w-[82%] rounded-[10px] border border-black/[0.07] bg-white px-3 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
          <div className="h-1.5 w-3/4 rounded-full bg-[#27272a]/20" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#27272a]/12" />
        </div>
        <div className="ml-auto w-[86%] rounded-[10px] border border-[#cc540e]/25 bg-white px-3 py-2 shadow-[0_4px_14px_rgba(204,84,14,0.08)]">
          <div className="h-1.5 w-4/5 rounded-full bg-[#cc540e]/45" />
          <div className="mt-1.5 h-1.5 w-2/5 rounded-full bg-[#27272a]/18" />
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {["rag", "webhooks", "evals"].map((tag) => (
          <span
            key={tag}
            className="rounded-[5px] border border-black/[0.06] bg-white px-2 py-0.5 font-mono text-[9px] text-[#5e5c57]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function StorefrontPreview() {
  return (
    <div className="relative flex h-[176px] w-full items-center justify-center overflow-hidden rounded-[14px] border border-black/[0.06] bg-[#fafaf9] p-4">
      <div className="flex h-full w-full flex-col justify-between rounded-[11px] border border-black/[0.07] bg-white p-3.5 shadow-[0_6px_18px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between">
          <span className="h-2 w-10 rounded-full bg-[#141311]" />
          <div className="flex gap-1.5">
            <span className="h-1.5 w-6 rounded-full bg-black/12" />
            <span className="h-1.5 w-6 rounded-full bg-black/12" />
          </div>
        </div>

        <div className="grid grid-cols-[1.2fr_1fr] items-center gap-3">
          <div className="flex flex-col gap-1.5">
            <span className="h-2.5 w-full rounded-[3px] bg-[#141311]" />
            <span className="h-2.5 w-4/5 rounded-[3px] bg-[#27272a]" />
            <span className="mt-1 h-1.5 w-3/4 rounded-full bg-black/15" />
            <span
              className="mt-2 h-5 w-16 rounded-[5px]"
              style={{
                background:
                  "linear-gradient(180deg, #ffa033 0%, #f07e11 45%, #d4550b 100%)",
              }}
            />
          </div>
          <div className="flex h-[82px] flex-col justify-between rounded-[8px] border border-black/[0.06] bg-[#f7f4f0] p-2">
            <span className="h-10 w-full rounded-[5px] bg-white/90" />
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-8 rounded-full bg-[#27272a]/25" />
              <span className="font-mono text-[9px] font-semibold text-[#cc540e]">
                +42%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedWorks() {
  return (
    <section
      id="work"
      aria-label="Featured works"
      className={`${spaceGrotesk.className} overflow-x-clip bg-background text-[#141311]`}
    >
      <div className="mx-auto w-full max-w-[976px] px-6 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-0">
        {/* Section header */}
        <div className="mb-8 flex flex-col gap-2.5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[1.85rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#141311] sm:text-[2.45rem]">
              featured works.
            </h2>
            <p className="mt-2.5 max-w-[52ch] text-[13.5px] leading-relaxed text-[#4a4843] sm:text-[15px]">
              see some of our works where we told claude to “make no mistakes”.
            </p>
          </div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#71717a]">
            selected builds
          </span>
        </div>

        {/* Clean bento showcase grid */}
        <div className="flex flex-col gap-4">
          {/* Featured wide project */}
          <article className="grid grid-cols-1 gap-5 rounded-[22px] border border-black/[0.08] bg-white p-5 shadow-[0_2px_6px_rgba(0,0,0,0.03),0_12px_28px_rgba(0,0,0,0.055)] sm:p-6 lg:grid-cols-[1.28fr_1fr] lg:items-center lg:gap-8">
            <div className="min-h-[220px] sm:min-h-[250px]">
              <DashboardPreview />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#cc540e]">
                saas platform
              </span>
              <h3 className="mt-2 text-[1.35rem] font-semibold tracking-[-0.03em] text-[#141311] sm:text-[1.6rem]">
                codreal cloud
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5e5c57]">
                Multi-tenant analytics workspace engineered from schema to
                production with realtime billing, role controls, and sub-second
                dashboards.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["next.js", "postgres", "stripe", "realtime"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-black/[0.08] bg-[#fafaf9] px-2.5 py-1 font-mono text-[10px] text-[#4a4843]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Bottom pair */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <article className="flex h-full flex-col rounded-[22px] border border-black/[0.08] bg-white p-5 shadow-[0_2px_6px_rgba(0,0,0,0.03),0_12px_28px_rgba(0,0,0,0.055)]">
              <WorkflowPreview />
              <div className="mt-4 flex flex-col items-start">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#cc540e]">
                  ai workflow
                </span>
                <h3 className="mt-1.5 text-[1.15rem] font-semibold tracking-[-0.025em] text-[#141311]">
                  pulse ops
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5e5c57]">
                  Autonomous support triage and knowledge assistant wired straight
                  into team docs, ticketing, and Slack.
                </p>
              </div>
            </article>

            <article className="flex h-full flex-col rounded-[22px] border border-black/[0.08] bg-white p-5 shadow-[0_2px_6px_rgba(0,0,0,0.03),0_12px_28px_rgba(0,0,0,0.055)]">
              <StorefrontPreview />
              <div className="mt-4 flex flex-col items-start">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#cc540e]">
                  web experience
                </span>
                <h3 className="mt-1.5 text-[1.15rem] font-semibold tracking-[-0.025em] text-[#141311]">
                  kite storefront
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5e5c57]">
                  Fast, conversion focused marketing site and checkout flow
                  rebuilt to turn cold visits into booked demos.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
