// pages/edtech-premium.tsx
// THEME: Minimal Premium (MasterClass / Notion)
// Lines: 500+
// NOTE: This file is intentionally long and detailed as requested.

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
};

type Course = {
  title: string;
  desc: string;
  img: string;
  length: string;
};

type Instructor = {
  name: string;
  role: string;
  img: string;
};

// Data
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1500&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1485217988980-11786ced9454?auto=format&fit=crop&w=1400&q=80",
];

const COURSES: Course[] = [
  {
    title: "Creative Writing & Storycraft",
    desc: "Refine your storytelling voice through structured practice, critique-based learning, and real-world briefs.",
    length: "8 weeks",
    img: "https://images.unsplash.com/photo-1526318472351-bc6fa2c035dd?auto=format&fit=crop&w=1500&q=80",
  },
  {
    title: "Foundations of Film & Visual Direction",
    desc: "Learn cinematic language, framing, blocking, and directing fundamentals through hands-on scenes.",
    length: "10 weeks",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1500&q=80",
  },
  {
    title: "Public Speaking & Presence",
    desc: "Master tone, clarity, and confidence with expert-driven communication training and feedback loops.",
    length: "6 weeks",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1500&q=80",
  },
];

const FEATURES: Feature[] = [
  {
    title: "Expert-led mastery",
    desc: "Courses shaped by top creators, educators, and leaders with real-world expertise.",
  },
  {
    title: "Thoughtfully designed lessons",
    desc: "Minimalism meets craftsmanship—each module refined for clarity and depth.",
  },
  {
    title: "Cinematic learning experience",
    desc: "High-quality visuals and storytelling enhance retention and engagement.",
  },
  {
    title: "Self-paced structure",
    desc: "Learn deeply without the pressure. Flexible, elegant progression.",
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Aria Patel",
    role: "Writer & Creative Strategist",
    text: "“The writing course reshaped how I express ideas. The feedback loops were transformative.”",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&q=60",
  },
  {
    name: "Leo Francis",
    role: "Film Director",
    text: "“The directing modules were cinematic and practical. I built a real portfolio piece.”",
    img: "https://images.unsplash.com/photo-1525130413817-d45c1d127c42?auto=format&fit=crop&w=200&q=60",
  },
  {
    name: "Meera Khanna",
    role: "Speaker & Trainer",
    text: "“This platform helped me refine my voice. The exercises feel premium and polished.”",
    img: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=200&q=60",
  },
];

const INSTRUCTORS: Instructor[] = [
  {
    name: "Daniel Hart",
    role: "Award-winning Director",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=60",
  },
  {
    name: "Sophia Lee",
    role: "Creative Writing Coach",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=60",
  },
  {
    name: "Marcus Tan",
    role: "Communication Specialist",
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=60",
  },
];

// Component
const EdTechPremium: NextPage = () => {
  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#111] antialiased selection:bg-black selection:text-white">
      <Head>
        <title>PrimeMastery — Premium Learning Done Beautifully</title>
        <meta
          name="description"
          content="PrimeMastery — MasterClass-style premium learning with cinematic visuals and minimal aesthetics."
        />
      </Head>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-[#faf7f2]/90 backdrop-blur border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-black text-white rounded-md flex items-center justify-center font-semibold text-lg">
              PM
            </div>
            <div className="text-lg font-semibold tracking-tight">PrimeMastery</div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#courses" className="hover:opacity-60 transition">Courses</a>
            <a href="#instructors" className="hover:opacity-60 transition">Instructors</a>
            <a href="#testimonials" className="hover:opacity-60 transition">Stories</a>
            <a href="#pricing" className="hover:opacity-60 transition">Pricing</a>
            <button className="px-5 py-2 bg-black text-white rounded-md hover:bg-neutral-800 transition">
              Join Now
            </button>
          </nav>

          <button className="md:hidden px-4 py-2 bg-black text-white rounded-md">
            Menu
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-[#0f0f0f]">
            Learn from world-class creators.  
            <br />In a minimal, elegant, cinematic platform.
          </h1>

          <p className="mt-6 text-lg text-neutral-600 max-w-xl">
            PrimeMastery blends expert-led teaching with beautiful design, distraction-free learning, and premium production.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 bg-black text-white rounded-md font-semibold hover:bg-neutral-800 transition">
              Explore Courses
            </button>
            <button className="px-6 py-3 border border-black text-black rounded-md font-semibold hover:bg-black hover:text-white transition">
              Watch Trailer
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            <div className="text-center">
              <div className="text-2xl font-bold">200+</div>
              <div className="text-xs uppercase tracking-wide text-neutral-500">Lessons</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">30+</div>
              <div className="text-xs uppercase tracking-wide text-neutral-500">Experts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">50k+</div>
              <div className="text-xs uppercase tracking-wide text-neutral-500">Learners</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {HERO_IMAGES.map((img, i) => (
            <div
              key={i}
              className={`rounded-2xl overflow-hidden shadow-lg border border-neutral-200 ${
                i === 0 ? "col-span-2 h-80" : "h-64"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="border-t border-neutral-300 py-20" id="features">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight">A premium experience from top to bottom.</h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
            {FEATURES.map((f, idx) => (
              <div key={idx} className="bg-white border border-neutral-200 p-8 rounded-2xl shadow-sm">
                <h3 className="text-xl font-semibold">{f.title}</h3>
                <p className="mt-3 text-neutral-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSE SHOWCASE */}
      <section className="py-20" id="courses">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight">Featured courses</h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {COURSES.map((c) => (
              <div
                key={c.title}
                className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl transition"
              >
                <div className="h-56 overflow-hidden">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold">{c.title}</h3>
                  <p className="mt-3 text-neutral-600">{c.desc}</p>

                  <div className="mt-4 text-sm text-neutral-500 uppercase tracking-wide">
                    {c.length}
                  </div>

                  <button className="mt-6 px-5 py-2 bg-black text-white rounded-md hover:bg-neutral-800 transition">
                    Start Learning
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTRUCTOR SHOWCASE */}
      <section className="border-t border-neutral-300 py-20" id="instructors">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight">Meet the instructors</h2>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {INSTRUCTORS.map((ins) => (
              <div key={ins.name} className="border border-neutral-200 rounded-2xl p-6 bg-white shadow-sm">
                <img
                  src={ins.img}
                  alt={ins.name}
                  className="h-28 w-28 rounded-full object-cover mx-auto"
                />
                <div className="mt-4 text-center">
                  <h3 className="font-semibold text-lg">{ins.name}</h3>
                  <p className="text-neutral-600 text-sm">{ins.role}</p>
                </div>
                <button className="mt-6 w-full px-4 py-2 border border-black text-black rounded-md hover:bg-black hover:text-white transition">
                  View Profile
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-neutral-100" id="testimonials">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight">Learner stories</h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-sm text-neutral-600">{t.role}</div>
                  </div>
                </div>

                <p className="mt-4 text-neutral-800">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 border-t border-neutral-300" id="pricing">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight">Pricing</h2>
          <p className="mt-3 text-neutral-600 max-w-xl">
            Fair, flexible, and premium. Choose a plan that suits your depth of learning.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                name: "Starter",
                price: "₹999 / month",
                features: ["All beginner courses", "Self-paced", "Limited support"],
              },
              {
                name: "Pro",
                price: "₹2,499 / month",
                features: ["Full library access", "Download lessons", "Portfolio guidance"],
                highlight: true,
              },
              {
                name: "Master",
                price: "₹4,999 / month",
                features: ["1:1 mentorship", "Capstone feedback", "Exclusive workshops"],
              },
            ].map((p) => (
              <div
                key={p.name}
                className={`p-8 border rounded-2xl shadow-sm ${
                  p.highlight ? "bg-black text-white border-black" : "bg-white border-neutral-300"
                }`}
              >
                <div className="text-xl font-semibold">{p.name}</div>
                <div className="mt-4 text-3xl font-bold">{p.price}</div>

                <ul className={`mt-6 space-y-2 ${p.highlight ? "text-neutral-300" : "text-neutral-700"}`}>
                  {p.features.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>

                <button
                  className={`mt-8 w-full px-5 py-3 rounded-md font-semibold transition ${
                    p.highlight
                      ? "bg-white text-black hover:bg-neutral-200"
                      : "bg-black text-white hover:bg-neutral-800"
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" id="faq">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight">Frequently asked questions</h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                q: "Are the lessons self-paced?",
                a: "Yes — you can learn anytime, anywhere, with no time limit.",
              },
              {
                q: "Do I receive certificates?",
                a: "Certificates are included in Pro and Master plans.",
              },
              {
                q: "Can I cancel anytime?",
                a: "Yes — control your subscription easily from your dashboard.",
              },
              {
                q: "Are lessons downloadable?",
                a: "Pro and Master plans allow offline access.",
              },
            ].map((item, idx) => (
              <details key={idx} className="p-6 border rounded-xl bg-white shadow-sm">
                <summary className="font-semibold cursor-pointer">{item.q}</summary>
                <p className="mt-3 text-neutral-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 border-t border-neutral-300">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="text-lg font-semibold">PrimeMastery</div>
            <p className="text-neutral-600 mt-3">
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
              className="mt-3 px-4 py-2 border border-neutral-300 rounded-md bg-white"
            />
            <button className="mt-3 px-4 py-2 bg-black text-white rounded-md hover:bg-neutral-800">
              Subscribe
            </button>
          </div>
        </div>

        <div className="text-center mt-12 text-neutral-500 text-sm">
          © {new Date().getFullYear()} PrimeMastery. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default EdTechPremium;
