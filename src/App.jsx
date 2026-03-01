import { useState } from 'react';
import {
  Menu,
  X,
  Star,
  Phone,
  MapPin,
  Clock3,
  ChevronDown,
  BadgeCheck,
  MessageCircle,
} from 'lucide-react';
import Section from './components/Section';
import CourseCard from './components/CourseCard';
import FeatureCard from './components/FeatureCard';
import TestimonialCard from './components/TestimonialCard';
import GallerySection from './components/GallerySection';
import { navLinks, courses, features, testimonials, faqs, subjects } from './data/content';
import { galleryImages } from './data/galleryImages';

const academyPhone = '+918985313100';
const whatsappText = encodeURIComponent('Hello Perfect Academy, I want details about coaching admissions.');

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <a href="#home" className="inline-flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Perfect Academy logo"
            className="h-10 w-10 rounded-md object-contain"
            loading="eager"
            fetchPriority="high"
          />
          <span className="text-xl font-extrabold tracking-tight text-primary">Perfect Academy</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${academyPhone}`}
            className="rounded-lg bg-secondary px-4 py-2 text-sm font-bold text-slate-900 transition hover:bg-yellow-400"
          >
            Call Now
          </a>
        </nav>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-lg border border-slate-200 p-2 text-primary md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-primary to-blue-950 px-4 pb-16 pt-16 text-white md:pb-24 md:pt-20"
    >
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-yellow-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
        <div className="animate-fade-up">
          <p className="mb-3 inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-sm">
            Ameerpet, Hyderabad
          </p>
          <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
            Top Coaching Institute in Ameerpet for Competitive Exams
          </h1>
          <p className="mt-4 max-w-xl text-white/85 md:text-lg">
            Crack your dream exam with expert faculty, structured learning, doubt sessions, and exam-focused practice at
            Perfect Academy.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-lg bg-secondary px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-yellow-400"
            >
              Enroll Now
            </a>
            <a
              href={`tel:${academyPhone}`}
              className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
            >
              Call Now
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">
              <Star size={16} className="fill-secondary text-secondary" /> 4.9 Rating
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">500+ Reviews</div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">
              <BadgeCheck size={16} /> Trusted Institute
            </div>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:120ms]">
          <img
            src="/hero-perfect-academy.png"
            alt="Perfect Academy poster for Group and Police coaching"
            loading="eager"
            fetchPriority="high"
            className="h-full w-full rounded-2xl border border-white/20 object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section
      id="about"
      title="About Perfect Academy"
      subtitle="A results-focused competitive exam coaching institute helping aspirants build confidence and achieve ranks."
    >
      <div className="grid gap-6 md:grid-cols-3">
        <article className="card md:col-span-2">
          <h3 className="text-xl font-semibold text-primary">Our Mission & Vision</h3>
          <p className="mt-3 text-slate-600">
            Our mission is to make quality competitive exam coaching affordable and practical for every student. Our
            vision is to be the most trusted coaching institute in Ameerpet for Group exams, Police, SSC, RRB, and DSC
            preparation.
          </p>
          <p className="mt-3 text-slate-600">
            We teach with real-life examples, clear basics, and regular evaluations so students can improve steadily and
            confidently.
          </p>
        </article>

        <article className="card">
          <h3 className="text-xl font-semibold text-primary">Why Choose Us</h3>
          <ul className="mt-4 space-y-2 text-slate-600">
            <li>Experienced faculty team</li>
            <li>Daily doubt clearing sessions</li>
            <li>Mock tests with tracking reports</li>
            <li>Supportive classroom environment</li>
            <li>Career guidance and counseling</li>
          </ul>
        </article>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {subjects.map(({ name, icon: Icon }) => (
          <div key={name} className="card flex items-center gap-3">
            <span className="rounded-lg bg-primary/10 p-2 text-primary">
              <Icon size={20} />
            </span>
            <span className="font-semibold text-slate-700">{name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Courses() {
  return (
    <Section
      id="courses"
      title="Courses Offered"
      subtitle="Specialized coaching programs designed for government and competitive exams."
      className="bg-white"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {courses.map((course) => (
          <CourseCard key={course.title} title={course.title} description={course.description} />
        ))}
      </div>
    </Section>
  );
}

function Features() {
  return (
    <Section
      id="features"
      title="Features & Services"
      subtitle="Academic support systems built to maximize your score and confidence."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} icon={feature.icon} title={feature.title} description={feature.description} />
        ))}
      </div>
    </Section>
  );
}

function Reviews() {
  return (
    <Section
      id="reviews"
      title="Student Reviews"
      subtitle="What students say about the learning experience at Perfect Academy."
      className="bg-white"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((review) => (
          <TestimonialCard key={review.name} quote={review.quote} name={review.name} />
        ))}
      </div>
    </Section>
  );
}

function Director() {
  const achievements = [
    'Social activist committed to student empowerment and public awareness.',
    'Director and faculty member at Perfect Academy.',
    'Experienced mentor who has taught 1000+ students.',
    'Known for practical, exam-focused teaching and personal guidance.',
  ];

  return (
    <Section
      id="director"
      title="Director's Profile"
      subtitle="Leadership that combines academic excellence with social responsibility."
      className="bg-slate-50"
    >
      <div className="grid items-center gap-8 md:grid-cols-2">
        <article className="card p-0 overflow-hidden">
          <img
            src="/director.png"
            alt="Director Sir of Perfect Academy"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </article>

        <article className="card">
          <p className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
            P. Kiran Sir
          </p>
          <h3 className="mt-3 text-2xl font-bold text-primary">Social Activist, Director & Faculty</h3>
          <p className="mt-3 text-slate-600">
            P. Kiran Sir has consistently guided competitive exam aspirants with a student-first approach and
            high-impact teaching methods.
          </p>
          <ul className="mt-5 space-y-3 text-slate-700">
            {achievements.map((item) => (
              <li key={item} className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faq" title="Frequently Asked Questions">
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <article key={faq.question} className="rounded-xl border border-slate-200 bg-white">
              <button
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
              >
                <span className="font-semibold text-primary">{faq.question}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-primary transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && <p className="px-5 pb-4 text-slate-600">{faq.answer}</p>}
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section
      id="contact"
      title="Contact & Admissions"
      subtitle="Reach us for batch details, fee structure, and admissions support."
      className="bg-white"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <article className="card">
          <h3 className="text-xl font-semibold text-primary">Perfect Academy</h3>
          <ul className="mt-4 space-y-4 text-slate-700">
            <li className="flex gap-3">
              <MapPin className="mt-1 shrink-0 text-primary" size={18} />
              <span>
                B-4, First floor, opp. KVB Bank, beside Shishira Hospital, Pratap Nagar, Nagarjuna Nagar colony, Yella
                Reddy Guda, Hyderabad, Telangana 500073
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="shrink-0 text-primary" size={18} />
              <a className="font-semibold text-primary hover:underline" href={`tel:${academyPhone}`}>
                +91 89853 13100
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock3 className="shrink-0 text-primary" size={18} />
              <span>Mon-Sat: 10 AM - 5 PM, Sunday Closed</span>
            </li>
          </ul>

          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
            <iframe
              title="Perfect Academy Map"
              src="https://www.google.com/maps?q=17.4375,78.4482&z=15&output=embed"
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </article>

        <article className="card">
          <h3 className="text-xl font-semibold text-primary">Inquiry Form</h3>
          <p className="mt-2 text-slate-600">Submit your details and our team will contact you shortly.</p>

          <form className="mt-5 space-y-4">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none ring-primary/30 transition focus:ring"
                required
              />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter mobile number"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none ring-primary/30 transition focus:ring"
                required
              />
            </div>
            <div>
              <label htmlFor="course" className="mb-1 block text-sm font-medium text-slate-700">
                Course Interested In
              </label>
              <select
                id="course"
                name="course"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none ring-primary/30 transition focus:ring"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select course
                </option>
                {courses.map((course) => (
                  <option key={course.title} value={course.title}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white transition hover:bg-blue-900"
            >
              Submit Inquiry
            </button>
          </form>
        </article>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary px-4 py-10 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <div className="inline-flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Perfect Academy logo"
              className="h-10 w-10 rounded-md bg-white/10 object-contain p-1"
              loading="lazy"
            />
            <h3 className="text-xl font-bold">Perfect Academy</h3>
          </div>
          <p className="mt-3 text-sm text-white/80">
            Best coaching institute in Ameerpet for Group 1, 2, 3, 4, Police, SSC, RRB, and DSC aspirants.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-white/80 hover:text-secondary">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="mt-3 text-sm text-white/80">+91 89853 13100</p>
          <p className="mt-2 text-sm text-white/80">Ameerpet, Hyderabad, Telangana</p>
          <div className="mt-4 flex gap-3">
            <a href="#" className="rounded-full bg-white/10 px-3 py-1 text-sm hover:bg-white/20" aria-label="Facebook">
              Fb
            </a>
            <a href="#" className="rounded-full bg-white/10 px-3 py-1 text-sm hover:bg-white/20" aria-label="Instagram">
              Ig
            </a>
            <a href="#" className="rounded-full bg-white/10 px-3 py-1 text-sm hover:bg-white/20" aria-label="YouTube">
              Yt
            </a>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-7xl border-t border-white/20 pt-5 text-center text-sm text-white/75">
        Copyright {new Date().getFullYear()} Perfect Academy. All rights reserved.
      </p>
    </footer>
  );
}

function FloatingActions() {
  return (
    <>
      <a
        href={`tel:${academyPhone}`}
        className="fixed bottom-5 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-900"
      >
        <Phone size={16} />
        Call Now
      </a>

      <a
        href={`https://wa.me/${academyPhone.replace('+', '')}?text=${whatsappText}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-green-600"
      >
        <MessageCircle size={17} />
        WhatsApp
      </a>
    </>
  );
}

function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <About />
        <Courses />
        <Features />
        <GallerySection images={galleryImages} />
        <Reviews />
        <Director />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
