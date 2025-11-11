"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import styled from "styled-components";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

/* ======= ESTILO BASE ======= */
const Wrapper = styled.div`
  background-color: #0a0a0a;
  color: #eaeaea;
  font-family: "Outfit", sans-serif;
  overflow-x: hidden;
`;
const Section = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  text-align: center;
  padding: 80px 20px;
`;

/* ======= COMPONENTE: INTRO COM LOGO ======= */
function IntroLogo() {
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const boot = new Audio("/sounds/boot.mp3");
    boot.volume = 0.6;
    boot.play().catch(() => {});
    const t = setTimeout(() => setFade(true), 4000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "radial-gradient(circle at center, #0a0a0a 0%, #000 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2000,
        transition: "opacity 1.5s ease",
        opacity: fade ? 0 : 1,
        pointerEvents: fade ? "none" : "auto",
      }}
    >
      <motion.h1
        animate={{ opacity: [0, 1, 1, 0], scale: [0.8, 1, 1, 1.05] }}
        transition={{ duration: 4 }}
        style={{
          fontSize: "64px",
          fontWeight: 700,
          background: "linear-gradient(90deg, #1B6BFF, #C88A2A, #1B6BFF)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textShadow: "0 0 30px rgba(200,138,42,0.7)",
        }}
      >
        NEXIO SYSTEM
      </motion.h1>
    </div>
  );
}

/* ======= COMPONENTE: TEXTO DINÂMICO ======= */
function DynamicText() {
  const words = ["Automation", "Intelligence", "Performance", "Connection", "Data"];
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [words.length]);
  return (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        background: "linear-gradient(90deg, #C88A2A, #1B6BFF)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {words[index]}
    </motion.span>
  );
}

/* ======= COMPONENTE: HERO ======= */
function Hero() {
  return (
    <Section>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          fontSize: "48px",
          background: "linear-gradient(90deg, #1B6BFF, #C88A2A)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
     >
        The Future Operates in <DynamicText />
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ marginTop: 20, color: "#ccc", maxWidth: 600 }}
      >
        Inteligência, automação e performance em um único sistema.
      </motion.p>
    </Section>
  );
}

/* ======= COMPONENTE: PARTÍCULAS ======= */
function ParticlesCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    type Particle = {
      x: number;
      y: number;
      r: number;
      dx: number;
      dy: number;
      color: string;
    };
    const particles: Particle[] = [];
    const num = 80;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    resize();

    for (let i = 0; i < num; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 1.5,
        dy: (Math.random() - 0.5) * 1.5,
        color: Math.random() > 0.5 ? "#1B6BFF" : "#C88A2A",
      });
    }

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 20;
  ctx.shadowColor = p.color;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={ref}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
    />
  );
}

/* ======= COMPONENTE: SOM AMBIENTE ======= */
function SoundController() {
  const [soundOn, setSoundOn] = useState(false);
  const toggle = () => {
    const audio = document.getElementById("ambient") as HTMLAudioElement | null;
    if (!audio) return;
    if (!soundOn) {
      audio.volume = 0.4;
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
    setSoundOn(!soundOn);
  };
  return (
    <>
      <audio id="ambient" src="/sounds/ambient.mp3" loop></audio>
      <div
        onClick={toggle}
        style={{
          position: "fixed",
          bottom: 25,
          left: 25,
          width: 50,
          height: 50,
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 999,
        }}
      >
        {soundOn ? "🔈" : "🔊"}
      </div>
    </>
  );
}

/* ======= SEÇÃO: SOBRE ======= */
function About() {
  return (
    <Section id="about">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: "36px",
          background: "linear-gradient(90deg, #C88A2A, #1B6BFF)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: 20,
        }}
      >
        Uma Inteligência Corporativa Viva
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          maxWidth: 600,
          color: "#ccc",
          lineHeight: 1.6,
        }}
      >
        A NEXIO SYSTEM conecta dados, pessoas e processos em um ecossistema
        que aprende, reage e evolui em tempo real. <br /> Uma fusão entre
        automação e consciência digital.
      </motion.p>
    </Section>
  );
}

/* ======= SEÇÃO: PILARES ======= */
function Pillars() {
  const cards = [
    {
      icon: "⚙️",
      title: "Automação Inteligente",
      text: "Fluxos que se adaptam ao comportamento do usuário e executam tarefas automaticamente.",
    },
    {
      icon: "🧠",
      title: "IA de Decisão",
      text: "Uma inteligência que aprende com cada interação e sugere ações estratégicas.",
    },
    {
      icon: "💬",
      title: "CRM Integrado",
      text: "Concentre leads, histórico e comunicações em um único ambiente intuitivo.",
    },
    {
      icon: "📈",
      title: "Performance Data",
      text: "Monitore resultados e métricas em tempo real com dashboards dinâmicos.",
    },
  ];

  return (
    <Section id="pillars" style={{ background: "#0b0b0b" }}>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: "36px",
          background: "linear-gradient(90deg, #C88A2A, #1B6BFF)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: 40,
        }}
      >
        Pilares da NEXIO
      </motion.h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "30px",
          width: "100%",
          maxWidth: 900,
        }}
      >
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.7 }}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 16,
              padding: "30px 20px",
              backdropFilter: "blur(10px)",
              textAlign: "center",
              boxShadow: "0 0 20px rgba(27,107,255,0.05)",
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 10, color: "#C88A2A" }}>{card.icon}</div>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 10 }}>{card.title}</h3>
            <p style={{ fontSize: 14, color: "#aaa", lineHeight: 1.5 }}>{card.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ======= SEÇÃO: CTA FINAL ======= */
function CTA() {
  useEffect(() => {
    const transitionSound = new Audio("/sounds/transition.mp3");
    ScrollTrigger.create({
      trigger: "#cta",
      start: "top 80%",
      once: true,
      onEnter: () => transitionSound.play().catch(() => {}),
    });
  }, []);

  return (
    <Section
      id="cta"
      style={{
        background: "radial-gradient(circle at center, #111 0%, #000 100%)",
        boxShadow: "inset 0 0 60px rgba(27,107,255,0.15)",
      }}
    >
      <motion.h2
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          fontSize: "36px",
          background: "linear-gradient(90deg, #1B6BFF, #C88A2A)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: 30,
        }}
      >
        O Futuro da sua Empresa Começa Aqui
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}
      >
        <a
          href="#"
          style={{
            padding: "14px 28px",
            borderRadius: 30,
            background: "linear-gradient(90deg, #1B6BFF, #C88A2A)",
            color: "#fff",
            textDecoration: "none",
            fontWeight: 600,
            boxShadow: "0 0 25px rgba(200,138,42,0.3)",
          }}
        >
          Solicitar Demonstração
        </a>
        <a
          href="#"
          style={{
            padding: "14px 28px",
            borderRadius: 30,
            border: "1px solid #1B6BFF",
            color: "#EAEAEA",
            textDecoration: "none",
            fontWeight: 500,
            transition: "0.3s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background =
              "linear-gradient(90deg, #1B6BFF, #C88A2A)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
        >
          Entrar em Contato
        </a>
      </motion.div>
    </Section>
  );
}

/* ======= PÁGINA ======= */
export default function Page() {
  useEffect(() => {
    const sections = gsap.utils.toArray<HTMLElement>("section");
    sections.forEach((sec) => {
      gsap.from(sec, {
        opacity: 0,
        y: 80,
        scale: 0.98,
        duration: 1,
        scrollTrigger: {
          trigger: sec,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, []);

  return (
    <Wrapper>
      <IntroLogo />
      <ParticlesCanvas />
      <Hero />
      <About />
      <Pillars />
      <CTA />
      <SoundController />
    </Wrapper>
  );
}
