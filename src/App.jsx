import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import myPhoto from "./assets/me.jpg";

const PROJECTS = [
  {
    number: "01",
    title: "Automation architecture for product quality",
    text:
      "I design and improve UI and API automation approaches that help teams catch regressions earlier and reduce repetitive manual verification.",
    tone: "light",
    accent: "#B65A3C",
    shape: "circle",
  },
  {
    number: "02",
    title: "Release confidence through engineering visibility",
    text:
      "I work with results, pipelines, and cross-team signals to make release readiness more visible, less reactive, and easier to discuss.",
    tone: "olive",
    accent: "#6B7A45",
    shape: "line",
  },
  {
    number: "03",
    title: "SDET work with PM overlap",
    text:
      "Alongside engineering ownership, I also support planning, alignment, and execution when projects need stronger delivery coordination.",
    tone: "dark",
    accent: "#F5F1E8",
    shape: "square",
  },
];

const STACK = [
  "Java",
  "Selenium",
  "Playwright",
  "Rest Assured",
  "JUnit",
  "TestNG",
  "Docker",
  "Jenkins",
  "GitHub",
  "SQL",
  "Postman",
  "Allure",
  "CI/CD",
  "Quality Strategy",
  "Debugging",
  "Release Readiness",
  "UI Testing",
  "API Testing",
];

const LINKS = {
  telegram: "https://t.me/malackowski",
  linkedin: "https://www.linkedin.com/in/violetta-malackowski",
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#1F1F1B]">
      <header className="sticky top-0 z-50 border-b border-[#1F1F1B]/10 bg-[#F5F1E8]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <motion.div
              className="h-3 w-3 rounded-full bg-[#B65A3C]"
              animate={{ scale: [1, 1.18, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <p className="font-mono text-xs uppercase tracking-[0.30em] text-[#1F1F1B]/70">
              Violetta_Malakhovskaya (Виолетта Малаховская)
            </p>
          </div>

          <nav className="hidden gap-8 font-mono text-xs uppercase tracking-[0.18em] text-[#1F1F1B]/70 md:flex">
            <a href="#about" className="transition hover:text-[#1F1F1B]">
              About
            </a>
            <a href="#work" className="transition hover:text-[#1F1F1B]">
              Work
            </a>
            <a href="#stack" className="transition hover:text-[#1F1F1B]">
              Stack
            </a>
            <a href="#contact" className="transition hover:text-[#1F1F1B]">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <About />
        <Work />
        <StackSection />
        <Contact />
      </main>
    </div>
  );
}

function FlyingGlyphs({ color = "rgba(182,90,60,0.18)" }) {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute left-[6%] top-[16%] h-10 w-10 border"
        style={{ borderColor: color }}
        animate={{
          x: [0, 24, 0],
          y: [0, -22, 0],
          rotate: [0, 18, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute left-[22%] top-[62%] h-14 w-14 rounded-full border"
        style={{ borderColor: color }}
        animate={{
          x: [0, -18, 0],
          y: [0, 16, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute right-[10%] top-[20%] h-3 w-20"
        style={{ background: color }}
        animate={{
          x: [0, -26, 0],
          y: [0, 14, 0],
          rotate: [0, -10, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute right-[18%] bottom-[16%] h-0 w-0 border-b-[22px] border-l-[14px] border-r-[14px] border-l-transparent border-r-transparent"
        style={{ borderBottomColor: color }}
        animate={{
          x: [0, 22, 0],
          y: [0, -18, 0],
          rotate: [0, 12, 0],
        }}
        transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#1F1F1B]/10">
      <div className="absolute inset-0">
        <motion.div
          className="absolute -left-24 top-[-40px] h-80 w-80 rounded-full blur-3xl"
          style={{ background: "rgba(182,90,60,0.20)" }}
          animate={{ x: [0, 48, 0], y: [0, 36, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-80px] top-12 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "rgba(107,122,69,0.18)" }}
          animate={{ x: [0, -60, 0], y: [0, -28, 0], scale: [1, 1.14, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-80px] left-[26%] h-72 w-72 rounded-full blur-3xl"
          style={{ background: "rgba(217,199,162,0.30)" }}
          animate={{ y: [0, -28, 0], x: [0, 22, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-[48%] top-[10%] h-56 w-56 rounded-full blur-3xl"
          style={{ background: "rgba(255,255,255,0.18)" }}
          animate={{ x: [0, 20, 0], y: [0, -18, 0], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(31,31,27,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(31,31,27,0.07) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
          animate={{ backgroundPosition: ["0px 0px", "42px 42px", "0px 0px"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <motion.div
          className="absolute inset-y-0 left-[-20%] w-[55%] rotate-[18deg] opacity-50"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0) 100%)",
            filter: "blur(14px)",
          }}
          animate={{ x: ["0%", "140%", "0%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="pointer-events-none absolute left-[55%] top-[12%] h-48 w-48 rounded-full border border-[#B65A3C]/15"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="pointer-events-none absolute left-[58%] top-[15%] h-36 w-36 rounded-full border border-[#6B7A45]/15"
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />

        <FlyingGlyphs color="rgba(182,90,60,0.18)" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-[16px] uppercase tracking-[0.32em] text-[#6B7A45]"
            >
              SDET first · PM by extension
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-2 max-w-4xl font-serif text-5xl leading-[0.96] md:text-6xl"
              style={{ fontFamily: "Georgia, Times New Roman, serif" }}
            >
              I build
              <motion.span
                className="block italic"
                style={{
                  background:
                    "linear-gradient(90deg, #B65A3C 0%, #CF8E56 35%, #6B7A45 70%, #B65A3C 100%)",
                  backgroundSize: "220% 220%",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                reliable quality systems
              </motion.span>
              for teams that need both
              <span className="block">engineering depth and execution flow.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-8 max-w-2xl text-lg leading-8 text-[#1F1F1B]/72"
            >
              I am an SDET focused on automation, release confidence, and quality
              architecture. In some projects, I also step into PM-style
              responsibilities to help teams stay aligned and move work forward.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <motion.a
                href="#work"
                whileHover={{ y: -2 }}
                className="group relative inline-flex items-center gap-2 overflow-hidden border border-[#1F1F1B] bg-[#1F1F1B] px-6 py-3 text-sm font-medium text-[#F5F1E8]"
              >
                <motion.span
                  className="pointer-events-none absolute inset-y-0 left-[-30%] w-[42%] skew-x-[-24deg] bg-white/20"
                  animate={{ x: ["0%", "280%", "0%"] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                />
                <span className="relative z-10">View selected work</span>
                <ArrowUpRight
                  size={16}
                  className="relative z-10 transition-transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 border border-[#1F1F1B]/25 px-6 py-3 text-sm font-medium text-[#1F1F1B] transition hover:border-[#1F1F1B]"
              >
                Get in touch
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="relative"
          >
            <motion.div
              className="absolute left-0 top-0 h-24 w-24 border border-[#1F1F1B]/10 bg-[#D9C7A2]"
              animate={{ rotate: [0, 6, 0], y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute right-8 top-10 h-16 w-16 rounded-full bg-[#6B7A45]"
              animate={{ y: [0, 10, 0], x: [0, -8, 0], scale: [1, 1.06, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-12 left-10 h-0 w-0 border-b-[80px] border-l-[50px] border-r-[50px] border-b-[#B65A3C] border-l-transparent border-r-transparent"
              animate={{ y: [0, -10, 0], rotate: [0, -4, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative ml-auto mt-10 max-w-md overflow-hidden border border-[#1F1F1B]/12 bg-[#EFE7D6] p-7 shadow-[12px_12px_0px_#1F1F1B]">
              <motion.div
                className="pointer-events-none absolute inset-0"
                animate={{
                  background: [
                    "linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.10) 40%, rgba(255,255,255,0) 72%)",
                    "linear-gradient(120deg, rgba(255,255,255,0) 18%, rgba(255,255,255,0.20) 48%, rgba(255,255,255,0) 78%)",
                    "linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.10) 40%, rgba(255,255,255,0) 72%)",
                  ],
                }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.div
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-2xl"
                style={{ background: "rgba(182,90,60,0.12)" }}
                animate={{ scale: [1, 1.18, 1], x: [0, -12, 0], y: [0, 12, 0] }}
                transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.div
                className="pointer-events-none absolute -bottom-10 left-[-20px] h-32 w-44 blur-2xl"
                style={{ background: "rgba(107,122,69,0.12)" }}
                animate={{ x: [0, 22, 0], scale: [1, 1.08, 1] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.div
                className="pointer-events-none absolute right-8 top-7 rounded-full border border-[#B65A3C]/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#B65A3C]/90"
                animate={{ y: [0, -6, 0], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                quality
              </motion.div>

              <p className="relative z-10 font-mono text-[11px] uppercase tracking-[0.24em] text-[#1F1F1B]/55">
                Current profile
              </p>

              <div className="relative z-10 mt-8 space-y-6">
                <div>
                  <p
                    className="font-serif text-2xl"
                    style={{ fontFamily: "Georgia, Times New Roman, serif" }}
                  >
                    SDET mindset
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[#1F1F1B]/72">
                    Automation, tooling, pipeline thinking, root-cause analysis,
                    and quality ownership.
                  </p>
                </div>

                <div className="border-t border-[#1F1F1B]/10 pt-6">
                  <p
                    className="font-serif text-2xl"
                    style={{ fontFamily: "Georgia, Times New Roman, serif" }}
                  >
                    Delivery support
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[#1F1F1B]/72">
                    When needed, I also support planning, priorities, status
                    visibility, and coordination across teams.
                  </p>
                </div>

                <div className="border-t border-[#1F1F1B]/10 pt-6">
                  <p
                    className="font-serif text-2xl"
                    style={{ fontFamily: "Georgia, Times New Roman, serif" }}
                  >
                    What matters most
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[#1F1F1B]/72">
                    Fewer blind spots, more confidence before release, and
                    engineering work that scales with the product.
                  </p>
                </div>
              </div>

              <motion.div
                className="absolute bottom-0 left-0 h-[4px]"
                style={{
                  background:
                    "linear-gradient(90deg, #B65A3C 0%, #D9C7A2 50%, #6B7A45 100%)",
                }}
                animate={{ width: ["35%", "92%", "35%"] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const cards = [
    {
      title: "Focus",
      text: "I work on UI and API automation, delivery quality, process reliability, and practical test strategy for real product teams.",
      bg: "bg-white/55",
      border: "border-[#1F1F1B]/10",
      accent: "#6B7A45",
    },
    {
      title: "Role mix",
      text: "My main value is SDET work. PM tasks appear as a supporting layer when execution needs stronger structure and follow-through.",
      bg: "bg-[#DDE3D0]",
      border: "border-[#6B7A45]/20",
      accent: "#6B7A45",
    },
    {
      title: "Approach",
      text: "I prefer systems that are understandable, observable, and useful for real teams: better automation coverage, clearer release signals, fewer manual bottlenecks, and better coordination when complexity increases.",
      bg: "bg-[#EED7CD]",
      border: "border-[#B65A3C]/20",
      accent: "#B65A3C",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#1F1F1B]/10"
    >
      <div className="absolute inset-0">
        <motion.div
          className="absolute left-[-5%] top-10 h-[70%] w-[45%] rounded-full blur-3xl"
          style={{ background: "rgba(217,199,162,0.18)" }}
          animate={{ x: [0, 18, 0], y: [0, -18, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-10%] bottom-0 h-[65%] w-[35%] rounded-full blur-3xl"
          style={{ background: "rgba(107,122,69,0.12)" }}
          animate={{ x: [0, -24, 0], y: [0, 16, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(31,31,27,0.06) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
          animate={{ backgroundPosition: ["0px 0px", "64px 0px", "0px 0px"] }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        />
        <FlyingGlyphs color="rgba(107,122,69,0.16)" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#B65A3C]">
            About
          </p>
          <h2
            className="mt-4 font-serif text-4xl leading-tight"
            style={{ fontFamily: "Georgia, Times New Roman, serif" }}
          >
            Engineering quality
            <br />
            with structure,
            <br />
            not noise.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-[320px_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.25 }}
            className="relative border border-[#1F1F1B]/10 bg-[#EFE7D6] p-4 shadow-[10px_10px_0px_#D9C7A2]"
          >
            <motion.div
              className="pointer-events-none absolute -left-3 -top-3 h-14 w-14 border border-[#B65A3C]/25"
              animate={{ rotate: [0, 8, 0], scale: [1, 1.04, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 rounded-full border border-[#6B7A45]/20"
              animate={{ scale: [1, 1.12, 1], x: [0, -6, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="pointer-events-none absolute inset-0"
              animate={{
                background: [
                  "linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.12) 35%, rgba(255,255,255,0) 70%)",
                  "linear-gradient(135deg, rgba(255,255,255,0) 18%, rgba(255,255,255,0.22) 50%, rgba(255,255,255,0) 82%)",
                  "linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.12) 35%, rgba(255,255,255,0) 70%)",
                ],
              }}
              transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <img
              src={myPhoto}
              alt="Evgenii Malakhovskii"
              className="relative z-10 h-full w-full object-cover object-top"
            />
          </motion.div>

          <div className="grid gap-6">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3, scale: 1.01 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08 }}
                className={`group relative overflow-hidden border ${card.border} ${card.bg} p-6`}
              >
                <motion.div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                  style={{
                    background: `linear-gradient(90deg, ${card.accent} 0%, rgba(255,255,255,0.8) 50%, ${card.accent} 100%)`,
                    backgroundSize: "220% 100%",
                  }}
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full blur-2xl"
                  style={{ background: `${card.accent}18` }}
                  animate={{ scale: [1, 1.14, 1], x: [0, -10, 0], y: [0, 8, 0] }}
                  transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
                />

                <p
                  className="relative z-10 font-mono text-[11px] uppercase tracking-[0.25em]"
                  style={{ color: card.accent }}
                >
                  {card.title}
                </p>
                <p className="relative z-10 mt-4 max-w-3xl text-base leading-8 text-[#1F1F1B]/78">
                  {card.text}
                </p>

                <motion.div
                  className="relative z-10 mt-5 h-[1px] bg-[#1F1F1B]/10"
                  initial={{ scaleX: 0.45 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section
      id="work"
      className="relative overflow-hidden border-t border-[#1F1F1B]/10"
    >
      <div className="absolute inset-0">
        <motion.div
          className="absolute left-[-8%] top-16 h-64 w-64 rounded-full blur-3xl"
          style={{ background: "rgba(182,90,60,0.12)" }}
          animate={{ x: [0, 24, 0], y: [0, -12, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-6%] bottom-8 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "rgba(107,122,69,0.12)" }}
          animate={{ x: [0, -18, 0], y: [0, 18, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <FlyingGlyphs color="rgba(182,90,60,0.14)" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#B65A3C]">
              Selected work
            </p>
            <h2
              className="mt-4 font-serif text-4xl leading-tight"
              style={{ fontFamily: "Georgia, Times New Roman, serif" }}
            >
              Not just testing.
              <br />
              Quality systems in motion.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#1F1F1B]/65">
            A mix of automation thinking, engineering execution, and delivery
            support where it creates more clarity.
          </p>
        </div>

        <div className="mt-12 grid gap-6">
          {PROJECTS.map((item, index) => {
            const cardStyles =
              item.tone === "dark"
                ? "bg-[#1F1F1B] text-[#F5F1E8] border-[#1F1F1B]"
                : item.tone === "olive"
                ? "bg-[#DDE3D0] text-[#1F1F1B] border-[#6B7A45]/20"
                : "bg-[#EFE7D6] text-[#1F1F1B] border-[#1F1F1B]/10";

            const mutedText =
              item.tone === "dark" ? "text-[#F5F1E8]/75" : "text-[#1F1F1B]/72";

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden border ${cardStyles}`}
              >
                <div className="grid min-h-[240px] md:grid-cols-[110px_1fr_90px]">
                  <div className="relative border-r border-current/10 p-6">
                    <p
                      className="font-mono text-xs tracking-[0.24em]"
                      style={{ color: item.accent }}
                    >
                      {item.number}
                    </p>

                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: 88 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.15 + index * 0.08 }}
                      className="mt-6 w-[2px] bg-current/20"
                    />
                  </div>

                  <div className="relative p-8 md:p-10">
                    <motion.div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 opacity-80"
                    >
                      {item.shape === "circle" && (
                        <>
                          <motion.div
                            className="absolute -right-10 top-6 h-32 w-32 rounded-full"
                            style={{ background: `${item.accent}22` }}
                            animate={{ y: [0, -8, 0], x: [0, 6, 0] }}
                            transition={{
                              duration: 5,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />
                          <motion.div
                            className="absolute bottom-[-20px] left-[28%] h-24 w-24 rounded-full border"
                            style={{ borderColor: `${item.accent}55` }}
                            animate={{ scale: [1, 1.08, 1] }}
                            transition={{
                              duration: 4.5,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />
                        </>
                      )}

                      {item.shape === "line" && (
                        <>
                          <motion.div
                            className="absolute left-0 top-0 h-full w-[35%]"
                            style={{
                              background:
                                "linear-gradient(90deg, rgba(107,122,69,0.16), rgba(107,122,69,0))",
                            }}
                            animate={{ x: [-20, 20, -20] }}
                            transition={{
                              duration: 7,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />
                          <motion.div
                            className="absolute bottom-8 right-8 h-[2px]"
                            style={{ background: item.accent }}
                            animate={{ width: [80, 150, 80] }}
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />
                        </>
                      )}

                      {item.shape === "square" && (
                        <>
                          <motion.div
                            className="absolute right-10 top-8 h-24 w-24"
                            style={{ background: "rgba(245,241,232,0.08)" }}
                            animate={{ rotate: [0, 8, 0], y: [0, -6, 0] }}
                            transition={{
                              duration: 5.5,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />
                          <motion.div
                            className="absolute bottom-6 left-10 h-16 w-40 border"
                            style={{ borderColor: "rgba(245,241,232,0.14)" }}
                            animate={{ x: [0, 12, 0] }}
                            transition={{
                              duration: 6,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />
                        </>
                      )}
                    </motion.div>

                    <motion.p
                      initial={{ opacity: 0, letterSpacing: "0.1em" }}
                      whileInView={{ opacity: 1, letterSpacing: "0.18em" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="relative z-10 font-mono text-[11px] uppercase"
                      style={{ color: item.accent }}
                    >
                      Case study
                    </motion.p>

                    <motion.h3
                      whileHover={{ x: 6 }}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      className="relative z-10 mt-4 max-w-3xl font-serif text-3xl leading-tight md:text-[42px]"
                      style={{ fontFamily: "Georgia, Times New Roman, serif" }}
                    >
                      {item.title}
                    </motion.h3>

                    <p
                      className={`relative z-10 mt-5 max-w-2xl text-base leading-8 ${mutedText}`}
                    >
                      {item.text}
                    </p>

                    <motion.div
                      className="relative z-10 mt-8 h-[1px] origin-left bg-current/20"
                      initial={{ scaleX: 0.35 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.45 }}
                    />
                  </div>

                  <div className="flex items-start justify-end p-6 md:p-8">
                    <motion.div
                      whileHover={{ rotate: 45, scale: 1.12 }}
                      transition={{ type: "spring", stiffness: 240, damping: 14 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-current/15"
                    >
                      <span className="text-xl" style={{ color: item.accent }}>
                        ↗
                      </span>
                    </motion.div>
                  </div>
                </div>

                <motion.div
                  className="absolute bottom-0 left-0 h-[4px]"
                  style={{ background: item.accent }}
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.15 + index * 0.08 }}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StackSection() {
  return (
    <section
      id="stack"
      className="relative overflow-hidden border-y border-[#1F1F1B]/10 bg-[#DDE3D0]"
    >
      <div className="absolute inset-0">
        <motion.div
          className="absolute -left-20 top-10 h-64 w-64 rounded-full blur-3xl"
          style={{ background: "rgba(245,241,232,0.28)" }}
          animate={{ x: [0, 24, 0], y: [0, -20, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-60px] bottom-[-20px] h-72 w-72 rounded-full blur-3xl"
          style={{ background: "rgba(182,90,60,0.16)" }}
          animate={{ x: [0, -26, 0], y: [0, 18, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(31,31,27,0.08) 0 1px, transparent 1px 24px)",
          }}
          animate={{ backgroundPosition: ["0px 0px", "80px 80px", "0px 0px"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        <FlyingGlyphs color="rgba(245,241,232,0.20)" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#B65A3C]">
            Stack
          </p>
          <h2
            className="mt-4 font-serif text-4xl leading-tight"
            style={{ fontFamily: "Georgia, Times New Roman, serif" }}
          >
            Tools are part of the system,
            <br />
            not the whole story.
          </h2>
          <motion.div
            className="mt-8 h-[2px] w-40 origin-left bg-[#1F1F1B]/20"
            animate={{ scaleX: [1, 1.35, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STACK.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.02 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.03 }}
              className="group relative overflow-hidden border border-[#1F1F1B]/14 bg-[#F5F1E8]/90 px-4 py-4"
            >
              <motion.div
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{
                  background:
                    "linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 44%, rgba(255,255,255,0) 78%)",
                }}
                animate={{ x: ["-140%", "160%"] }}
                transition={{
                  duration: 5 + (index % 4),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.12,
                }}
              />
              <motion.div
                className="pointer-events-none absolute right-2 top-2 h-10 w-10 rounded-full blur-xl"
                style={{
                  background:
                    index % 2 === 0 ? "rgba(182,90,60,0.12)" : "rgba(107,122,69,0.14)",
                }}
                animate={{ scale: [1, 1.16, 1], opacity: [0.6, 1, 0.6] }}
                transition={{
                  duration: 3.8 + (index % 5),
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#1F1F1B]/15"
                animate={{ scaleX: [0.4, 1, 0.4] }}
                transition={{
                  duration: 4.5 + (index % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <p className="relative z-10 font-mono text-xs uppercase tracking-[0.16em] text-[#1F1F1B]">
                {item}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#B65A3C] text-[#F5F1E8]">
      <div className="absolute inset-0">
        <motion.div
          className="absolute left-[-10%] top-[-10%] h-96 w-96 rounded-full blur-3xl"
          style={{ background: "rgba(245,241,232,0.12)" }}
          animate={{ x: [0, 28, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-8%] bottom-[-15%] h-96 w-96 rounded-full blur-3xl"
          style={{ background: "rgba(31,31,27,0.18)" }}
          animate={{ x: [0, -24, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(245,241,232,0.2) 1px, transparent 1px), linear-gradient(rgba(245,241,232,0.2) 1px, transparent 1px)",
            backgroundSize: "54px 54px",
          }}
          animate={{ backgroundPosition: ["0px 0px", "54px 54px", "0px 0px"] }}
          transition={{ duration: 19, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="pointer-events-none absolute left-[15%] top-[18%] h-24 w-24 rounded-full border border-white/15"
          animate={{ scale: [1, 1.16, 1], x: [0, 18, 0], y: [0, -14, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute right-[18%] bottom-[22%] h-16 w-32"
          style={{ background: "rgba(245,241,232,0.12)" }}
          animate={{ x: [0, -16, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#F5F1E8]/70">
            Contact
          </p>
          <h2
            className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl"
            style={{ fontFamily: "Georgia, Times New Roman, serif" }}
          >
            Looking for an SDET who can also help keep complex work moving?
          </h2>
        </div>

        <motion.div
          whileHover={{ y: -4 }}
          className="relative overflow-hidden border border-white/20 bg-[#1F1F1B]/10 p-8 backdrop-blur-sm"
        >
          <motion.div
            className="pointer-events-none absolute inset-0"
            animate={{
              background: [
                "linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.12) 44%, rgba(255,255,255,0) 82%)",
                "linear-gradient(135deg, rgba(255,255,255,0) 18%, rgba(255,255,255,0.22) 48%, rgba(255,255,255,0) 80%)",
                "linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.12) 44%, rgba(255,255,255,0) 82%)",
              ],
            }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl"
            style={{ background: "rgba(245,241,232,0.10)" }}
            animate={{ scale: [1, 1.18, 1], x: [0, -10, 0], y: [0, 12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-full"
            style={{
              background:
                "linear-gradient(90deg, rgba(245,241,232,0.4) 0%, rgba(255,255,255,1) 50%, rgba(245,241,232,0.4) 100%)",
              backgroundSize: "220% 100%",
            }}
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
          />

          <p className="relative z-10 font-mono text-[11px] uppercase tracking-[0.24em] text-[#F5F1E8]/70">
            Reach out
          </p>
          <p className="relative z-10 mt-5 text-sm leading-7 text-[#F5F1E8]/78">
            Reach me directly in Telegram or LinkedIn.
          </p>

          <div className="relative z-10 mt-8 flex flex-col gap-3">
            <motion.a
              href={LINKS.telegram}
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 4 }}
              className="group inline-flex items-center justify-between border border-white/20 px-4 py-3 text-sm hover:border-white/40"
            >
              Telegram · @malackowski
              <ArrowUpRight className="transition-transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" size={16} />
            </motion.a>
            <motion.a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 4 }}
              className="group inline-flex items-center justify-between border border-white/20 px-4 py-3 text-sm hover:border-white/40"
            >
              LinkedIn
              <ArrowUpRight className="transition-transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" size={16} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
