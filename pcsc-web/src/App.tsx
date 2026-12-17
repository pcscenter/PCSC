import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bell, Download, MessageSquare,
  MapPin, Phone, Clock, CheckCircle2, Star, Atom,
  FlaskConical, TestTube2, ArrowRight, Quote, AlertTriangle, Beaker,
  GraduationCap, Award, Sun, Moon, Menu, X
} from 'lucide-react'
import { client } from './sanityClient'
import type { Notice, StudyMaterial, GalleryItem, Batch } from './types'

import type { Variants } from 'framer-motion'

/* ------------------------------------------------------------------
   DESIGN SYSTEM — "Lab Notebook"
   Colours live as CSS custom properties on .app-root, redefined under
   .app-root[data-theme='dark'] — every surface, border and text tone
   below is theme-aware; only the amber accent and hazard-red stay
   fixed brand colours across both modes.
   Display type : Space Grotesk   Body: IBM Plex Sans   Data/labels: IBM Plex Mono
   Signature device: chemical "reaction arrows" (A → B) used as the
   recurring structural motif for eyebrows, stats and the enrolment path.
-------------------------------------------------------------------*/

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function Eyebrow({ children, tone = 'flame' }: { children: ReactNode; tone?: 'flame' | 'teal' }) {
  const color = tone === 'flame' ? 'text-[var(--c-accent)]' : 'text-[var(--c-teal)]'
  return (
    <span className={`font-mono-chem inline-flex items-center gap-2 text-[11px] tracking-[0.25em] font-semibold ${color}`}>
      <span className="w-4 h-px bg-current" />
      {children}
    </span>
  )
}

function HexOrbit() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg className="orbit-slow absolute -right-24 -top-16 w-[520px] h-[520px] opacity-[0.14]" viewBox="0 0 200 200">
        <polygon points="100,4 186,52 186,148 100,196 14,148 14,52" fill="none" stroke="#E4A63B" strokeWidth="1" />
      </svg>
      <svg className="orbit-slow-rev absolute -right-10 -top-4 w-[360px] h-[360px] opacity-[0.18]" viewBox="0 0 200 200">
        <polygon points="100,4 186,52 186,148 100,196 14,148 14,52" fill="none" stroke="#7FD1C3" strokeWidth="1" />
      </svg>
      <div className="orbit-electron absolute right-[6rem] top-[8rem] w-2 h-2 rounded-full bg-[#E4A63B] shadow-[0_0_10px_2px_rgba(228,166,59,0.7)]" />
    </div>
  )
}

function Loader({ label }: { label: string }) {
  const dots = Array.from({ length: 6 })
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-10">
      <div className="relative w-16 h-16">
        {dots.map((_, i) => {
          const angle = (i / 6) * Math.PI * 2
          const x = 28 + Math.cos(angle) * 26
          const y = 28 + Math.sin(angle) * 26
          return (
            <span
              key={i}
              className="absolute w-2 h-2 rounded-full bg-[var(--c-accent)] molecule-pulse"
              style={{ left: x, top: y, animationDelay: `${i * 0.15}s` }}
            />
          )
        })}
        <FlaskConical className="absolute inset-0 m-auto w-6 h-6 text-[var(--c-teal)]" />
      </div>
      <span className="font-mono-chem text-[11px] tracking-widest text-[var(--c-text-muted)]">{label}</span>
    </div>
  )
}

const batchStatus = {
  open: { label: 'Admissions open', className: 'bg-[#7FD1C3]/15 text-[#7FD1C3]' },
  'filling-fast': { label: 'Filling fast', className: 'bg-[#E4A63B]/15 text-[#E4A63B]' },
  closed: { label: 'Closed', className: 'bg-[#FF8A65]/15 text-[#FF8A65]' },
}

{/* Center Locations Data — swap addresses & mapSrc when ready */ }
const centers = [
  {
    id: 1,
    name: 'Center 1 — Main Branch',
    address: 'Progressive Chemistry Study Center, Hanschara, Muradpur, West Bengal - 721625',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3697.238064372465!2d87.8878345!3d22.078723499999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02e95a459c97ed%3A0x4e4fdd53061aa5c1!2sHanschara%20Market!5e0!3m2!1sen!2sin!4v1797253717360!5m2!1sen!2sin',
  },
  {
    id: 2,
    name: 'Center 2',
    address: 'Progressive Chemistry Study Center, Hanschara, Muradpur, West Bengal - 721625',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3697.238064372465!2d87.8878345!3d22.078723499999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02e95a459c97ed%3A0x4e4fdd53061aa5c1!2sHanschara%20Market!5e0!3m2!1sen!2sin!4v1797253717360!5m2!1sen!2sin',
  },
  {
    id: 3,
    name: 'Center 3',
    address: 'Progressive Chemistry Study Center, Hanschara, Muradpur, West Bengal - 721625',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3697.238064372465!2d87.8878345!3d22.078723499999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02e95a459c97ed%3A0x4e4fdd53061aa5c1!2sHanschara%20Market!5e0!3m2!1sen!2sin!4v1797253717360!5m2!1sen!2sin',
  },
  {
    id: 4,
    name: 'Center 4',
    address: 'Progressive Chemistry Study Center, Hanschara, Muradpur, West Bengal - 721625',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3697.238064372465!2d87.8878345!3d22.078723499999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02e95a459c97ed%3A0x4e4fdd53061aa5c1!2sHanschara%20Market!5e0!3m2!1sen!2sin!4v1797253717360!5m2!1sen!2sin',
  },
]

export default function App() {
  const [notices, setNotices] = useState<Notice[]>([])
  const [materials, setMaterials] = useState<StudyMaterial[]>([])
  const [gallery, setGallery] = useState<GalleryItem[]>([])
  const [batches, setBatches] = useState<Batch[]>([])
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [noticeData, materialData, galleryData, batchData] = await Promise.all([
          client.fetch<Notice[]>(`*[_type == "notice"] | order(date desc)`),
          client.fetch<StudyMaterial[]>(`*[_type == "studyMaterial"]{ _id, title, classCategory, "pdfUrl": pdfFile.asset->url }`),
          client.fetch<GalleryItem[]>(`*[_type == "gallery"]{ _id, caption, "imageUrl": image.asset->url }`),
          client.fetch<Batch[]>(`*[_type == "batch"]{ _id, title, targetClass, schedule, fees, status, description, "venue": coalesce(venue->{name, address, mapLink}, venue) }`),
        ])
        setNotices(noticeData)
        setMaterials(materialData)
        setGallery(galleryData)
        // numeric: true keeps "Class 9" before "Class 10"
        setBatches([...batchData].sort((a, b) =>
          (a.targetClass ?? '').localeCompare(b.targetClass ?? '', undefined, { numeric: true })
        ))
      } catch (err) {
        console.error('Sanity fetch error:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Theme: restore saved preference, otherwise fall back to system setting
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('pcsc-theme')
      if (stored === 'light' || stored === 'dark') {
        setTheme(stored)
        return
      }
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark')
      }
    } catch {
      // localStorage unavailable — default theme stands
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem('pcsc-theme', theme)
    } catch {
      // ignore persistence errors
    }
  }, [theme])

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Notices', href: '#notices' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Downloads', href: '#downloads' },
    { label: 'Contact', href: '#contact' },
  ]

  const stats = [
    { value: '15+', label: 'Years teaching' },
    { value: '95%+', label: 'Scoring 90+ in Boards' },
    { value: '1000+', label: 'Students guided' },
    { value: '100%', label: 'Syllabus coverage' },
  ]

  return (
    <div className="app-root min-h-screen bg-[var(--c-bg)] text-[var(--c-text)] font-body selection:bg-[#E4A63B] selection:text-[#0B1830] transition-colors duration-300" data-theme={theme}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

        .app-root {
          --c-bg: #F3F5EF;
          --c-bg-band: #0B1830;
          --c-surface: #FFFFFF;
          --c-surface-2: #F3F5EF;
          --c-surface-band: #101F3C;
          --c-border: #E1E4DC;
          --c-border-band: #2A3F63;
          --c-text: #1E293B;
          --c-text-muted: #56637A;
          --c-text-band: #FFFFFF;
          --c-text-band-muted: #9FB0C9;
          --c-teal: #0E7A68;
          --c-teal-bg: #EAF4F1;
          --c-teal-band: #7FD1C3;
          --c-hazard: #C1502E;
          --c-hazard-bg: #FBF1EC;
          --c-hazard-border: #E7B39E;
          --c-accent: #E4A63B;
          --c-accent-hover: #F0B754;
          --c-accent-ink: #0B1830;
          --c-dot: rgba(15,31,56,0.08);
        }
        .app-root[data-theme='dark'] {
          --c-bg: #0D1526;
          --c-bg-band: #060B16;
          --c-surface: #131E36;
          --c-surface-2: #0F1B33;
          --c-surface-band: #0E1830;
          --c-border: #24334F;
          --c-border-band: #1C2A44;
          --c-text: #E7ECF5;
          --c-text-muted: #93A2BC;
          --c-text-band: #F2F5FA;
          --c-text-band-muted: #8FA0BE;
          --c-teal: #7FD1C3;
          --c-teal-bg: rgba(127,209,195,0.12);
          --c-teal-band: #7FD1C3;
          --c-hazard: #FF8A65;
          --c-hazard-bg: rgba(255,138,101,0.1);
          --c-hazard-border: rgba(255,138,101,0.35);
          --c-accent: #E4A63B;
          --c-accent-hover: #F0B754;
          --c-accent-ink: #0B1830;
          --c-dot: rgba(255,255,255,0.06);
        }

        .font-display { font-family: 'Poppins', ui-sans-serif, sans-serif; }
        .font-body { font-family: 'Poppins', ui-sans-serif, sans-serif; }
        .font-mono-chem { font-family: 'Poppins', ui-sans-serif, sans-serif; }
        .paper-grid {
          background-image: radial-gradient(var(--c-dot) 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .ink-grid {
          background-image: radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px);
          background-size: 26px 26px;
        }
        @keyframes spin-slow { to { transform: rotate(360deg); } }
        @keyframes spin-slow-rev { to { transform: rotate(-360deg); } }
        .orbit-slow { animation: spin-slow 46s linear infinite; transform-origin: center; }
        .orbit-slow-rev { animation: spin-slow-rev 34s linear infinite; transform-origin: center; }
        .orbit-slow-soft { animation: spin-slow 60s linear infinite; transform-origin: center; }
        @keyframes orbit-path {
          from { transform: rotate(0deg) translateX(120px) rotate(0deg); }
          to   { transform: rotate(360deg) translateX(120px) rotate(-360deg); }
        }
        .orbit-electron { animation: orbit-path 9s linear infinite; }
        @keyframes molecule-pulse {
          0%, 100% { opacity: 0.25; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        .molecule-pulse { animation: molecule-pulse 1.4s ease-in-out infinite; }
        .hazard-corner {
          background: repeating-linear-gradient(45deg, var(--c-hazard), var(--c-hazard) 6px, var(--c-hazard-bg) 6px, var(--c-hazard-bg) 12px);
        }
      `}</style>

      {/* SPLASH LOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="splash"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-[100] bg-[var(--c-bg-band)] flex flex-col items-center justify-center ink-grid"
          >
            <Loader label="BALANCING THE EQUATION…" />
            <span className="font-display font-semibold text-white text-lg tracking-tight mt-2">
              Progressive Chemistry
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STICKY NAV */}
      <div className="sticky top-0 z-40 bg-[var(--c-bg-band)]/95 backdrop-blur border-b border-[var(--c-border-band)]">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Progressive Chemistry Logo"
              className="w-8 h-8 rounded-lg object-cover"
            />
            <span className="font-display font-semibold text-white text-sm tracking-tight">
              Progressive Chemistry
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 font-mono-chem text-[11px] tracking-widest text-slate-300">
            {navLinks.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-[var(--c-accent)] transition-colors uppercase">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label="Toggle dark mode"
              className="w-9 h-9 rounded-lg border border-[var(--c-border-band)] flex items-center justify-center text-slate-300 hover:text-[var(--c-accent)] hover:border-[var(--c-accent)]/50 transition-colors"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <a
              href="https://wa.me/917501012757?text=Hello%2C%20I%20want%20to%20know%20about%20admissions"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[var(--c-accent-ink)] font-semibold text-xs px-3.5 py-2 rounded-lg transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" /> Enquire
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="md:hidden w-9 h-9 rounded-lg border border-[var(--c-border-band)] flex items-center justify-center text-slate-200"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU PANEL */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t border-[var(--c-border-band)]"
            >
              <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1 font-mono-chem text-xs tracking-widest text-slate-300">
                {navLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 border-b border-[var(--c-border-band)]/60 last:border-0 uppercase hover:text-[var(--c-accent)] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="https://wa.me/917501012757?text=Hello%2C%20I%20want%20to%20know%20about%20admissions"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 inline-flex items-center justify-center gap-1.5 bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[var(--c-accent-ink)] font-semibold text-xs px-3.5 py-2.5 rounded-lg"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Enquire on WhatsApp
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 1. HERO */}
      <header className="relative bg-[var(--c-bg-band)] text-white overflow-hidden pt-16 pb-24 px-6 ink-grid">
        <HexOrbit />
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-14 relative z-10">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-6 text-center md:text-left"
          >
            <Eyebrow>Confusion → Clarity → Confidence</Eyebrow>

            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Progressive
              <br />
              <span className="text-[var(--c-accent)]">Chemistry</span> Study Center
            </h1>

            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
              Helping students of Class IX–XII across the WB Board, ICSE and ISC master chemistry
              through conceptual clarity, live problem-solving and exam-tested precision.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-2">
              <a href="#courses" className="group inline-flex items-center gap-2 bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[var(--c-accent-ink)] font-semibold px-6 py-3 rounded-xl shadow-lg shadow-[#E4A63B]/10 transition-all">
                Explore Batches
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 bg-transparent border border-[var(--c-border-band)] hover:border-[var(--c-teal-band)] text-slate-200 font-semibold px-6 py-3 rounded-xl transition-all">
                Contact & Location
              </a>
            </div>
          </motion.div>

          {/* Director — premium "periodic element" tile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-xs shrink-0"
          >
            <div className="absolute -inset-4 rounded-[2.25rem] bg-[var(--c-accent)]/15 blur-2xl" />
            <div className="absolute -inset-px rounded-[1.85rem] bg-gradient-to-br from-[var(--c-accent)]/50 via-[var(--c-teal-band)]/20 to-transparent opacity-70" />

            <div className="relative bg-[var(--c-surface-band)] border border-[var(--c-border-band)] rounded-[1.75rem] p-6 shadow-2xl overflow-hidden">
              <div className="relative flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 bg-[var(--c-accent)]/15 border border-[var(--c-accent)]/30 text-[var(--c-accent)] text-[9px] font-mono-chem font-semibold uppercase tracking-widest px-2 py-1 rounded-full">
                  <Award className="w-3 h-3" /> Lead Educator
                </span>
              </div>

              <div className="relative flex items-start justify-between font-mono-chem mt-4">
                <div>
                  <span className="block text-[10px] text-[#E4A63B]/70 tracking-widest">YEARS</span>
                  <span className="block text-2xl font-bold text-[#E4A63B]">15+</span>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] text-[#7FD1C3]/70 tracking-widest">STUDENTS</span>
                  <span className="block text-2xl font-bold text-[#7FD1C3]">1000+</span>
                </div>
              </div>

              <div className="relative text-center py-7 justify-center flex flex-col items-center">
                {/* Image and hexagon share one wrapper, so their centres always match */}
                <div className="relative w-1/2 aspect-square">
                  <svg className="orbit-slow-soft pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 max-w-none opacity-20" viewBox="0 0 200 200">
                    <polygon points="100,4 186,52 186,148 100,196 14,148 14,52" fill="none" stroke="#E4A63B" strokeWidth="1" />
                  </svg>
                  <img src="./image.png" alt="Somnath Periyal" className="relative w-full h-full rounded-full object-cover" />
                </div>
                <span className="font-mono-chem block text-[10px] text-slate-400 tracking-[0.3em] mt-2">PROGRESSIVE&nbsp;CHEMISTRY</span>
              </div>

              <div className="relative border-t border-[var(--c-border-band)] pt-4 text-center space-y-3">
                <h3 className="font-body font-semibold text-white text-lg">Somnath Periyal</h3>
                <div className="flex justify-center gap-2">
                  <span className="inline-flex items-center gap-1 bg-[var(--c-bg-band)] text-[#E4A63B] border border-[var(--c-border-band)] text-[10px] px-2.5 py-1 rounded-md font-mono-chem font-medium">
                    <GraduationCap className="w-3 h-3" /> M.Sc CHEMISTRY
                  </span>
                  <span className="bg-[var(--c-bg-band)] text-[#7FD1C3] border border-[var(--c-border-band)] text-[10px] px-2.5 py-1 rounded-md font-mono-chem font-medium">B.Ed</span>
                </div>
                <p className="text-[11px] text-slate-400 pt-1 leading-relaxed">Lead educator across board & competitive curriculums</p>
              </div>
            </div>
          </motion.div>

        </div>
      </header>

      {/* 2. ABOUT */}
      <motion.section
        id="about"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-20 px-6 max-w-6xl mx-auto"
      >
        <div className="bg-[var(--c-surface)] border border-[var(--c-border)] rounded-3xl p-8 md:p-12 shadow-[0_1px_2px_rgba(15,31,56,0.04)] grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <Eyebrow tone="teal">Field Notes</Eyebrow>
            <h2 className="font-display text-3xl font-bold text-[var(--c-text)] leading-tight">Built on Fundamentals, Not Shortcuts</h2>
            <p className="text-[var(--c-text-muted)] leading-relaxed">
              Chemistry isn't memorised — it's understood. We work through reaction mechanisms,
              atomic behaviour and numerical problem-solving until the logic clicks, not just the answer.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                'Interactive live experiments & numerical problem workshops',
                'Customised test series aligned with board examination patterns',
                'Small batch sizes ensuring individual academic mentorship',
                'Comprehensive study packages and previous-year analysis',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[var(--c-text)] font-medium text-sm">
                  <CheckCircle2 className="w-5 h-5 text-[var(--c-teal)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="bg-[var(--c-surface-2)] border border-[var(--c-border)] p-6 rounded-2xl text-center paper-grid">
                <span className="block font-display text-4xl font-bold text-[var(--c-text)]">{s.value}</span>
                <span className="text-xs font-mono-chem tracking-wide text-[var(--c-text-muted)] mt-2 block uppercase">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
      {/* 3. BATCHES */}
      <section id="courses" className="py-20 px-6 bg-[var(--c-bg-band)] ink-grid">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <Eyebrow>The Syllabus</Eyebrow>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Batches &amp; Timetable
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
              Structured programs covering WB Board, ICSE and ISC syllabus, with dedicated practice modules for every class.
            </p>
          </div>

          {loading ? (
            <Loader label="LOADING BATCHES…" />
          ) : batches.length === 0 ? (
            <p className="text-center py-12 text-slate-400 text-sm">
              Batch details aren&apos;t available right now. Contact us for current timings.
            </p>
          ) : (
            <div
              className={`grid gap-6 ${batches.length === 1
                ? 'max-w-md mx-auto'
                : batches.length === 2
                  ? 'md:grid-cols-2 max-w-3xl mx-auto'
                  : batches.length === 3
                    ? 'md:grid-cols-3'
                    : 'md:grid-cols-2 lg:grid-cols-4'
                }`}
            >
              {batches.map((batch) => {
                const status = batch.status ? batchStatus[batch.status] : undefined

                // Clean up raw CMS values (e.g., "12" -> "Class 12", "700" -> "₹700")
                const formattedClass = /^\d+$/.test(batch.targetClass?.trim() || '')
                  ? `Class ${batch.targetClass.trim()}`
                  : batch.targetClass

                const formattedFees =
                  batch.fees && /^\d+(\.\d+)?$/.test(String(batch.fees).trim())
                    ? `₹${batch.fees}`
                    : batch.fees

                const venueObj =
                  typeof batch.venue === 'object' && batch.venue !== null ? batch.venue : null
                const venueStr =
                  typeof batch.venue === 'string' ? batch.venue.trim() : null

                const venueName = venueObj?.name?.trim() || null
                const rawAddress = venueStr || venueObj?.address?.trim() || null
                const isPastedUrl = rawAddress ? /^https?:\/\//i.test(rawAddress) : false
                const venueMapLink =
                  venueObj?.mapLink?.trim() || (isPastedUrl ? rawAddress : null)
                const venueAddress = isPastedUrl ? null : rawAddress

                return (
                  <motion.div
                    key={batch._id}
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="group relative bg-gradient-to-b from-white/[0.04] to-[var(--c-surface-band)] border border-[var(--c-border-band)] hover:border-[var(--c-accent)]/60 rounded-2xl p-6 flex flex-col justify-between shadow-lg shadow-black/20 transition-all duration-300"
                  >
                    {/* Subtle top accent glow on hover */}
                    <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[var(--c-accent)]/0 group-hover:via-[var(--c-accent)]/70 to-transparent transition-all duration-300" />

                    <div>
                      {/* Top Row: Target Class Pill + Status */}
                      <div className="flex items-center justify-between gap-2 flex-wrap font-mono-chem">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[var(--c-teal-band)]/10 border border-[var(--c-teal-band)]/25 text-[11px] font-medium text-[var(--c-teal-band)] tracking-wider uppercase">
                          {formattedClass}
                        </span>
                        {status && (
                          <span
                            className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${status.className}`}
                          >
                            {status.label}
                          </span>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div className="mt-5 space-y-2">
                        <h3 className="font-display font-bold text-xl text-white group-hover:text-[var(--c-accent)] transition-colors leading-snug">
                          {batch.title}
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                          {batch.description ||
                            'Complete syllabus coverage, weekly problem-solving sessions & mock tests.'}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Structured Details Box */}
                    <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
                      {/* Schedule */}
                      <div className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Clock className="w-4 h-4 text-[var(--c-accent)] shrink-0 mt-0.5" />
                        <span className="font-mono-chem uppercase tracking-wide leading-relaxed whitespace-pre-line">
                          {batch.schedule}
                        </span>
                      </div>

                      {/* Venue / Address */}
                      {(venueName || venueAddress || venueMapLink) && (
                        <div className="flex items-start gap-2.5 text-xs text-slate-300 min-w-0">
                          <MapPin className="w-4 h-4 text-[var(--c-teal-band)] shrink-0 mt-0.5" />
                          <div className="leading-relaxed whitespace-pre-line break-words min-w-0">
                            {venueName && (
                              <p className="font-medium text-white">{venueName}</p>
                            )}
                            {venueAddress && (
                              <p className="text-slate-400">{venueAddress}</p>
                            )}
                            {venueMapLink && (
                              <a
                                href={venueMapLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-0.5 font-mono-chem text-[11px] text-[var(--c-accent)] hover:underline"
                              >
                                View on Map →
                              </a>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Fees Row */}
                      {formattedFees && (
                        <div className="flex items-center justify-between rounded-xl bg-black/25 border border-white/5 px-3.5 py-2.5">
                          <span className="text-[11px] font-mono-chem uppercase tracking-wider text-slate-400">
                            Monthly Fee
                          </span>
                          <span className="font-display font-bold text-base text-white">
                            {formattedFees}
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. NOTICE BOARD — announcements for students */}
      <motion.section
        id="notices"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-20 px-6 max-w-6xl mx-auto"
      >
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div className="space-y-2">
            <Eyebrow tone="teal">Announcements</Eyebrow>
            <h2 className="font-display text-3xl font-bold text-[var(--c-text)] flex items-center gap-2">
              Notices for Students <Bell className="w-6 h-6 text-[var(--c-accent)]" />
            </h2>
            <p className="text-[var(--c-text-muted)] text-sm max-w-xl">Exam dates, holidays and batch updates — posted here as soon as they're confirmed.</p>
          </div>
        </div>

        {loading ? (
          <div className="bg-[var(--c-surface)] rounded-2xl border border-[var(--c-border)]">
            <Loader label="FETCHING NOTICES…" />
          </div>
        ) : notices.length === 0 ? (
          <div className="p-10 text-center text-[var(--c-text-muted)] bg-[var(--c-surface)] rounded-2xl border border-[var(--c-border)] text-sm">
            No active notices right now — check back soon.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {notices.map((n) => (
              <motion.div
                key={n._id}
                whileHover={{ scale: 1.01 }}
                className={`relative overflow-hidden p-6 rounded-2xl border ${n.isImportant
                  ? 'bg-[var(--c-hazard-bg)] border-[var(--c-hazard-border)]'
                  : 'bg-[var(--c-surface)] border-[var(--c-border)]'
                  }`}
              >
                {n.isImportant && (
                  <div className="hazard-corner absolute -right-8 -top-8 w-16 h-16 rotate-45" />
                )}
                <div className="flex justify-between items-center mb-2">
                  <span className="font-mono-chem text-[11px] text-[var(--c-text-muted)] tracking-wide">{n.date}</span>
                  {n.isImportant && (
                    <span className="inline-flex items-center gap-1 bg-[var(--c-hazard)] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      <AlertTriangle className="w-3 h-3" /> Important
                    </span>
                  )}
                </div>
                <h3 className="font-display font-bold text-lg text-[var(--c-text)] mb-1">{n.title}</h3>
                <p className="text-sm text-[var(--c-text-muted)] whitespace-pre-line leading-relaxed">{n.content}</p>
              </motion.div>
            ))}
          </div>
        )}
      </motion.section>

      {/* 5. STUDENT GALLERY */}
      <section id="gallery" className="py-20 px-6 bg-[var(--c-bg-band)] text-white ink-grid">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <Eyebrow>Student Gallery</Eyebrow>
            <h2 className="font-display text-3xl font-bold">Our Students in Action</h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">A look inside the classroom — achievements, everyday moments, and the students behind them.</p>
          </div>

          {loading ? (
            <Loader label="DEVELOPING PHOTOS…" />
          ) : gallery.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">Gallery photos will appear here once published.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {gallery.map((item) => (
                <motion.div
                  key={item._id}
                  whileHover={{ y: -5 }}
                  className="bg-[var(--c-surface-band)] rounded-2xl overflow-hidden border border-[var(--c-border-band)] group"
                >
                  <div className="h-48 overflow-hidden bg-[var(--c-bg-band)]">
                    <img
                      src={item.imageUrl}
                      alt={item.caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <p className="p-4 text-xs font-medium text-slate-300 font-mono-chem">{item.caption}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. FREE DOWNLOADS */}
      <section id="downloads" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-10">
          <Eyebrow tone="teal">Take-Home</Eyebrow>
          <h2 className="font-display text-3xl font-bold text-[var(--c-text)]">Free Study Material</h2>
          <p className="text-[var(--c-text-muted)] text-sm max-w-xl mx-auto">Board suggestion papers, sample questions and quick revision notes.</p>
        </div>

        {loading ? (
          <div className="bg-[var(--c-surface)] rounded-2xl border border-[var(--c-border)]">
            <Loader label="INDEXING FILES…" />
          </div>
        ) : materials.length === 0 ? (
          <div className="p-10 text-center text-[var(--c-text-muted)] bg-[var(--c-surface)] rounded-2xl border border-[var(--c-border)] text-sm">
            No materials uploaded yet — check back soon.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((m) => (
              <div key={m._id} className="bg-[var(--c-surface)] border border-[var(--c-border)] p-6 rounded-2xl flex flex-col justify-between shadow-[0_1px_2px_rgba(15,31,56,0.04)]">
                <div>
                  <span className="inline-flex items-center gap-1.5 bg-[var(--c-teal-bg)] text-[var(--c-teal)] font-mono-chem font-medium px-2.5 py-1 rounded-md text-[11px] tracking-wide">
                    <TestTube2 className="w-3 h-3" /> {m.classCategory}
                  </span>
                  <h3 className="font-display font-bold text-[var(--c-text)] mt-3 text-base leading-snug">{m.title}</h3>
                </div>
                {m.pdfUrl && (
                  <a
                    href={m.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 bg-[var(--c-bg-band)] hover:bg-[var(--c-accent)] hover:text-[var(--c-accent-ink)] text-white text-xs font-semibold py-2.5 px-4 rounded-xl transition-colors duration-200"
                  >
                    <Download className="w-4 h-4" /> Download PDF
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-20 px-6 bg-[var(--c-bg-band)] text-white ink-grid">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <Eyebrow>Peer Review</Eyebrow>
            <h2 className="font-display text-3xl font-bold">From Parents & Alumni</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Sujata Banerjee', role: 'Parent · Class XII, WB Board', text: 'The individual care and conceptual teaching helped my son score 94 in Chemistry. Highly recommended.' },
              { name: 'Rahul Sen', role: 'Alumnus · ICSE Chemistry, 98%', text: 'Organic chemistry used to be confusing until I joined here. Every mechanism was explained step by step.' },
              { name: 'Animesh Ghosh', role: 'Parent · Class X Science', text: 'The mock test series before the final board exams gave my daughter immense confidence.' },
            ].map((t, i) => (
              <div key={i} className="relative bg-[var(--c-surface-band)] border border-[var(--c-border-band)] p-6 rounded-2xl space-y-4">
                <Quote className="w-6 h-6 text-[var(--c-accent)]/50" />
                <div className="flex text-[var(--c-accent)] gap-1">
                  {[...Array(5)].map((_, starIdx) => <Star key={starIdx} className="w-3.5 h-3.5 fill-[var(--c-accent)]" />)}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{t.text}</p>
                <div className="pt-1">
                  <h4 className="font-display font-bold text-sm text-white">{t.name}</h4>
                  <p className="text-xs text-[var(--c-teal-band)] font-mono-chem">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT */}
      <section id="contact" className="py-16 px-6 max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--c-text)]">
              Find your nearest center
            </h2>
            <p className="text-[var(--c-text-muted)]">
              Ask about admission or batch availability, visit a center, then enroll.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://wa.me/917501012757?text=Hello%2C%20I%20want%20to%20know%20about%20admissions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[var(--c-bg-band)] hover:bg-[var(--c-accent)] hover:text-[var(--c-accent-ink)] text-white text-sm font-bold py-3 px-5 rounded-xl transition-colors"
            >
              <MessageSquare className="w-4 h-4" /> Message on WhatsApp
            </a>
            <a
              href="tel:+917501012757"
              className="inline-flex items-center justify-center gap-2 bg-[var(--c-surface)] border border-[var(--c-border)] hover:border-[var(--c-teal)] text-[var(--c-text)] text-sm font-bold py-3 px-5 rounded-xl transition-colors"
            >
              <Phone className="w-4 h-4 text-[var(--c-teal)]" /> +91 75010 12757
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {centers.map((center) => (
            <div
              key={center.id}
              className="flex flex-col bg-[var(--c-surface)] border border-[var(--c-border)] hover:border-[var(--c-teal)] rounded-2xl overflow-hidden transition-colors"
            >
              <iframe
                title={`${center.name} map`}
                src={center.mapSrc}
                className="w-full h-44 border-0 bg-slate-200 [@media(pointer:coarse)]:pointer-events-none"
                loading="lazy"
              />

              <div className="flex flex-col flex-1 p-4 gap-3">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-[var(--c-text)] text-base leading-snug">
                    {center.name}
                  </h3>
                  <p className="text-xs text-[var(--c-text-muted)] leading-relaxed">
                    {center.address}
                  </p>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${center.name}, ${center.address}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Get directions to ${center.name}`}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-[var(--c-teal)] hover:underline"
                >
                  <MapPin className="w-4 h-4" /> Get directions
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Floating WhatsApp button */}
      <a
        href="https://wa.me/917501012757?text=Hello%2C%20I%20want%20to%20know%20about%20admissions"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[var(--c-accent)] text-[var(--c-accent-ink)] p-4 rounded-full shadow-2xl hover:bg-[var(--c-accent-hover)] transition-all hover:scale-110 z-50 flex items-center justify-center"
      >
        <MessageSquare className="w-6 h-6" />
      </a>

      <footer className="bg-[var(--c-bg-band)] text-slate-400 text-center py-8 border-t border-[var(--c-border-band)] text-xs font-mono-chem tracking-wide">
        <div className="flex items-center justify-center gap-2 mb-2 text-slate-500">
          <Atom className="w-3.5 h-3.5" /> <Beaker className="w-3.5 h-3.5" /> <FlaskConical className="w-3.5 h-3.5" />
        </div>
        © {new Date().getFullYear()} Progressive Chemistry Study Center. All rights reserved.
      </footer>

    </div>
  )
}
