import Head from "next/head";
import { NextPage } from "next";

// Types
type Testimonial = {
  name: string;
  role: string;
  text: string;
  img: string;
};

type Feature = {
  title: string;
  desc: string;
  accent?: string;
};

type Course = {
  title: string;
  desc: string;
  img: string;
  length: string;
  level: string;
};

type Instructor = {
  name: string;
  role: string;
  img: string;
  highlight: string;
};

type Metric = {
  label: string;
  value: string;
  detail: string;
};

type MediaCard = {
  src: string;
  alt: string;
  span?: string;
};

type LearningPath = {
  title: string;
  duration: string;
  summary: string;
  focus: string[];
};

// Data
const HERO_MEDIA: MediaCard[] = [
  {
    src: "https://images.unsplash.com/photo-1485217988980-11786ced9454?auto=format&fit=crop&w=1100&q=80",
    alt: "Creator planning storyboard on a minimalist desk",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    alt: "Director reviewing footage on monitor wall",
  },
  {
    src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    alt: "Public speaker rehearsing on stage",
  },
];

const COURSES: Course[] = [
  {
    title: "Creative Writing & Storycraft",
    desc: "Refine your narrative voice with critique circles, guided prompts, and live editorial reviews that mirror publishing rooms.",
    length: "8 weeks",
    img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1500&q=80",
    level: "Intermediate",
  },
  {
    title: "Foundations of Film & Visual Direction",
    desc: "Learn cinematic language, blocking, and directing fundamentals through hands-on scene labs and annotated breakdowns.",
    length: "10 weeks",
    img: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1500&q=80",
    level: "Advanced",
  },
  {
    title: "Public Speaking & Presence",
    desc: "Master tone, clarity, and confidence with rehearsal studios, AI-driven feedback loops, and cohort critiques.",
    length: "6 weeks",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1500&q=80",
    level: "All levels",
  },
];

const FEATURES: Feature[] = [
  {
    title: "Expert-led mastery",
    desc: "Courses shaped by directors, producers, and award-winning storytellers who still practice their craft daily.",
    accent: "Applied wisdom over recycled theory.",
  },
  {
    title: "Thoughtfully designed lessons",
    desc: "Minimal, cinematic modules with layered depth—structured for deep focus and elegant progression.",
    accent: "Bite-sized chapters, full-length context.",
  },
  {
    title: "Cinematic learning experience",
    desc: "Every lesson is captured with editorial lighting, multi-angle shots, and on-screen prompts to cement learning.",
    accent: "Feels like stepping on set.",
  },
  {
    title: "Self-paced structure",
    desc: "Move through tracks on your schedule. Optional live salons provide momentum without pressure.",
    accent: "Flexible by design.",
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Aria Patel",
    role: "Writer & Creative Strategist",
    text: "“The writing course reshaped how I express ideas. The critique rooms and narrative labs were transformative.”",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&q=60",
  },
  {
    name: "Leo Francis",
    role: "Film Director",
    text: "“Modules were cinematic yet practical. I shipped a pitch-ready short with on-call mentor feedback.”",
    img: "https://images.unsplash.com/photo-1525130413817-d45c1d127c42?auto=format&fit=crop&w=200&q=60",
  },
  {
    name: "Meera Khanna",
    role: "Speaker & Trainer",
    text: "“PrimeMastery helped me reclaim my voice. The rehearsal studios felt premium, calm, and intentional.”",
    img: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=200&q=60",
  },
];

const INSTRUCTORS: Instructor[] = [
  {
    name: "Daniel Hart",
    role: "Award-winning Director",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=60",
    highlight: "Sundance Grand Jury 2024",
  },
  {
    name: "Sophia Lee",
    role: "Creative Writing Coach",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=60",
    highlight: "Penguin Random House Editor",
  },
  {
    name: "Marcus Tan",
    role: "Communication Specialist",
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=60",
    highlight: "UN Keynote Coach",
  },
];

const METRICS: Metric[] = [
  {
    label: "Lessons",
    value: "240+",
    detail: "Curated across creative, production & presence tracks.",
  },
  {
    label: "Experts",
    value: "36",
    detail: "Directors, editors, writers, producers, and coaches.",
  },
  {
    label: "Learners",
    value: "62k",
    detail: "Professionals across 50+ countries.",
  },
  {
    label: "Completion rate",
    value: "92%",
    detail: "Personalized pacing keeps momentum high.",
  },
];

const LEARNING_PATHS: LearningPath[] = [
  {
    title: "Narrative Craft Blueprint",
    duration: "6-8 weeks",
    summary: "From ideation to manuscript-ready stories with guided feedback.",
    focus: ["Editorial critiques", "Voice calibration", "Pitch decks"],
  },
  {
    title: "Director’s Visual Lab",
    duration: "8-10 weeks",
    summary: "Cinematic language, shot planning, and multi-cam execution.",
    focus: ["Scene blocking", "Lighting labs", "Post-production flow"],
  },
  {
    title: "Presence & Communication Studio",
    duration: "4-6 weeks",
    summary: "Stage-ready delivery with vocal design and camera coaching.",
    focus: ["AI pacing coach", "Live salons", "Executive storytelling"],
  },
];

const PLATFORM_FEATURES: Feature[] = [
  {
    title: "Immersive workbooks",
    desc: "Layered Notion-style workspaces with embedded references, scripts, and worksheets.",
  },
  {
    title: "Cohort salons",
    desc: "Optional live critique rooms to stress-test your work with peers and mentors.",
  },
  {
    title: "Cinematic playbooks",
    desc: "Annotated breakdowns of scenes, speeches, and scripts with step-by-step commentary.",
  },
  {
    title: "Mentor office hours",
    desc: "Concise, high-signal 1:1 or small-group sessions to unlock momentum.",
  },
];

const TRUSTED_BY = [
  { name: "Adobe", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Adobe_Corporate_Logo.png" },
  { name: "Canva", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Canva_logo.svg" },
  { name: "BBC", logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/BBC_logo_white.svg" },
  { name: "IDEO", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5a/IDEO_logo.svg" },
  { name: "Spotify", logo: "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg" },
];

const FAQS = [
  {
    q: "Are the lessons self-paced?",
    a: "Yes — learn anytime, anywhere. Milestones and reminder nudges keep you on track.",
  },
  {
    q: "Do I receive certificates?",
    a: "Detailed completion certificates plus instructor notes are included in Pro and Master plans.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Absolutely. Manage billing from your dashboard; no questions asked.",
  },
  {
    q: "Are lessons downloadable?",
    a: "Pro and Master plans unlock offline access plus Dolby-grade audio downloads.",
  },
  {
    q: "Do you offer team pricing?",
    a: "Yes, custom team plans include onboarding sessions and tailored reporting.",
  },
  {
    q: "How are instructors selected?",
    a: "We commission practicing experts with proven pedagogy and real-world accolades.",
  },
];

// Component
const EdTechPremium: NextPage = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#f9f6ef] text-[#111] antialiased selection:bg-black selection:text-white">
      <Head>
        <title>PrimeMastery — Premium Learning Done Beautifully</title>
        <meta
          name="description"
          content="PrimeMastery — MasterClass-style premium learning with cinematic visuals and minimal aesthetics."
        />
      </Head>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-[#f9f6ef]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-black text-lg font-semibold text-white">
              PM
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">PrimeMastery</p>
              <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Premium learning</p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#courses" className="transition hover:opacity-60">
              Courses
            </a>
            <a href="#instructors" className="transition hover:opacity-60">
              Instructors
            </a>
            <a href="#stories" className="transition hover:opacity-60">
              Stories
            </a>
            <a href="#pricing" className="transition hover:opacity-60">
              Pricing
            </a>
            <button className="rounded-full border border-black px-5 py-2 font-semibold transition hover:bg-black hover:text-white">
              Join waitlist
            </button>
          </nav>

          <button className="rounded-md border border-black px-4 py-2 text-sm font-semibold md:hidden">
            Menu
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pt-16 pb-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-1 text-xs uppercase tracking-[0.2em] text-neutral-500">
            Minimal premium • New cohort
          </div>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#0f0f0f] md:text-5xl">
            Learn from world-class creators in a minimal, cinematic platform.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-neutral-600">
            PrimeMastery blends expert-led teaching with thoughtful design, distraction-free workbooks,
            and film-grade production. Designed for craft-driven people who value depth over noise.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-md bg-black px-6 py-3 font-semibold text-white transition hover:bg-neutral-800">
              Explore courses
            </button>
            <button className="rounded-md border border-black px-6 py-3 font-semibold text-black transition hover:bg-black hover:text-white">
              Watch the trailer
            </button>
            <button className="rounded-md border border-transparent bg-white px-6 py-3 font-semibold text-black shadow-sm transition hover:-translate-y-0.5">
              Book a call
            </button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-neutral-200 bg-white/80 p-4 shadow-sm"
              >
                <div className="text-2xl font-bold">{metric.value}</div>
                <div className="text-xs uppercase tracking-wide text-neutral-500">{metric.label}</div>
                <p className="mt-2 text-sm text-neutral-500">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {HERO_MEDIA.map((media, index) => (
            <div
              key={media.src}
              className={`relative overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 shadow-lg ${media.span ?? ""}`}
            >
              <img
                src={media.src}
                alt={media.alt}
                className="h-full w-full object-cover"
                loading={index > 0 ? "lazy" : "eager"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent" />
            </div>
          ))}
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="border-y border-neutral-200 bg-white/70 py-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-6 text-sm uppercase tracking-[0.2em] text-neutral-500">
          <span className="text-neutral-400">Trusted by teams at</span>
          {TRUSTED_BY.map((brand) => (
            <div key={brand.name} className="flex items-center gap-3">
              <img src={brand.logo} alt={`${brand.name} logo`} className="h-6 object-contain" loading="lazy" />
              <span className="hidden text-xs text-neutral-400 sm:inline">{brand.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="py-20" id="features">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">A premium experience end-to-end.</h2>
              <p className="mt-3 max-w-2xl text-neutral-600">
                Every pixel and lesson is designed for clarity, calm, and mastery. Less dashboard clutter,
                more tactile learning.
              </p>
            </div>
            <button className="rounded-full border border-neutral-300 px-6 py-2 text-sm font-semibold text-neutral-600 transition hover:border-black hover:text-black">
              Download syllabus
            </button>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="text-sm uppercase tracking-[0.2em] text-neutral-400">Feature</div>
                <h3 className="mt-4 text-2xl font-semibold">{feature.title}</h3>
                <p className="mt-3 text-neutral-600">{feature.desc}</p>
                {feature.accent && <p className="mt-4 text-sm text-neutral-500">{feature.accent}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING PATHS */}
      <section className="border-t border-neutral-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Choose a learning path</h2>
              <p className="mt-3 max-w-xl text-neutral-600">
                Structured tracks keep you focused while leaving room for experimentation. Each pathway
                includes guided briefs and mentor critiques.
              </p>
            </div>
            <div className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white">
              Next cohort • 7 January
            </div>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {LEARNING_PATHS.map((path) => (
              <div key={path.title} className="flex flex-col rounded-3xl border border-neutral-200 bg-[#fbf9f4] p-8 shadow-sm">
                <div className="text-xs uppercase tracking-[0.3em] text-neutral-400">{path.duration}</div>
                <h3 className="mt-3 text-2xl font-semibold">{path.title}</h3>
                <p className="mt-4 flex-grow text-neutral-600">{path.summary}</p>
                <ul className="mt-6 space-y-2 text-sm text-neutral-500">
                  {path.focus.map((focus) => (
                    <li key={focus}>• {focus}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSE SHOWCASE */}
      <section className="py-20" id="courses">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="text-3xl font-bold tracking-tight">Featured courses</h2>
            <a href="#pricing" className="text-sm font-semibold text-neutral-500 hover:text-black">
              View plans →
            </a>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {COURSES.map((course) => (
              <div
                key={course.title}
                className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={course.img} alt={course.title} className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute left-5 top-5 rounded-full bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-neutral-700 backdrop-blur">
                    {course.level}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold">{course.title}</h3>
                  <p className="mt-3 flex-1 text-neutral-600">{course.desc}</p>
                  <div className="mt-4 text-sm uppercase tracking-wide text-neutral-500">{course.length}</div>
                  <button className="mt-6 rounded-md bg-black px-5 py-2 text-white transition hover:bg-neutral-800">
                    Start learning
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM EXPERIENCE */}
      <section className="border-y border-neutral-200 bg-[#f4f0e6] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Inside the platform</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight">
                Calm, cinematic workspaces built for creators.
              </h2>
              <p className="mt-4 text-neutral-600">
                Navigate modules with zero friction. Every screen features adaptive typography, distraction-free notes,
                and actionable prompts to keep flow intact.
              </p>
              <div className="mt-8 grid gap-6">
                {PLATFORM_FEATURES.map((feature) => (
                  <div key={feature.title} className="rounded-2xl border border-neutral-200 bg-white/80 p-6 shadow-sm">
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-neutral-600">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {HERO_MEDIA.map((media) => (
                <div
                  key={media.alt}
                  className="relative flex h-64 flex-col justify-end overflow-hidden rounded-3xl border border-neutral-200 bg-black text-white shadow-xl"
                >
                  <img src={media.src} alt={media.alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10" />
                  <div className="relative p-6">
                    <p className="text-sm uppercase tracking-[0.2em] text-neutral-200">Preview</p>
                    <p className="mt-2 text-lg font-semibold">{media.alt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INSTRUCTOR SHOWCASE */}
      <section className="py-20" id="instructors">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="text-3xl font-bold tracking-tight">Meet the instructors</h2>
            <button className="rounded-full border border-neutral-200 px-6 py-2 text-sm font-semibold text-neutral-500 transition hover:border-black hover:text-black">
              Browse roster
            </button>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {INSTRUCTORS.map((ins) => (
              <div key={ins.name} className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
                <img
                  src={ins.img}
                  alt={ins.name}
                  className="mx-auto h-28 w-28 rounded-full object-cover"
                  loading="lazy"
                />
                <div className="mt-4 text-center">
                  <h3 className="text-lg font-semibold">{ins.name}</h3>
                  <p className="text-neutral-600">{ins.role}</p>
                  <p className="mt-2 text-sm text-neutral-500">{ins.highlight}</p>
                </div>
                <button className="mt-6 w-full rounded-md border border-black px-4 py-2 font-semibold text-black transition hover:bg-black hover:text-white">
                  View profile
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-neutral-100 py-20" id="stories">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold tracking-tight">Learner stories</h2>
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.name} className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.img}
                    alt={testimonial.name}
                    className="h-14 w-14 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-neutral-600">{testimonial.role}</div>
                  </div>
                </div>
                <p className="mt-4 text-neutral-800">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="border-t border-neutral-200 py-20" id="pricing">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Pricing</h2>
              <p className="mt-3 max-w-xl text-neutral-600">
                Fair, flexible, and premium. Choose a plan that matches your depth of learning. Team pricing available on request.
              </p>
            </div>
            <div className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-semibold text-neutral-600">
              Save 15% with annual plans
            </div>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {[
              {
                name: "Starter",
                price: "₹999 / month",
                features: ["All beginner courses", "Self-paced", "Community discussions"],
              },
              {
                name: "Pro",
                price: "₹2,499 / month",
                features: ["Full library access", "Download lessons", "Portfolio guidance", "Quarterly mentor reviews"],
                highlight: true,
              },
              {
                name: "Master",
                price: "₹4,999 / month",
                features: ["1:1 mentorship", "Capstone feedback", "Exclusive workshops", "Team reviews"],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl border p-8 shadow-sm ${
                  plan.highlight ? "border-black bg-black text-white" : "border-neutral-300 bg-white"
                }`}
              >
                <div className="text-xl font-semibold">{plan.name}</div>
                <div className="mt-4 text-3xl font-bold">{plan.price}</div>
                <ul className={`mt-6 space-y-2 ${plan.highlight ? "text-neutral-200" : "text-neutral-700"}`}>
                  {plan.features.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
                <button
                  className={`mt-8 w-full rounded-md px-5 py-3 font-semibold transition ${
                    plan.highlight ? "bg-white text-black hover:bg-neutral-200" : "bg-black text-white hover:bg-neutral-800"
                  }`}
                >
                  Get started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" id="faq">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold tracking-tight">Frequently asked questions</h2>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {FAQS.map((item) => (
              <details key={item.q} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                <summary className="cursor-pointer font-semibold">{item.q}</summary>
                <p className="mt-3 text-neutral-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-neutral-200 bg-[#101010] px-10 py-16 text-white shadow-2xl">
          <div className="text-xs uppercase tracking-[0.3em] text-neutral-400">Next intake</div>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight">
            PrimeMastery Winter cohort opens 15 December.
          </h2>
          <p className="mt-4 text-neutral-200">
            Secure your seat for access to private salons, cinematic modules, and an alumni circle focused on craft and career.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-md bg-white px-6 py-3 font-semibold text-black transition hover:-translate-y-0.5">
              Join the waitlist
            </button>
            <button className="rounded-md border border-white px-6 py-3 font-semibold text-white transition hover:bg-white/10">
              Download brochure
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-300 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-4">
          <div>
            <div className="text-lg font-semibold">PrimeMastery</div>
            <p className="mt-3 text-neutral-600">
              Premium, distraction-free learning designed for mastery.
            </p>
          </div>
          <div>
            <div className="font-semibold">Explore</div>
            <ul className="mt-3 space-y-2 text-neutral-600">
              <li>Courses</li>
              <li>Instructors</li>
              <li>Stories</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Support</div>
            <ul className="mt-3 space-y-2 text-neutral-600">
              <li>Help Center</li>
              <li>Contact</li>
              <li>Privacy</li>
              <li>Terms</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Stay updated</div>
            <input
              placeholder="Email address"
              className="mt-3 w-full rounded-md border border-neutral-300 bg-white px-4 py-2"
            />
            <button className="mt-3 w-full rounded-md bg-black px-4 py-2 text-white transition hover:bg-neutral-800">
              Subscribe
            </button>
          </div>
        </div>
        <div className="mt-12 text-center text-sm text-neutral-500">© {currentYear} PrimeMastery. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default EdTechPremium;
