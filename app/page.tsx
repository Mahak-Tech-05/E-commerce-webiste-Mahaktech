'use client';

import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ServiceCard } from '@/components/ServiceCard';

gsap.registerPlugin(ScrollTrigger);

const IntroScene = dynamic(() => import('@/scenes/IntroScene').then((m) => m.IntroScene), { ssr: false });

const services = [
  { title: '3D Product Stories', text: 'Anime-cinematic product reveals blending branding, shaders, and motion graphics.' },
  { title: 'Full-Stack Platforms', text: 'Scalable web architecture with Next.js App Router and composable backend services.' },
  { title: 'Creative Automation', text: 'Workflow pipelines for deployment, analytics, and visual personalization at scale.' }
];

export default function HomePage() {
  const [revealed, setRevealed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const sections = gsap.utils.toArray<HTMLElement>('.reveal');
    sections.forEach((el, i) => {
      gsap.fromTo(el, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: i * 0.08, scrollTrigger: { trigger: el, start: 'top 82%' } });
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [revealed]);

  const heroBackdrop = useMemo(
    () => 'bg-[radial-gradient(circle_at_60%_0%,rgba(88,151,255,0.35),transparent_46%),linear-gradient(180deg,#060710_20%,#111d3b_60%,#23345f)]',
    []
  );

  return (
    <main>
      <section className="relative h-screen overflow-hidden">
        {!isMobile ? (
          <IntroScene onReveal={() => setRevealed(true)} />
        ) : (
          <div className={`h-full w-full ${heroBackdrop} flex items-center justify-center`}>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center text-5xl font-black tracking-[0.2em] text-glow">
              MAHAK TECH
            </motion.h1>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: revealed || isMobile ? 1 : 0 }}
          transition={{ duration: 1.1 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-night/15 to-night"
        />
      </section>

      <div className="relative z-10 -mt-20">
        <section className="section-shell reveal">
          <div className="glass-card p-8">
            <h2 className="text-3xl font-bold">Anime Cinematic Engineering</h2>
            <p className="mt-4 max-w-3xl text-white/80">Mahak Tech crafts interactive experiences where storytelling meets real-time 3D systems and modern full-stack engineering.</p>
          </div>
        </section>

        <section className="section-shell reveal">
          <h2 className="mb-8 text-3xl font-bold">Services</h2>
          <div className="grid gap-6 md:grid-cols-3">{services.map((s) => <ServiceCard key={s.title} title={s.title} text={s.text} />)}</div>
        </section>

        <section className="section-shell reveal">
          <h2 className="text-3xl font-bold">Projects</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {['Nova Commerce XR', 'Skyline AI Console', 'Lumen Cloud Ops', 'Pulse Dev Studio'].map((project) => (
              <motion.div whileHover={{ scale: 1.02 }} key={project} className="glass-card p-6">
                <h3 className="text-xl font-semibold text-accent">{project}</h3>
                <p className="mt-2 text-sm text-white/75">Immersive product platform with cinematic UI transitions and cloud-native deployment.</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section-shell reveal pb-32">
          <div className="glass-card p-8">
            <h2 className="text-3xl font-bold">Contact</h2>
            <p className="mt-3 text-white/75">Let&apos;s build your next anime-grade digital universe.</p>
            <a href="mailto:hello@mahaktech.dev" className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-night shadow-glow">Start a Project</a>
          </div>
        </section>
      </div>
    </main>
  );
}
