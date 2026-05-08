// ============================================================
// Hero.tsx
// Full-screen hero section for the Klanvision landing page.
// Includes animated heading, feature list, CTA buttons,
// stats, a floating image with decorative rings, and a
// centered scroll-down indicator.
// ============================================================

import { motion } from 'framer-motion';
import { Rocket, Star } from 'lucide-react';

// Generate 80 dots for the decorative dotted grid background pattern
const dots = Array.from({ length: 80 });

export default function Hero() {
  // Smooth-scroll helper: scrolls to the element with the given id
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    // Main hero section — full viewport height, gradient background, overflow hidden for decorative elements
    <section id="hero" className="hero-bg" style={{ minHeight: '700px', height: 'auto', paddingTop: 'clamp(80px, 12vw, 112px)', paddingBottom: 'clamp(60px, 8vw, 96px)', boxSizing: 'border-box', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>

      {/* ── Decorative Background Layer ────────────────────────────
          Contains blurred radial gradient blobs and a dotted grid.
          pointer-events: none so it never blocks user interaction. */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {/* Top-right indigo blob */}
        <div className="w-full max-w-[500px] aspect-square" style={{ position: 'absolute', top: -120, right: -120, borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,70,229,0.15), transparent 70%)', filter: 'blur(40px)' }} />
        {/* Bottom-left orange blob */}
        <div className="w-full max-w-[400px] aspect-square" style={{ position: 'absolute', bottom: -100, left: -100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.12), transparent 70%)', filter: 'blur(30px)' }} />
        {/* Dotted grid – 8-column grid of small purple circles */}
        <div style={{ position: 'absolute', top: 80, right: 60, display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 14, opacity: 0.5 }}>
          {dots.map((_, i) => <div key={i} className="w-full max-w-[5px] aspect-square" style={{ borderRadius: '50%', background: '#7C3AED', opacity: 0.4 }} />)}
        </div>
      </div>

      {/* ── Main Content Container ─────────────────────────────────
          Two-column grid (left: text content, right: image).
          Collapses to single column on tablet/mobile via .hero-grid media query. */}
      <div className="container" style={{ width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(16px, 2.5vw, 40px)', alignItems: 'center' }} className="hero-grid">

          {/* ── LEFT COLUMN: Text Content ────────────────────────── */}
          <motion.div initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Badge – animated entry from the left, displays brand tagline */}
            <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 3.5, ease: 'easeOut' }}>
              <div className="badge">
                WELCOME TO KLANVISION
              </div>
            </motion.div>

            {/* Main Heading – fluid font size matching section h2 style */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-bold tracking-tight text-[#1F2937]"
              style={{ fontSize: 'clamp(1.25rem, 2.8vw, 2.8rem)', lineHeight: 1.15, wordBreak: 'break-word', overflowWrap: 'break-word' }}
            >
              Unique, Safe, and{' '}
              <br className="hidden lg:block" />
              {/* Gradient colored highlight for "Scalable Digital Innovations" */}
              <motion.span
                className="gradient-text"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.25, delayChildren: 0.6 } }
                }}
              >
                {"Scalable Digital Innovations".split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    style={{ display: 'inline-block', whiteSpace: 'pre' }}
                    variants={{
                      hidden: { opacity: 0, x: 15 },
                      visible: { opacity: 1, x: 0 }
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    {word}{i < 2 ? ' ' : ''}
                  </motion.span>
                ))}
              </motion.span>{' '}
              <br className="hidden md:block" />
              for Corporate Success
            </motion.h1>

            {/* Description paragraph – short company value proposition */}
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="hero-description" style={{ maxWidth: 480, fontSize: 'clamp(0.8rem, 0.9vw, 0.95rem)' }}>
              We deliver high-quality, scalable, and secure digital solutions, ensuring businesses achieve their project goals with tailored, efficient approaches.
            </motion.p>

            {/* Feature List – three key selling points with checkmark icons */}
            <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="hero-features" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['High-Quality Digital Solutions', 'Scalable & Secure Architecture', 'Tailored Business Approaches'].map((f, i) => (
                // Each item slides in from left with a staggered delay
                <motion.li key={f} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, fontWeight: 500 }}>
                  {/* Custom SVG checkmark icon */}
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" fill="rgba(79,70,229,0.12)" />
                    <path d="M8 12l3 3 5-5" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {f}
                </motion.li>
              ))}
            </motion.ul>

            {/* Call-to-Action Buttons – primary (Get Started) and outline (Learn More) */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
              className="hero-ctas" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {/* Primary CTA – scrolls to contact section */}
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} id="hero-get-started"
                onClick={() => scrollTo('contact')} className="btn-primary" style={{ fontSize: 14, padding: '11px 28px' }}>
                GET STARTED
                <svg width="16" height="16" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </motion.button>
              {/* Secondary CTA – scrolls to about section */}
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} id="hero-learn-more"
                onClick={() => scrollTo('about')} className="btn-outline" style={{ fontSize: 14, padding: '11px 28px' }}>
                Learn More
              </motion.button>
            </motion.div>

            {/* Stats Row – highlights key company metrics */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}
              className="hero-stats" style={{ display: 'flex', gap: 20 }}>
              {[['200+', 'Projects Done'], ['50+', 'Happy Clients'], ['5+', 'Yrs Experience']].map(([num, label]) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  {/* Gradient number – Poppins 900 */}
                  <div className="gradient-text hero-stat-number">{num}</div>
                  {/* Stat label – Roboto 500 */}
                  <div className="hero-stat-label">{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT COLUMN: Hero Image with Decorative Rings ───── */}
          <motion.div initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>

            {/* Pulse rings – three concentric fading circles that animate outward */}
            <div className="hero-rings absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[280px] aspect-square">
              {[1, 1.3, 1.6].map((scale, i) => (
                <div key={i} className="absolute inset-0 rounded-full" style={{
                  border: `2px solid rgba(79,70,229,${0.2 - i * 0.06})`,
                  transform: `scale(${scale})`, animation: `pulse-ring ${2 + i * 0.5}s ease-out infinite ${i * 0.5}s`
                }} />
              ))}
            </div>

            {/* Slow clockwise rotating outer ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-full max-w-[220px] aspect-square">
              <div className="spin-slow w-full h-full rounded-full border border-indigo-500/10" />
            </div>
            {/* Fast counter-clockwise rotating inner ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-full max-w-[120px] aspect-square">
              <div className="spin-reverse w-full h-full rounded-full border border-orange-500/10" />
            </div>

            {/* Floating hero image – gently bobs up and down with a y animation */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hero-image-wrap relative w-full max-w-[240px] aspect-square rounded-full overflow-hidden border-4 border-white z-10"
              style={{
                boxShadow: '0 16px 48px rgba(79,70,229,0.25)',
                background: 'linear-gradient(135deg, #EEF2FF, #F3E8FF)'
              }}
            >
              <img src="/hero.png" alt="Business professional with laptop" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </motion.div>

            {/* Floating Cards – appear with spring animation after a delay */}

            {/* Top-right card: Fast Delivery badge */}
            <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, type: 'spring' }}
              className="glass hero-float-card absolute top-0 right-0 lg:-right-4 xl:-right-10 rounded-2xl px-3 py-2 lg:px-4 lg:py-3 shadow-lg z-20"
              style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
              <div className="float-card-title text-indigo-600 text-xs lg:text-sm font-bold flex items-center gap-1"><Rocket size={14} /> Fast Delivery</div>
              <div className="float-card-sub text-gray-500 text-[10px] lg:text-xs">On time, every time</div>
            </motion.div>

            {/* Bottom-left card: 5-star rating badge */}
            <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4, type: 'spring' }}
              className="glass hero-float-card absolute bottom-0 left-0 lg:-left-4 xl:-left-10 rounded-2xl px-3 py-2 lg:px-4 lg:py-3 shadow-lg z-20"
              style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
              <div className="float-card-title text-orange-500 text-xs lg:text-sm font-bold flex items-center gap-1"><Star size={14} /> 5.0 Rating</div>
              <div className="float-card-sub text-gray-500 text-[10px] lg:text-xs">Trusted by 50+ clients</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll Indicator ────────────────────────────────────────
          Centered absolutely at the bottom of the hero section.
          Uses a full-width flex wrapper (left:0, right:0) for reliable
          centering on all screen sizes including mobile. */}
      <div style={{ position: 'absolute', bottom: 32, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {/* Outer bounce animation wrapping both label and mouse icon */}
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          {/* "Scroll down" label – multi-color gradient */}
          <div className="scroll-label scroll-label-gradient">Scroll down</div>
          {/* Mouse-shaped border with gradient */}
          <div className="scroll-mouse">
            {/* Animated gradient dot inside the mouse icon */}
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
              className="scroll-dot" />
          </div>
        </motion.div>
      </div>

      {/* ── Responsive Media Queries ────────────────────────────────
          Handled globally in index.css for all breakpoints.
          Inline overrides only for hero-specific rules. */}
      <style>{`
        @media (max-width: 1024px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 24px !important; text-align: center !important; }
          .hero-grid > div { align-items: center !important; }
          .hero-grid > div:last-child { margin-top: 0 !important; }
          .hero-features { margin: 0 auto; text-align: left; align-items: flex-start; }
          .hero-ctas { justify-content: center !important; }
          .hero-stats { justify-content: center !important; }
        }
        @media (max-width: 768px) {
          .scroll-indicator { display: flex !important; }
        }
        @media (max-width: 480px) {
          .hero-grid { gap: 16px !important; }
          .badge { font-size: 11px !important; padding: 7px 14px !important; letter-spacing: 1px !important; }
        }
        @media (max-height: 500px) and (orientation: landscape) {
          #hero { min-height: unset !important; padding-top: 80px !important; padding-bottom: 32px !important; }
          .scroll-indicator { display: none !important; }
        }
      `}</style>
    </section>
  );
}
