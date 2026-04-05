import { useState, useEffect } from 'react';
import ThemeSwitcher from './ThemeSwitcher';

const NAV = ['Services', 'Process', 'About', 'Contact'];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

/* ── Nav ── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  const go = (id) => { setMenuOpen(false); scrollTo(id); };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 cursor-pointer bg-transparent border-none p-0">
          <span className={`text-xl font-extrabold tracking-tight ${scrolled ? 'text-[var(--dark)]' : 'text-white'}`}>FORGE</span>
          <span className={`text-xl font-extrabold tracking-tight ${scrolled ? 'text-[var(--accent)]' : 'text-[var(--accent)]'}`}>OPS</span>
        </button>
        <div className="hidden md:flex items-center gap-8">
          {NAV.map(l => (
            <button key={l} onClick={() => go(l.toLowerCase())} className={`text-sm font-medium bg-transparent border-none cursor-pointer transition-colors ${scrolled ? 'text-gray-600 hover:text-[var(--accent)]' : 'text-white/80 hover:text-white'}`}>
              {l}
            </button>
          ))}
          <button onClick={() => go('contact')} className="btn-primary text-sm px-5 py-2">Get Started</button>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden bg-transparent border-none text-2xl cursor-pointer p-0 ${scrolled ? 'text-gray-800' : 'text-white'}`}>
          {menuOpen ? '\u2715' : '\u2630'}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 pb-4 shadow-lg">
          {NAV.map(l => (
            <button key={l} onClick={() => go(l.toLowerCase())} className="block w-full text-left py-3 text-gray-700 hover:text-[var(--accent)] bg-transparent border-none cursor-pointer text-base font-medium">
              {l}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ── Hero ── */
function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80&auto=format"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32">
        <div className="max-w-2xl">
          <div className="accent-bar mb-6" />
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] mb-6">
            Digital Infrastructure for the
            <span className="text-[var(--accent)]"> Federal Contractor.</span>
          </h1>
          <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-lg">
            We build the website, operations hub, and AI-powered BD automation your GovCon firm needs to compete — fixed fee, full ownership, zero lock-in.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => scrollTo('contact')} className="btn-primary px-8 py-3.5 text-base">Schedule a Consultation</button>
            <button onClick={() => scrollTo('services')} className="btn-outline border-white text-white hover:border-[var(--accent)] hover:text-[var(--accent)] px-8 py-3.5 text-base">Our Capabilities</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Trust Bar ── */
function TrustBar() {
  return (
    <section className="bg-[var(--dark)] py-5">
      <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-white/60 text-xs tracking-widest uppercase font-semibold">
        <span>8(a) Certified Partners</span>
        <span className="text-[var(--accent)]">/</span>
        <span>WOSB Specialists</span>
        <span className="text-[var(--accent)]">/</span>
        <span>SDVOSB Support</span>
        <span className="text-[var(--accent)]">/</span>
        <span>Section 508 Compliant</span>
        <span className="text-[var(--accent)]">/</span>
        <span>SAM.gov Registered</span>
      </div>
    </section>
  );
}

/* ── Services ── */
const SERVICES = [
  {
    title: 'Website & Digital Presence',
    desc: 'Section 508 compliant, SEO-optimized website on Astro/Netlify. SAM.gov profile alignment. LinkedIn refresh. Capability statement. Business cards and brand collateral.',
    items: ['5-page accessible site', 'GA4 analytics', 'SAM.gov narrative update', 'LinkedIn company + personal', 'Capability statement', 'Custom domain + SSL'],
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80&auto=format',
  },
  {
    title: 'SharePoint Operations Hub',
    desc: 'Structured M365 command center with BD pipeline, contracts, vendor directory, and tiered document library — built on licenses you already pay for.',
    items: ['BD Pipeline Tracker', 'Contracts & Vendor Directory', 'Task & Project Log', 'Tiered permissions', 'Zero new licenses'],
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80&auto=format',
  },
  {
    title: 'AI Business Development Engine',
    desc: '13 automated jobs scanning SAM.gov, scoring opportunities, drafting RFIs, discovering teaming partners, and delivering a Monday morning executive digest.',
    items: ['Daily SAM.gov scan & scoring', 'Sources Sought drafts', 'Teaming partner discovery', 'Prime recon & outreach', 'Executive digest'],
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80&auto=format',
  },
  {
    title: 'HR & Compliance Automation',
    desc: 'Resume screening with FAR labor category matching, GovCon-compliant JDs, onboarding automation, SBA/FAR monitoring, and document expiry alerts.',
    items: ['Resume AI scoring', 'FAR labor cat match', 'Onboarding packets', 'Compliance monitoring', 'Expiry alerts'],
    img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80&auto=format',
  },
];

function Services() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="accent-bar mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Capabilities</h2>
          <p className="text-[var(--text-light)] max-w-2xl mx-auto">Everything a growing GovCon firm needs to look established, operate efficiently, and never miss an opportunity.</p>
        </div>
        <div className="space-y-6">
          {SERVICES.map((s, i) => (
            <div key={i} className={`card flex flex-col md:flex-row gap-6 items-stretch overflow-hidden p-0 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-2/5 min-h-[220px]">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center">
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-[var(--text-light)] text-sm leading-relaxed mb-4">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((item, j) => (
                    <span key={j} className="text-xs font-medium px-3 py-1.5 rounded-full bg-orange-50 text-[var(--accent)] border border-orange-100">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Daemon Highlight ── */
function DaemonSection() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=1920&q=80&auto=format"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/80" />
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="accent-bar mx-auto mb-4" />
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The GovCon Daemon</h2>
        <p className="text-white/65 max-w-2xl mx-auto mb-12">13 automated jobs running while you sleep — scanning SAM.gov, scoring leads, drafting responses, and delivering actionable intelligence to your inbox every Monday morning.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '7am', label: 'Daily SAM.gov scan delivered to your inbox' },
            { num: '13', label: 'Automated BD and HR jobs running 24/7' },
            { num: '0', label: 'Dashboards to check — outputs come to you' },
            { num: '100%', label: 'Ownership at handoff — code, prompts, configs' },
          ].map((s, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-3xl font-extrabold text-[var(--accent)] mb-2">{s.num}</div>
              <p className="text-white/70 text-sm leading-relaxed">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Process ── */
const STEPS = [
  { num: '01', title: 'Discovery', desc: 'We audit your digital presence, SAM.gov profile, and BD workflow. You tell us what\'s working and what\'s broken.' },
  { num: '02', title: 'Build', desc: 'Website, SharePoint hub, and automation system built in parallel. No waiting for one to finish before the next starts.' },
  { num: '03', title: 'Configure & Test', desc: 'SAM.gov and M365 connected. AI scoring tuned. Every automation tested end-to-end before you see it.' },
  { num: '04', title: 'Handoff', desc: 'Screen-share walkthrough. Every account and credential transferred to your ownership. Self-sufficient from day one.' },
];

function Process() {
  return (
    <section id="process" className="py-24 px-6 bg-[var(--bg-alt)]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="accent-bar mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Work</h2>
          <p className="text-[var(--text-light)]">From kickoff to handoff in weeks, not months.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((s, i) => (
            <div key={i}>
              <div className="text-5xl font-extrabold text-[var(--accent)]/15 leading-none mb-2">{s.num}</div>
              <h3 className="text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-[var(--text-light)] text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Why ForgeOps ── */
const DIFFS = [
  { title: 'Fixed Fee, Full Ownership', desc: 'No hourly billing. One price. You own every line of code and configuration at handoff.' },
  { title: 'Zero New Costs', desc: 'Runs on M365, GitHub, and Netlify — tools you already have or that cost nothing.' },
  { title: 'Outputs, Not Dashboards', desc: 'Opportunities arrive in your inbox. The executive digest lands Monday morning. Nothing to log into.' },
  { title: 'Monitoring Built In', desc: 'Automated health checks mean we know about failures before you do.' },
  { title: '508 Compliant', desc: '95+ axe DevTools score out of the box. In GovCon, accessibility isn\'t optional.' },
  { title: 'No Lock-In', desc: 'Every account under your email. All access scoped and temporary. Clean handoff, full independence.' },
];

function WhyUs() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="accent-bar mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why ForgeOps</h2>
          <p className="text-[var(--text-light)] max-w-xl mx-auto">Built for how federal contracting actually works — not adapted from a generic SaaS template.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIFFS.map((d, i) => (
            <div key={i} className="card">
              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center mb-4">
                <span className="text-[var(--accent)] font-bold text-sm">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="font-bold mb-2">{d.title}</h3>
              <p className="text-[var(--text-light)] text-sm leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── About ── */
function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[var(--bg-alt)]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1573164713988-8665fc963095?w=700&q=80&auto=format"
              alt="Professional team collaboration"
              className="rounded-2xl shadow-lg w-full"
              loading="lazy"
            />
          </div>
          <div className="md:w-1/2">
            <div className="accent-bar mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Who We Are</h2>
            <p className="text-[var(--text-light)] leading-relaxed mb-6">
              ForgeOps Solutions is a Texas-based consultancy built by operators who got tired of watching small GovCon firms pay enterprise prices for basic digital infrastructure.
            </p>
            <p className="text-[var(--text-light)] leading-relaxed mb-6">
              We combine deep knowledge of the federal contracting ecosystem with modern AI and automation engineering — delivering what growing firms actually need, at a fair price, with full ownership at handoff.
            </p>
            <div className="bg-white rounded-xl p-6 border border-[var(--border)]">
              <h3 className="font-bold text-lg mb-1">Crystal Arriaga</h3>
              <p className="text-[var(--accent)] text-sm font-medium mb-3">Founder & CEO</p>
              <p className="text-[var(--text-light)] text-sm leading-relaxed">
                Strategy, client engagement, GovCon positioning, and compliance. Crystal brings hands-on experience across the federal contracting lifecycle — from SAM.gov registration and capability statements to BD pipeline strategy and LinkedIn positioning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Capability Statement CTA ── */
function CapStatement() {
  return (
    <section className="py-16 px-6 bg-[var(--dark)]">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Download Our Capability Statement</h3>
          <p className="text-white/60 text-sm">One-page overview of our services, differentiators, and past performance.</p>
        </div>
        <button className="btn-primary px-8 py-3.5 text-base whitespace-nowrap flex-shrink-0">
          Download PDF
        </button>
      </div>
    </section>
  );
}

/* ── Contact ── */
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="accent-bar mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Your Infrastructure?</h2>
          <p className="text-[var(--text-light)] max-w-xl mx-auto">Tell us about your firm. We'll respond within 24 hours with a clear scope, fixed price, and timeline.</p>
        </div>
        {submitted ? (
          <div className="card text-center py-16 max-w-xl mx-auto">
            <div className="text-[var(--accent)] text-5xl mb-4">&#10003;</div>
            <h3 className="text-xl font-bold mb-2">Message received.</h3>
            <p className="text-[var(--text-light)]">We'll be in touch within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card max-w-xl mx-auto space-y-5 shadow-lg">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Name</label>
                <input type="text" required placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Company</label>
                <input type="text" required placeholder="Your firm" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input type="email" required placeholder="you@company.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">What do you need?</label>
              <select defaultValue="">
                <option value="" disabled>Select a service</option>
                <option>Full Digital Infrastructure Package</option>
                <option>Website & Digital Presence Only</option>
                <option>SharePoint Operations Hub</option>
                <option>AI Automation System</option>
                <option>Not sure yet — let's talk</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Tell us about your firm</label>
              <textarea rows={4} placeholder="Set-asides, NAICS codes, current pain points..." />
            </div>
            <button type="submit" className="btn-primary w-full py-3.5 text-base">Send Message</button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer className="bg-[var(--dark)] text-white/60 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-1 mb-3">
              <span className="text-lg font-extrabold text-white">FORGE</span>
              <span className="text-lg font-extrabold text-[var(--accent)]">OPS</span>
            </div>
            <p className="text-sm leading-relaxed">Digital infrastructure and AI automation for federal contractors.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Website & Digital Presence</li>
              <li>SharePoint Operations Hub</li>
              <li>AI BD Automation</li>
              <li>HR & Compliance</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => scrollTo('about')} className="bg-transparent border-none text-white/60 hover:text-white cursor-pointer p-0 font-inherit">About</button></li>
              <li><button onClick={() => scrollTo('contact')} className="bg-transparent border-none text-white/60 hover:text-white cursor-pointer p-0 font-inherit">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Contract Info</h4>
            <ul className="space-y-2 text-sm font-mono">
              <li>CAGE: <span className="text-white">Pending</span></li>
              <li>UEI: <span className="text-white">Pending</span></li>
              <li>NAICS: <span className="text-white">541611, 541512</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} ForgeOps Solutions, LLC. All rights reserved.</p>
          <p>Texas-based. SAM.gov registered. Federal-ready.</p>
        </div>
      </div>
    </footer>
  );
}

/* ── App ── */
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <Hero />
      <TrustBar />
      <Services />
      <DaemonSection />
      <Process />
      <WhyUs />
      <About />
      <CapStatement />
      <Contact />
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}
