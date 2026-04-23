"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

function UsersIcon() {
  return (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <path d="M16 3.128a4 4 0 0 1 0 7.744" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <circle cx="9" cy="7" r="4" />
    </>
  );
}

function ShieldCheckIcon() {
  return (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  );
}

function LockIcon() {
  return (
    <>
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  );
}

function CodeXmlIcon() {
  return (
    <>
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </>
  );
}

function WifiOffIcon() {
  return (
    <>
      <path d="M12 20h.01" />
      <path d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
      <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
      <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
      <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
      <path d="m2 2 20 20" />
    </>
  );
}

function KeyIcon() {
  return (
    <>
      <path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" />
      <path d="m21 2-9.6 9.6" />
      <circle cx="7.5" cy="15.5" r="5.5" />
    </>
  );
}

function BoxesIcon() {
  return (
    <>
      <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" />
      <path d="m7 16.5-4.74-2.85" />
      <path d="m7 16.5 5-3" />
      <path d="M7 16.5v5.17" />
      <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" />
      <path d="m17 16.5-5-3" />
      <path d="m17 16.5 4.74-2.85" />
      <path d="M17 16.5v5.17" />
      <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" />
      <path d="M12 8 7.26 5.15" />
      <path d="m12 8 4.74-2.85" />
      <path d="M12 13.5V8" />
    </>
  );
}

function ShieldIcon() {
  return <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />;
}

function HeroBadge({
  text,
  tone = "default",
  withDot = false,
  icon,
}: {
  text: string;
  tone?: "default" | "green" | "pink";
  withDot?: boolean;
  icon?: ReactNode;
}) {
  const toneClasses =
    tone === "green"
      ? "bg-emerald-500/12 text-emerald-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_12px_30px_rgba(16,185,129,0.12)]"
      : tone === "pink"
        ? "bg-pink-500/12 text-pink-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_12px_30px_rgba(236,72,153,0.12)]"
        : "bg-white/[0.04] text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]";

  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${toneClasses}`}>
      {withDot ? <span className="breathing-dot h-2.5 w-2.5 rounded-full bg-emerald-400" /> : null}
      {icon ? (
        <span className="h-4 w-4 text-current">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            {icon}
          </svg>
        </span>
      ) : null}
      <span>{text}</span>
    </span>
  );
}

function FeatureCard({
  title,
  description,
  icon,
  toneClasses,
}: {
  title: string;
  description: string;
  icon: ReactNode;
  toneClasses: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: true }}
      className="group flex h-full flex-col rounded-[24px] border border-white/8 bg-[rgba(19,17,26,0.78)] p-6 shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-white/12 hover:bg-[rgba(22,19,31,0.84)] hover:shadow-[0_24px_55px_rgba(0,0,0,0.3)]"
    >
      <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-[18px] border ${toneClasses}`}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          {icon}
        </svg>
      </div>
      <h3 className="text-[18px] font-semibold leading-[1.45] tracking-[-0.015em] text-white">{title}</h3>
      <p className="mt-4 text-[16px] leading-[1.65] text-white/58">{description}</p>
    </motion.div>
  );
}

function NumberStep({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/18 text-[11px] font-bold text-violet-100">
        {number}
      </div>
      <div>
        <p className="text-xl font-bold tracking-tight text-white">{title}</p>
        <p className="mt-1 text-sm text-brand-muted">{body}</p>
      </div>
    </div>
  );
}

function TestimonialCard({
  name,
  role,
  quote,
}: {
  name: string;
  role: string;
  quote: string;
}) {
  return (
    <div className="glass-panel rounded-[24px] p-5">
      <p className="text-sm leading-relaxed text-white/90">&quot;{quote}&quot;</p>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/16 text-xs font-bold text-violet-100">
          {name
            .split(" ")
            .map((x) => x[0])
            .join("")
            .slice(0, 2)}
        </div>
        <div>
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-xs text-brand-muted">{role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const features = [
    {
      title: "Customizable Verification Page",
      description: "Fully customize the verification page to match your server.",
      icon: <ShieldCheckIcon />,
      toneClasses: "border-violet-400/14 bg-[linear-gradient(180deg,rgba(99,102,241,0.2),rgba(99,102,241,0.05))] text-violet-300",
    },
    {
      title: "Backup & Restore your Server Members",
      description: "Backup your server members and restore them in minutes.",
      icon: <UsersIcon />,
      toneClasses: "border-emerald-400/14 bg-[linear-gradient(180deg,rgba(34,197,94,0.18),rgba(34,197,94,0.05))] text-emerald-300",
    },
    {
      title: "Server Backups",
      description: "Save members, channels, roles, and more with one click.",
      icon: <LockIcon />,
      toneClasses: "border-sky-400/14 bg-[linear-gradient(180deg,rgba(59,130,246,0.18),rgba(59,130,246,0.05))] text-sky-300",
    },
    {
      title: "API Access",
      description: "Full API access for custom integrations. Completely free.",
      icon: <CodeXmlIcon />,
      toneClasses: "border-slate-300/10 bg-[linear-gradient(180deg,rgba(148,163,184,0.12),rgba(148,163,184,0.04))] text-slate-300",
    },
    {
      title: "IP & Network Blocking",
      description: "Block abusive networks, providers, and suspicious connection paths.",
      icon: <WifiOffIcon />,
      toneClasses: "border-pink-400/14 bg-[linear-gradient(180deg,rgba(236,72,153,0.18),rgba(236,72,153,0.05))] text-pink-300",
    },
    {
      title: "Password Protection",
      description: "Protect sensitive access points with an extra security layer.",
      icon: <KeyIcon />,
      toneClasses: "border-cyan-400/14 bg-[linear-gradient(180deg,rgba(34,211,238,0.18),rgba(34,211,238,0.05))] text-cyan-300",
    },
    {
      title: "Backup Systems",
      description: "Organize and restore protected flows with clean backup tooling.",
      icon: <BoxesIcon />,
      toneClasses: "border-violet-400/14 bg-[linear-gradient(180deg,rgba(168,85,247,0.18),rgba(168,85,247,0.05))] text-violet-300",
    },
    {
      title: "Threat Protection",
      description: "Keep your growth protected with always-on layered defense.",
      icon: <ShieldIcon />,
      toneClasses: "border-amber-400/14 bg-[linear-gradient(180deg,rgba(245,158,11,0.18),rgba(245,158,11,0.05))] text-amber-300",
    },
  ];

  const plans: Array<{ name: string; price: string; perks: string[] }> = [
    { name: "Free", price: "$0/mo", perks: ["Verification", "Basic Pull", "Core Logs"] },
    {
      name: "Premium",
      price: "$5/mo",
      perks: ["No cooldown", "Advanced blacklist", "Priority support"],
    },
    {
      name: "Business",
      price: "$10/mo",
      perks: ["Multi server", "Custom controls", "Analytics"],
    },
  ];

  return (
    <div className="spark-bg min-h-screen overflow-x-hidden">
      <Navbar />

      <main className="hero-grid relative mx-auto max-w-[1560px] px-4 pb-16 pt-24 sm:px-6">
        <div className="hero-sun-glow" />
        <div className="hero-arc-grid" />

        <section className="relative overflow-hidden rounded-[32px] px-3 pb-8 pt-10 sm:px-5 lg:px-3 lg:pb-12 lg:pt-14">
          <div className="absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.02),transparent_40%)]" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,610px)_minmax(0,1fr)]">
            <div className="max-w-[640px] pl-1 sm:pl-2">
              <div className="mb-7 flex flex-wrap gap-3">
                <HeroBadge text="All Services Functional" tone="green" withDot />
                <HeroBadge text="Enterprise Security" tone="pink" icon={<ShieldCheckIcon />} />
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.05 }}
                className="max-w-[640px] text-[3rem] font-bold leading-[0.96] tracking-[-0.045em] sm:text-[3.9rem] lg:text-[4.85rem]"
              >
                <span className="hero-title-gradient block">The only system</span>
                <span className="block whitespace-nowrap">
                  <span className="hero-title-gradient">built to </span>
                  <span className="hero-title-gradient">protect</span>
                </span>
                <span className="mt-1 block whitespace-nowrap">
                  <span className="hero-title-gradient">your </span>
                  <span className="font-accent hero-ruin-gradient align-baseline text-[0.84em] font-medium tracking-[-0.06em]">
                    growth
                  </span>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12 }}
                className="subtle-copy mt-7 max-w-[520px] text-[17px] leading-[1.65] sm:text-[18px]"
              >
                The only Discord system you&apos;ll ever need to protect your server, verify members,
                and recover from raids, nukes, and loss events.
              </motion.p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/verify"
                  className="relative inline-flex min-h-13 items-center rounded-full bg-[linear-gradient(180deg,#f6f4fb,#d8d3e3)] px-7 py-3 text-[17px] font-bold text-[#130d1c] shadow-[0_20px_50px_rgba(0,0,0,0.24)] transition hover:translate-y-[-1px]"
                >
                  Get Started Now
                  <span className="ml-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold text-white shadow-[0_12px_30px_rgba(5,150,105,0.3)]">
                    For Free
                  </span>
                </Link>

                <Link
                  href="/#features"
                  className="inline-flex min-h-13 items-center rounded-full border border-white/8 bg-white/[0.04] px-7 py-3 text-[17px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition hover:bg-white/[0.07]"
                >
                  Explore Our Features
                  <span className="ml-3 text-xl leading-none">&gt;</span>
                </Link>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative mx-auto w-full max-w-[760px]"
            >
              <div className="absolute inset-x-16 top-10 h-36 rounded-full bg-violet-600/12 blur-3xl" />
              <Image
                src="https://cdn.discordapp.com/attachments/1492159747405648083/1496578828976525383/content.png?ex=69ea6525&is=69e913a5&hm=5383d2ac02622d63e220cb4c588c16aac9ac159edd2ec786b46663ace2ac9b42"
                alt="authflow.cc dashboard preview"
                width={1536}
                height={992}
                priority
                className="relative z-10 h-auto w-full object-contain drop-shadow-[0_26px_60px_rgba(0,0,0,0.42)]"
              />
            </motion.div>
          </div>
        </section>

        <section id="features" className="mt-28 text-center">
          <div className="mb-5 flex justify-center gap-4">
            <HeroBadge text="Unlock Your Server's Full Potential" tone="pink" icon={<BoxesIcon />} />
            <HeroBadge text="15,429 threats blocked today" tone="green" icon={<ShieldIcon />} />
          </div>
          <h2 className="mx-auto max-w-[960px] text-[2.85rem] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-[3.8rem]">
            <span className="hero-title-gradient">Feature Rich Server</span>
            <br />
            <span className="hero-title-gradient">Protection and Backup</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[18px] leading-[1.6] text-white/52 sm:text-[19px]">
            Complete protection for your Discord server with instant backups, advanced firewall
            controls, and real-time threat detection. Everything you need in one place.
          </p>
          <div className="mt-14 grid items-stretch gap-5 text-left md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                toneClasses={feature.toneClasses}
              />
            ))}
          </div>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link href="/verify" className="rounded-full bg-white px-7 py-3 font-bold text-black">
              Get Started Free
            </Link>
            <Link
              href="/#discovery"
              className="rounded-full border border-white/8 bg-white/[0.04] px-7 py-3 font-bold text-white"
            >
              Learn More
            </Link>
          </div>
        </section>

        <section
          id="comparison"
          className="mt-24 grid items-center gap-8 rounded-[32px] border border-white/8 bg-white/[0.03] p-6 backdrop-blur-xl lg:grid-cols-2"
        >
          <Image
            src="/verify-portal.svg"
            alt="Verification flow preview"
            width={720}
            height={480}
            className="w-full rounded-[24px] border border-white/8"
          />
          <div>
            <HeroBadge text="Discover the flow" />
            <h3 className="mt-4 text-5xl font-black">How It Works</h3>
            <div className="mt-6 space-y-5">
              <NumberStep number="1" title="Connect authflow.cc to your server" body="Configure your guild and verification role in a few clicks." />
              <NumberStep number="2" title="Members verify via OAuth" body="Users pass verification and are checked against security filters." />
              <NumberStep number="3" title="Restore members when needed" body="Run pull operations safely with logging, pacing, and token refresh." />
            </div>
          </div>
        </section>

        <section id="pricing" className="mt-24 rounded-[32px] border border-white/8 bg-white/[0.03] p-6 backdrop-blur-xl">
          <h3 className="text-center text-4xl font-black">Simple Plans, Powerful Recovery</h3>
          <p className="mx-auto mt-2 max-w-2xl text-center text-brand-muted">
            Start free and scale your protection as your community grows.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <div key={plan.name} className="glass-panel rounded-[28px] p-5">
                <p className="text-lg font-bold">{plan.name}</p>
                <p className="mt-1 text-3xl font-black">{plan.price}</p>
                <ul className="mt-4 space-y-2 text-sm text-brand-muted">
                  {plan.perks.map((perk) => (
                    <li key={perk}>• {perk}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <HeroBadge text="Live operations UI" />
            <h3 className="mt-4 text-5xl font-black leading-tight">Built with modern SaaS UI patterns</h3>
            <p className="mt-3 max-w-xl text-brand-muted">
              Inspired by current high-conversion dashboard and marketing layouts: clear hierarchy,
              readable cards, and visual proof blocks.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="glass-panel rounded-2xl p-4">
                <p className="text-2xl font-black text-violet-200">99.9%</p>
                <p className="text-xs text-brand-muted">Uptime target</p>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <p className="text-2xl font-black text-violet-300">Real-time</p>
                <p className="text-xs text-brand-muted">Verification logs</p>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <p className="text-2xl font-black text-emerald-300">1 click</p>
                <p className="text-xs text-brand-muted">Member restoration</p>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <p className="text-2xl font-black text-rose-300">Layered</p>
                <p className="text-xs text-brand-muted">Security controls</p>
              </div>
            </div>
          </div>
          <Image
            src="/dashboard-preview.svg"
            alt="authflow.cc dashboard preview"
            width={1200}
            height={700}
            className="w-full rounded-[28px] border border-white/8 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          />
        </section>

        <section className="mt-24">
          <div className="mb-6 text-center">
            <HeroBadge text="Social proof" />
            <h4 className="mt-4 text-4xl font-black">What server owners say</h4>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <TestimonialCard
              name="Alex M"
              role="Community Owner"
              quote="authflow.cc gave us a clean, fast verification flow and made restoration way less stressful."
            />
            <TestimonialCard
              name="Rina K"
              role="Ops Lead"
              quote="The dashboard is easy to navigate, and blacklist controls helped us reduce abuse quickly."
            />
            <TestimonialCard
              name="Victor P"
              role="Server Admin"
              quote="Pull operations are reliable and the logs make it simple to audit every action."
            />
          </div>
        </section>

        <section id="discovery" className="mt-20 pb-12 text-center">
          <h4 className="text-3xl font-black">Ready to Secure Your Discord?</h4>
          <p className="mt-2 text-brand-muted">Deploy authflow.cc and own your verification pipeline.</p>
        </section>
      </main>
    </div>
  );
}
