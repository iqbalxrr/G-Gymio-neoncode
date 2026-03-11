"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/program", label: "Program" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const programs = [
  {
    title: "Transformation Programs",
    description:
      "Structured plans backed by expert coaching, nutrition guidance, and weekly accountability.",
    image:
      "https://images.unsplash.com/photo-1534368959876-26bf04f2c947?auto=format&fit=crop&w=1000&q=80",
    bullets: [
      "Goal-oriented training plans",
      "Before & after progress tracking",
      "24/7 chat with trainer support",
    ],
  },
  {
    title: "Personal Training",
    description:
      "1-on-1 coaching built around your body type, goals, and schedule.",
    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&q=80",
    bullets: [
      "Biomechanics-first workout design",
      "Consistent progress adaptation",
      "Mind-muscle connection drills",
    ],
  },
  {
    title: "Nutrition Coaching",
    description:
      "Macro-based, practical meal strategy that fits your day-to-day routine.",
    image:
      "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1000&q=80",
    bullets: [
      "Flexible dieting support",
      "Sustainable body recomposition",
      "Weekly check-ins and updates",
    ],
  },
];

const gallery = [
  {
    title: "The Day Muscle Met Mindset",
    image:
      "https://images.unsplash.com/photo-1534367990512-edbdca781b00?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Built From Sweat and Discipline",
    image:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "The Moment Effort Became Power",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "From Pain to Precision",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "When The Grind Became a Glow",
    image:
      "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Fuel + Intensity = Result",
    image:
      "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1000&q=80",
  },
];

const trainers = [
  {
    name: "Alfhas Mikor",
    role: "Trainer",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Donald Harold",
    role: "Trainer: Body Builder",
    image:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Miriya Fastmark",
    role: "Trainer: Crossfit",
    image:
      "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&w=900&q=80",
  },
];

const testimonials = [
  {
    name: "Michele",
    role: "Member",
    quote:
      "Best gym I joined in years. The programming and accountability changed my consistency.",
    rating: 5,
  },
  {
    name: "Benson",
    role: "Member",
    quote:
      "Supportive trainers and clear progression made a huge difference in my confidence.",
    rating: 5,
  },
  {
    name: "Amina",
    role: "Member",
    quote:
      "Nutrition coaching was practical and sustainable. I dropped fat without crash dieting.",
    rating: 5,
  },
  {
    name: "Shanto",
    role: "Member",
    quote:
      "From week one, every workout felt intentional. I gained strength and corrected form fast.",
    rating: 5,
  },
];

const pricingPlans = [
  {
    title: "Basic",
    price: "$19",
    subtitle: "A simple, affordable entry into fitness.",
    featured: false,
    features: [
      "Gym access during off-peak hours",
      "2 group fitness classes per month",
      "One-time fitness assessment",
      "Access to workout tracking app",
      "Community group support",
    ],
  },
  {
    title: "Pro Plan",
    price: "$53",
    subtitle: "For regular gym-goers aiming to level up.",
    featured: true,
    features: [
      "Unlimited 24/7 gym access",
      "8 group fitness classes/month",
      "Personalized workout program",
      "Progress tracking and analytics",
      "Community group support",
    ],
  },
  {
    title: "Elite Membership",
    price: "$99",
    subtitle: "All-in access for serious transformations.",
    featured: false,
    features: [
      "Everything in Pro Plan",
      "2 personal training sessions/month",
      "Nutrition planning and coaching",
      "Access to workout tracking app",
      "Priority support",
    ],
  },
];

const blogCards = [
  {
    title: "Advanced Recovery Protocols for Serious Athletes",
    tag: "Health Tips",
    date: "25 November 2025",
    image:
      "https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Top Post-Workout Rituals for Enhanced Performance",
    tag: "Workout",
    date: "25 November 2025",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Effective Recovery Strategies to Reduce Muscle Soreness",
    tag: "Tips",
    date: "25 November 2025",
    image:
      "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Strength vs. Cardio: Which Should You Prioritize?",
    tag: "Tips",
    date: "25 November 2025",
    image:
      "https://images.unsplash.com/photo-1571388208497-71bedc66e932?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "How to Stay Consistent with Your Fitness Routine",
    tag: "Tips",
    date: "25 November 2025",
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Best Recovery Techniques After an Intense Workout",
    tag: "Workout",
    date: "25 November 2025",
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1000&q=80",
  },
];

const faqItems = [
  {
    question: "Are there any hidden fees or long-term contracts?",
    answer:
      "No hidden fees. We offer flexible month-to-month plans and all costs are outlined before signup.",
  },
  {
    question: "What should I bring to my first session?",
    answer: "Bring a water bottle, towel, and comfortable workout clothes.",
  },
  {
    question: "How do I get started?",
    answer: "Choose a membership, book your orientation, and meet your coach.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "You can cancel monthly plans before your next billing cycle.",
  },
  {
    question: "Do you offer nutrition guidance?",
    answer: "Yes, Pro and Elite plans include nutrition support.",
  },
];

const schedule = [
  ["06:00", "HIIT", "Strength", "Cardio", "CrossFit", "Yoga", "Bootcamp"],
  ["08:00", "Core", "Kickboxing", "Strength", "Mobility", "Cardio", "Stretch"],
  ["10:00", "Yoga", "Pilates", "Recovery", "HIIT", "Pilates", "Cycle"],
  ["17:00", "CrossFit", "Strength", "Kickboxing", "Cardio", "HIIT", "Core"],
  ["19:00", "Bootcamp", "Athletic", "CrossFit", "Strength", "Circuit", "Open Gym"],
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  show: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      delay: index * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function Reveal({ children, index = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.22 }}
      custom={index}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ tag, title, description, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {tag ? <span className="eyebrow">{tag}</span> : null}
      <h2 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base">{description}</p> : null}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isLinkActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-xl">
      <div className="site-container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 text-[13px] font-black text-black">
            G
          </span>
          <span className="text-3xl font-bold uppercase tracking-wide text-white">
            <span className="text-[var(--accent)]">Gym</span>io
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <nav className="flex items-center gap-7">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition ${
                  isLinkActive(item.href) ? "text-[var(--accent)]" : "text-zinc-200 hover:text-[var(--accent)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/login" className="btn-accent">
            Login Now
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 items-center justify-center rounded-md border border-white/20 px-3 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-100 transition hover:border-yellow-400/50 hover:text-[var(--accent)] md:hidden"
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isMobileMenuOpen ? (
        <div className="site-container border-t border-white/10 pb-5 pt-4 md:hidden">
          <nav className="space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-md px-3 py-2 text-sm font-semibold transition ${
                  isLinkActive(item.href)
                    ? "bg-yellow-500/15 text-[var(--accent)]"
                    : "text-zinc-200 hover:bg-white/5 hover:text-[var(--accent)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/login" className="btn-accent mt-4 flex w-full">
            Login Now
          </Link>
        </div>
      ) : null}
    </header>
  );
}

export function PageHero({ title, breadcrumb }) {
  return (
    <section className="star-bg relative overflow-hidden border-b border-white/10 pb-14 pt-14 sm:pb-20 sm:pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/65" />
      <div className="site-container relative text-center">
        <Reveal>
          <span className="eyebrow">Home &rarr; {breadcrumb}</span>
        </Reveal>
        <Reveal index={1}>
          <h1 className="mt-6 text-6xl font-semibold leading-none text-white sm:text-7xl">{title}</h1>
        </Reveal>
      </div>
    </section>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-black">
      <div className="absolute inset-y-0 right-0 hidden w-[52%] bg-[radial-gradient(circle_at_35%_45%,rgba(11,127,188,0.22),transparent_60%)] md:block" />
      <div className="site-container relative grid min-h-[82vh] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <span className="eyebrow">Fitness Club</span>
          <h1 className="mt-6 text-6xl font-semibold uppercase leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            Transform Your <br />
            <span className="text-glow text-[var(--accent)]">Mind & Muscle.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-zinc-300 sm:text-lg">
            High-impact coaching, clean nutrition guidance, and elite accountability built into one gym experience.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="btn-accent">Join Membership</button>
            <button className="btn-outline">See Programs</button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <div>
              <p className="text-4xl font-semibold text-[var(--accent)]">2,000+</p>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Active Members</p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-[var(--accent)]">92%</p>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Goal Completion</p>
            </div>
          </div>
        </Reveal>

        <Reveal index={1} className="relative">
          <div className="panel relative overflow-hidden">
            <img
              src="/graphics/hero-woman.jpg"
              alt="Female athlete training"
              className="h-[600px] w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 panel p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--accent)]">Coach Monitored</p>
              <p className="mt-2 text-sm text-zinc-300">
                Every training block is tracked for strength, endurance, and body composition progress.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function StorySection() {
  return (
    <section className="section-pad bg-black">
      <div className="site-container grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="panel overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=80"
              alt="Fitness story"
              className="h-[420px] w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal index={1}>
          <SectionHeading
            tag="About Us"
            title="Begin Your Fitness Story with Us"
            description="We help busy people get measurable results through smarter training systems, progressive overload, and realistic nutrition habits."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="panel p-4">
              <p className="text-sm font-semibold text-white">Smart Training Structure</p>
              <p className="mt-2 text-sm text-zinc-400">Programs are periodized and tailored to your goal phase.</p>
            </div>
            <div className="panel p-4">
              <p className="text-sm font-semibold text-white">Weekly Check-ins</p>
              <p className="mt-2 text-sm text-zinc-400">Progress reviews keep your momentum consistent.</p>
            </div>
          </div>

          <button className="btn-accent mt-8">Read More About Us</button>
        </Reveal>
      </div>
    </section>
  );
}

export function ProgramsSection() {
  return (
    <section className="dark-band section-pad">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            tag="Programs"
            title="Programs That Deliver Real Results"
            description="Personalized tracks designed for fat loss, strength gain, and sustainable body transformation."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {programs.map((program, index) => (
            <Reveal key={program.title} index={index + 1} className={index === 0 ? "md:col-span-2" : ""}>
              <article className="panel overflow-hidden md:flex">
                <img
                  src={program.image}
                  alt={program.title}
                  className="h-56 w-full object-cover md:h-auto md:w-56"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-white">{program.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{program.description}</p>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                    {program.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  return (
    <section className="section-pad bg-black">
      <div className="site-container grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <SectionHeading
            tag="Why Us"
            title="Why Choose Us?"
            description="No random workouts. Every session is crafted for progress and designed for long-term performance."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "Certified expert coaches",
              "Custom workout plans",
              "Nutrition support included",
              "Progress tracking dashboard",
            ].map((item) => (
              <div key={item} className="panel px-4 py-3 text-sm font-medium text-zinc-200">
                {item}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal index={1}>
          <div className="panel overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&w=1000&q=80"
              alt="Why choose"
              className="h-[470px] w-full object-cover"
            />
          </div>
        </Reveal>
      </div>

      <div className="site-container mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { value: "160+", label: "Weekly Classes" },
          { value: "2,000+", label: "Happy Members" },
          { value: "92%", label: "Target Achieved" },
        ].map((stat, index) => (
          <Reveal key={stat.label} index={index + 2}>
            <div className="panel px-6 py-5">
              <p className="text-5xl font-semibold text-[var(--accent)]">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-zinc-400">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function GallerySection() {
  return (
    <section className="section-pad bg-black">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            tag="Gallery"
            title="Our Gallery"
            description="Moments where consistency meets intensity."
            center
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <Reveal key={item.title} index={index + 1}>
              <article className="group panel relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent p-4">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TransformSection() {
  return (
    <section className="dark-band section-pad">
      <div className="site-container grid items-center gap-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <SectionHeading
            tag="Member Stories"
            title="Let’s See Our Members Have Transformed"
            description="Real confidence, real numbers, and real physical change."
          />

          <div className="mt-5 flex gap-2">
            <button className="btn-accent h-9 w-9 rounded-md p-0">&#8592;</button>
            <button className="btn-accent h-9 w-9 rounded-md p-0">&#8594;</button>
          </div>
        </Reveal>

        <Reveal index={1}>
          <div className="grid gap-4 md:grid-cols-[1fr_0.95fr]">
            <div className="panel overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1581009137042-c552e485697a?auto=format&fit=crop&w=1200&q=80"
                alt="Before and after transformation"
                className="h-64 w-full object-cover"
              />
            </div>
            <div className="panel p-6">
              <h3 className="text-3xl font-semibold text-white">Kory Anderson</h3>
              <p className="mt-3 text-sm text-zinc-400">Age: 27</p>
              <p className="text-sm text-zinc-400">Weight loss: 30 kg</p>
              <p className="text-sm text-zinc-400">Body fat: 35% &rarr; 14%</p>
              <p className="mt-6 text-sm leading-7 text-zinc-300">
                &ldquo;I never thought structured coaching could change everything this fast.&rdquo;
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrainersSection() {
  return (
    <section className="section-pad bg-black">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            tag="Our Trainers"
            title="Meet Our Trainer"
            description="Experienced coaches focused on technique, discipline, and results."
            center
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {trainers.map((trainer, index) => (
            <Reveal key={trainer.name} index={index + 1}>
              <article className="group panel overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-5 text-center">
                  <h3 className="text-2xl font-semibold text-white">{trainer.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{trainer.role}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection({ includeToggle = false }) {
  return (
    <section className="section-pad bg-black">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            tag="Pricing"
            title="Our Pricing Plans"
            description="Pick a plan that fits your intensity and schedule."
            center
          />
        </Reveal>

        {includeToggle ? (
          <Reveal index={1} className="mt-8 flex items-center justify-center gap-3 text-sm text-zinc-300">
            <span>Monthly</span>
            <span className="relative h-7 w-14 rounded-full bg-zinc-700 p-1">
              <span className="block h-5 w-5 rounded-full bg-[var(--accent)]" />
            </span>
            <span>Yearly</span>
          </Reveal>
        ) : null}

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <Reveal key={plan.title} index={index + 1}>
              <article
                className={`panel h-full p-6 transition ${
                  plan.featured ? "border-yellow-400/70 shadow-[0_0_40px_rgba(242,209,61,0.12)]" : ""
                }`}
              >
                <h3 className="text-3xl font-semibold text-white">{plan.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{plan.subtitle}</p>
                <p className="mt-6 text-6xl font-semibold leading-none text-white">
                  {plan.price}
                  <span className="text-2xl text-zinc-300">/month</span>
                </p>

                <button className={`mt-6 w-full ${plan.featured ? "btn-accent" : "btn-outline"}`}>
                  Get Started
                </button>

                <p className="mt-6 text-sm font-semibold text-white">What you get</p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ScheduleSection() {
  return (
    <section className="section-pad bg-black">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            tag="Weekly Routine"
            title="Our Class Schedule"
            description="Find the best time for your next session."
            center
          />
        </Reveal>

        <Reveal index={1} className="mt-12 overflow-hidden rounded-2xl border border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="bg-yellow-400/80 text-xs font-semibold uppercase tracking-[0.2em] text-black">
                  <th className="px-5 py-4">Time</th>
                  {days.map((day) => (
                    <th key={day} className="px-5 py-4">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {schedule.map((row) => (
                  <tr key={row[0]} className="border-t border-white/10 bg-[#0d1219] text-sm text-zinc-300">
                    <td className="px-5 py-4 font-semibold text-[var(--accent)]">{row[0]}</td>
                    {row.slice(1).map((slot) => (
                      <td key={`${row[0]}-${slot}`} className="px-5 py-4">
                        {slot}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="dark-band section-pad">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            tag="Success Stories"
            title="Success Stories from Our Learners"
            description="Hear from members who changed their lifestyle with disciplined coaching."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} index={index + 1}>
              <article className="panel p-5">
                <div className="text-sm text-[var(--accent)]">{"★".repeat(item.rating)}</div>
                <p className="mt-3 text-sm leading-7 text-zinc-300">&ldquo;{item.quote}&rdquo;</p>
                <p className="mt-5 text-lg font-semibold text-white">{item.name}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{item.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="section-pad bg-black">
      <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <SectionHeading
            tag="FAQ"
            title="Got any questions? We’ve got answers"
            description="Find quick and clear answers to common questions about memberships and services."
          />
          <div className="mt-8 flex gap-4">
            <button className="panel px-6 py-4 text-left">
              <p className="text-2xl font-semibold text-white">27/7</p>
              <p className="text-sm text-zinc-400">Support Center</p>
            </button>
            <button className="panel px-6 py-4 text-left">
              <p className="text-2xl font-semibold text-white">Pricing</p>
              <p className="text-sm text-zinc-400">All Pricing Plans</p>
            </button>
          </div>
        </Reveal>

        <Reveal index={1}>
          <div className="panel p-7">
            {faqItems.map((item, index) => (
              <article key={item.question} className={index === faqItems.length - 1 ? "" : "mb-6 border-b border-white/10 pb-6"}>
                <h3 className="text-xl font-semibold text-white">{item.question}</h3>
                {index === 0 ? <p className="mt-3 text-sm leading-7 text-zinc-400">{item.answer}</p> : null}
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function InsightsSection() {
  return (
    <section className="dark-band section-pad">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            tag="Blog"
            title="Explore Our Insights"
            description="Smart fitness tips, training guidance, and practical nutrition advice."
            center
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {blogCards.slice(3).map((item, index) => (
            <Reveal key={item.title} index={index + 1}>
              <article className="group panel overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-4">
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-[var(--accent)]">{item.tag}</span>
                    <span className="text-zinc-500">{item.date}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold leading-tight text-white">{item.title}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogGridSection() {
  return (
    <section className="section-pad bg-black">
      <div className="site-container grid gap-6 md:grid-cols-3">
        {blogCards.map((item, index) => (
          <Reveal key={item.title} index={index}>
            <article className="group panel overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="p-5">
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                  <span className="rounded bg-yellow-500/15 px-2 py-0.5 text-[var(--accent)]">{item.tag}</span>
                  <span className="text-zinc-500">{item.date}</span>
                </div>
                <h3 className="mt-4 text-[33px] font-semibold leading-[1.06] text-white">{item.title}</h3>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ContactCardsSection() {
  const cards = [
    { title: "Phone Number", value: "+000 8888 9999", icon: "☎" },
    { title: "Our Address", value: "2464 Royal Ln. Mesa, New Jersey 4546", icon: "⌖" },
    { title: "Email Address", value: "gymio.support@gmail.com", icon: "✉" },
  ];

  return (
    <section className="section-pad bg-black pb-12">
      <div className="site-container grid gap-5 md:grid-cols-3">
        {cards.map((card, index) => (
          <Reveal key={card.title} index={index}>
            <article className="panel p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-yellow-500/15 text-lg text-[var(--accent)]">
                {card.icon}
              </span>
              <h3 className="mt-5 text-3xl font-semibold text-white">{card.title}</h3>
              <p className="mt-2 text-sm text-zinc-300">{card.value}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ContactFormSection() {
  return (
    <section className="bg-black pb-16">
      <div className="site-container grid items-start gap-10 lg:grid-cols-[1fr_0.95fr]">
        <Reveal>
          <SectionHeading
            tag="Contact Us"
            title="Let’s Make it Happen"
            description="Got questions or ready to begin your journey with us? Send a message and we will reach out quickly."
          />

          <form className="mt-8 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="panel h-12 w-full bg-transparent px-4 text-sm text-zinc-100 outline-none" placeholder="Name *" />
              <input className="panel h-12 w-full bg-transparent px-4 text-sm text-zinc-100 outline-none" placeholder="Email *" />
            </div>
            <input className="panel h-12 w-full bg-transparent px-4 text-sm text-zinc-100 outline-none" placeholder="Subject *" />
            <textarea
              className="panel min-h-36 w-full bg-transparent px-4 py-3 text-sm text-zinc-100 outline-none"
              placeholder="Message *"
            />
            <div className="panel flex h-20 items-center px-4 text-sm text-zinc-400">I’m not a robot</div>
            <button type="button" className="btn-accent">
              Send Message
            </button>
          </form>
        </Reveal>

        <Reveal index={1}>
          <div className="panel overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=80"
              alt="Contact"
              className="h-[620px] w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function MapSection() {
  return (
    <section className="overflow-hidden border-y border-white/10">
      <iframe
        title="Gym location"
        src="https://maps.google.com/maps?q=Mogbazar%20Dhaka&t=&z=13&ie=UTF8&iwloc=&output=embed"
        className="h-[420px] w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="grid-bg border-t border-white/10 py-16">
      <div className="site-container">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 text-[13px] font-black text-black">
                G
              </span>
              <span className="text-3xl font-bold uppercase tracking-wide text-white">
                <span className="text-[var(--accent)]">Gym</span>io
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-400">
              Gymio is a simple and reliable platform designed to make gym class booking effortless.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                "F",
                "X",
                "in",
                "ig",
              ].map((icon) => (
                <button
                  key={icon}
                  className="flex h-9 w-9 items-center justify-center rounded bg-white/8 text-xs text-zinc-300 hover:bg-yellow-500/20"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-semibold text-white">Useful Link</h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="/" className="hover:text-[var(--accent)]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[var(--accent)]">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[var(--accent)]">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--accent)]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-3xl font-semibold text-white">Policies</h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Refund Policy</li>
              <li>Acceptable Use Policy</li>
            </ul>
          </div>

          <div>
            <span className="eyebrow">Newsletter</span>
            <h3 className="mt-4 text-3xl font-semibold text-white">Subscribe news latter</h3>
            <div className="panel mt-4 flex h-12 items-center overflow-hidden">
              <input
                className="h-full flex-1 bg-transparent px-4 text-sm text-zinc-200 outline-none"
                placeholder="Enter email here"
              />
              <button className="h-full border-l border-white/10 px-4 text-[var(--accent)]">➤</button>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-center text-xs uppercase tracking-[0.18em] text-zinc-500">
          © Copyright 2026. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
