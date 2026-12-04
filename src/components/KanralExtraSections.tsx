import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, X, Mail } from 'lucide-react';
import { INDUSTRIES } from '../data/industries';

type ToolId = 'geo' | 'maturity' | 'roi' | 'recommender' | null;

interface Founder {
  code: string;
  name: string;
  role: string;
  fullRole: string;
  bio: string;
  quote: string;
  stack: string[];
  photo: string;
  email: string;
}

const PROCESS_STEPS = [
  {
    code: '01',
    title: 'Entendemos el problema real',
    desc: 'Antes de escribir una línea de código, aterrizamos tus objetivos de negocio, usuarios y cuellos de botella.',
    tag: 'DESCUBRIMIENTO',
  },
  {
    code: '02',
    title: 'Diseñamos la arquitectura y experiencia',
    desc: 'Prototipamos flujos, interfaces y la estructura técnica para validar que la solución sea clara y viable.',
    tag: 'DISEÑO & ARQUITECTURA',
  },
  {
    code: '03',
    title: 'Construimos en entregas funcionales',
    desc: 'Desarrollamos por etapas cortas con avances reales que puedes probar cada semana, sin cajas negras.',
    tag: 'DESARROLLO',
  },
  {
    code: '04',
    title: 'Desplegamos, medimos y escalamos',
    desc: 'Lanzamos a producción con monitoreo, automatizaciones conectadas y soporte continuo para seguir creciendo.',
    tag: 'PRODUCCIÓN',
  },
];

const FOUNDERS: Founder[] = [
  {
    code: '01',
    name: 'Rodrigo López',
    role: 'CO-CEO & CTO',
    fullRole: 'Chief Executive Officer & Chief Technology Officer',
    bio: 'Comparte la dirección ejecutiva de KANRAL y lidera la estrategia tecnológica, arquitectura y desarrollo de productos.',
    quote: '“Transformamos ideas complejas en soluciones tecnológicas reales.”',
    stack: ['Full Stack Engineering', 'React / Flutter', 'NestJS / Python', 'Microservicios & APIs', 'AI Integration', 'Cloud & DevOps'],
    photo: '/team/rodrigo.webp',
    email: 'rodrigo.lopez@kanral.com',
  },
  {
    code: '02',
    name: 'Víctor Meneses',
    role: 'CO-CEO & COO',
    fullRole: 'Chief Executive Officer & Chief Operating Officer',
    bio: 'Comparte la dirección ejecutiva de KANRAL y lidera la gestión operativa, estrategia comercial y desarrollo de producto.',
    quote: '“La tecnología solo tiene sentido cuando genera impacto medible en el negocio.”',
    stack: ['Product Strategy', 'Operations', 'B2B Growth', 'UX Systems', 'Process Automation'],
    photo: '/team/victor.webp',
    email: 'victor.meneses@kanral.com',
  },
];

const DEFAULT_COLORS = ['#2f47ff', '#1a2cff', '#3d63ff', '#1e88ff', '#27b4f5', '#12d0ff', '#1fe3c0', '#41ef96', '#7f93ff', '#b5c3ff', '#dfe6ff'];

function PaletteBubbles({ colors }: { colors: string[] }) {
  const c = (i: number) => colors[i % colors.length] || DEFAULT_COLORS[i % DEFAULT_COLORS.length];
  return (
    <svg width="100%" height="100%" viewBox="0 0 320 110" preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
      <rect width="320" height="110" fill={c(0)} />
      <circle cx="28" cy="86" r="32" fill={c(7)} />
      <circle cx="72" cy="24" r="24" fill={c(4)} />
      <circle cx="118" cy="78" r="28" fill={c(2)} />
      <circle cx="152" cy="22" r="14" fill={c(10)} />
      <circle cx="188" cy="56" r="30" fill={c(6)} />
      <circle cx="228" cy="20" r="22" fill={c(9)} />
      <circle cx="268" cy="76" r="26" fill={c(5)} />
      <circle cx="298" cy="28" r="18" fill={c(8)} />
      <circle cx="48" cy="36" r="10" fill={c(10)} />
      <circle cx="102" cy="38" r="7" fill={c(1)} />
      <circle cx="164" cy="84" r="11" fill={c(3)} />
      <circle cx="246" cy="46" r="9" fill={c(10)} />
      <circle cx="286" cy="58" r="6" fill={c(7)} />
    </svg>
  );
}

export default function KanralExtraSections({ colors = DEFAULT_COLORS }: { colors?: string[] }) {
  const [activeTool, setActiveTool] = useState<ToolId>(null);
  const [selectedFounder, setSelectedFounder] = useState<Founder | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Interactive tool states
  const [geoUrl, setGeoUrl] = useState('');
  const [geoResult, setGeoResult] = useState<{ score: number; tips: string[] } | null>(null);
  const [maturityLevel, setMaturityLevel] = useState(1);
  const [teamSize, setTeamSize] = useState(8);
  const [hoursPerWeek, setHoursPerWeek] = useState(6);
  const [recGoal, setRecGoal] = useState<'web' | 'ops' | 'custom' | 'ai'>('ai');

  const runGeoAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!geoUrl.trim()) return;
    const score = 58 + ((geoUrl.length * 17) % 36);
    setGeoResult({
      score,
      tips: [
        'Añadir datos estructurados JSON-LD (Organization + FAQPage)',
        'Incluir respuestas directas y citables en los primeros 150 palabras',
        'Optimizar velocidad LCP (< 2.0s) y archivo llms.txt para rastreadores IA',
      ],
    });
  };

  const maturityLabels = ['Explorador', 'En marcha', 'Integrado', 'Líder'];
  const savedHoursMonth = Math.round(teamSize * hoursPerWeek * 4 * 0.65);
  const savedMoneyMonth = savedHoursMonth * 18;

  const recMap = {
    web: { title: 'Experiencias Web', desc: 'Landing o plataforma comercial de alto impacto diseñada para convertir y posicionar en buscadores e IA.' },
    ops: { title: 'Digitalización de Negocios', desc: 'Centraliza inventario, ventas, caja y CRM en un solo sistema sin hojas de cálculo dispersas.' },
    custom: { title: 'Software a Medida', desc: 'Arquitectura web/móvil y APIs diseñadas exactamente para la lógica operativa de tu empresa.' },
    ai: { title: 'Automatización e IA', desc: 'Workflows inteligentes, asistentes y clasificación documental conectados a tus herramientas actuales.' },
  };

  return (
    <>
      <style>{`
        .kanral-bcard {
          position: relative;
          overflow: hidden;
          border: 1px solid var(--aa-line);
          border-radius: 18px;
          background: var(--aa-paper);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .kanral-bcard:hover {
          transform: translateY(-3px);
          border-color: var(--aa-blue);
        }
        .kanral-bcard-bubbles {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 112px;
          background: var(--aa-blue);
          opacity: 0;
          transition: opacity 0.28s ease;
          pointer-events: none;
          overflow: hidden;
        }
        .kanral-bcard:hover .kanral-bcard-bubbles {
          opacity: 1;
        }
        .kanral-bcard:hover .kanral-bcard-num {
          color: #ffffff !important;
        }
      `}</style>
      {/* -------------------------------------------------- Cómo trabajamos */}
      <section className="aa-sec aa-pad" data-section="nights" style={{ paddingTop: 0 }}>
        <div className="aa-in">
          <div className="aa-meta">
          <span className="aa-label">Metodología</span>
          <span className="aa-label">De la idea a producción</span>
          <span className="aa-label">KANRAL.</span>
        </div>

        <div style={{ marginTop: 'clamp(22px,3cqi,36px)', marginBottom: 32 }}>
          <h2 className="aa-h2">Cómo pasamos tus ideas a algo real y funcional.</h2>
          <p className="aa-lede" style={{ marginTop: 14, maxWidth: 680 }}>
            Un flujo claro, sin rodeos técnicos ni entregas interminables. Así trabajamos cada proyecto contigo.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'stretch' }}>
          {/* Vertical Tabs Left */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.code}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '18px 20px',
                    borderRadius: 14,
                    border: `1px solid ${isActive ? 'var(--aa-blue)' : 'var(--aa-line)'}`,
                    background: isActive ? 'color-mix(in srgb, var(--aa-blue) 12%, var(--aa-paper))' : 'var(--aa-paper)',
                    color: 'inherit',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div>
                    <div className="aa-label" style={{ color: isActive ? 'var(--aa-blue)' : 'var(--aa-muted)', marginBottom: 4 }}>
                      #{step.code} · {step.tag}
                    </div>
                    <div style={{ fontFamily: 'var(--aa-display)', fontSize: '1.12rem', fontWeight: 700 }}>
                      {step.title}
                    </div>
                  </div>
                  <ArrowRight size={18} style={{ color: isActive ? 'var(--aa-blue)' : 'var(--aa-muted)', flexShrink: 0 }} />
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Panel Right (3D Tilt Card) */}
          <div
            className="kanral-bcard"
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              setTilt({ rx: -y * 12, ry: x * 14 });
            }}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: 320,
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'transform 0.08s linear',
              willChange: 'transform',
            }}
          >
            <div
              style={{
                height: 110,
                background: 'var(--aa-blue)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                padding: '0 28px',
              }}
            >
              <PaletteBubbles colors={colors} />
              <span
                style={{
                  position: 'relative',
                  zIndex: 1,
                  fontFamily: 'var(--aa-display)',
                  fontSize: '3.2rem',
                  fontWeight: 800,
                  color: '#ffffff',
                }}
              >
                #{PROCESS_STEPS[activeStep].code}
              </span>
            </div>
            <div style={{ padding: 28, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
              <div className="aa-label" style={{ color: 'var(--aa-blue)' }}>
                {PROCESS_STEPS[activeStep].tag}
              </div>
              <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.85rem', margin: 0, lineHeight: 1.15 }}>
                {PROCESS_STEPS[activeStep].title}
              </h3>
              <p style={{ margin: 0, fontSize: '1.05rem', color: 'var(--aa-muted)', lineHeight: 1.6 }}>
                {PROCESS_STEPS[activeStep].desc}
              </p>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* -------------------------------------------------- Herramientas Gratis */}
      <section id="herramientas" className="aa-sec aa-pad" style={{ paddingTop: 0 }}>
        <div className="aa-in">
          <div className="aa-meta">
          <span className="aa-label">Herramientas Gratis</span>
          <span className="aa-label">Resultado al instante</span>
          <span className="aa-label">Sin registro</span>
        </div>

        <div style={{ marginTop: 'clamp(22px,3cqi,36px)', marginBottom: 32 }}>
          <h2 className="aa-h2">Mide dónde está tu empresa en un minuto.</h2>
          <p className="aa-lede" style={{ marginTop: 14, maxWidth: 660 }}>
            Prueba nuestras 4 herramientas interactivas para evaluar tu presencia en IA, madurez digital y retorno de inversión.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {/* GEO */}
          <div className="kanral-bcard" style={{ padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <div className="kanral-bcard-bubbles" style={{ height: 100 }}>
              <PaletteBubbles colors={colors} />
            </div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ height: 84, borderRadius: 12, border: '1px solid var(--aa-line)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <svg width="100" height="54" viewBox="0 0 110 60">
                  <path d="M 15 52 A 40 40 0 0 1 95 52" fill="none" stroke="var(--aa-line)" strokeWidth="10" strokeLinecap="round" />
                  <path d="M 15 52 A 40 40 0 0 1 78 20" fill="none" stroke="var(--aa-blue)" strokeWidth="10" strokeLinecap="round" />
                  <line x1="55" y1="52" x2="72" y2="26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="55" cy="52" r="4" fill="currentColor" />
                </svg>
              </div>
              <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.2rem', margin: '0 0 8px' }}>Auditoría GEO</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aa-muted)', lineHeight: 1.5 }}>
                ¿Tu web aparece en ChatGPT? Analiza tu sitio y descubre qué mejorar.
              </p>
            </div>
            <a href="/herramientas/auditoria-geo" className="aa-btn aa-btn-ghost" style={{ justifyContent: 'space-between', width: '100%' }}>
              Revisar mi web <ArrowRight size={15} />
            </a>
          </div>

          {/* Madurez */}
          <div className="kanral-bcard" style={{ padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <div className="kanral-bcard-bubbles" style={{ height: 100 }}>
              <PaletteBubbles colors={colors} />
            </div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ height: 84, borderRadius: 12, border: '1px solid var(--aa-line)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8, padding: '0 14px', marginBottom: 16 }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} style={{ flex: 1, height: 18, borderRadius: 5, background: i === 2 ? 'var(--aa-blue)' : 'var(--aa-line)' }} />
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: 'var(--aa-muted)' }}>
                  <span>Explorador</span>
                  <span>Líder</span>
                </div>
              </div>
              <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.2rem', margin: '0 0 8px' }}>Diagnóstico de madurez</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aa-muted)', lineHeight: 1.5 }}>
                Qué tan lista está tu empresa para la IA y cuál es el siguiente paso.
              </p>
            </div>
            <a href="/herramientas/diagnostico-madurez" className="aa-btn aa-btn-ghost" style={{ justifyContent: 'space-between', width: '100%' }}>
              Hacer el diagnóstico <ArrowRight size={15} />
            </a>
          </div>

          {/* ROI */}
          <div className="kanral-bcard" style={{ padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <div className="kanral-bcard-bubbles" style={{ height: 100 }}>
              <PaletteBubbles colors={colors} />
            </div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ height: 84, borderRadius: 12, border: '1px solid var(--aa-line)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10, padding: '0 14px', marginBottom: 16 }}>
                <div style={{ height: 8, borderRadius: 99, background: 'var(--aa-line)', overflow: 'hidden' }}>
                  <div style={{ width: '85%', height: '100%', background: 'var(--aa-blue)' }} />
                </div>
                <div style={{ height: 8, borderRadius: 99, background: 'var(--aa-line)', overflow: 'hidden' }}>
                  <div style={{ width: '38%', height: '100%', background: '#1fe3c0' }} />
                </div>
              </div>
              <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.2rem', margin: '0 0 8px' }}>Calculadora de ROI</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aa-muted)', lineHeight: 1.5 }}>
                Cuántas horas y cuánto presupuesto libera la automatización en tu equipo.
              </p>
            </div>
            <a href="/herramientas/calculadora-roi" className="aa-btn aa-btn-ghost" style={{ justifyContent: 'space-between', width: '100%' }}>
              Calcular mi ahorro <ArrowRight size={15} />
            </a>
          </div>

          {/* Recomendador */}
          <div className="kanral-bcard" style={{ padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <div className="kanral-bcard-bubbles" style={{ height: 100 }}>
              <PaletteBubbles colors={colors} />
            </div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ height: 84, borderRadius: 12, border: '1px solid var(--aa-line)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8, padding: '0 14px', marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem' }}>
                  <span>Consultoría</span>
                  <span style={{ color: 'var(--aa-blue)' }}>4 de 5</span>
                </div>
                <div style={{ height: 8, borderRadius: 99, background: 'var(--aa-line)', overflow: 'hidden' }}>
                  <div style={{ width: '80%', height: '100%', background: 'var(--aa-blue)' }} />
                </div>
              </div>
              <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.2rem', margin: '0 0 8px' }}>Recomendador</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aa-muted)', lineHeight: 1.5 }}>
                Elige tu prioridad y te decimos por dónde empezar con tecnología.
              </p>
            </div>
            <a href="/herramientas/recomendador" className="aa-btn aa-btn-ghost" style={{ justifyContent: 'space-between', width: '100%' }}>
              Ver mi recomendación <ArrowRight size={15} />
            </a>
          </div>
        </div>

        <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center' }}>
          <a href="/herramientas" className="aa-btn aa-btn-primary">
            Ver las 10 herramientas gratis <ArrowRight size={16} />
          </a>
        </div>
        </div>
      </section>

      {/* -------------------------------------------------- Industrias */}
      <section id="industrias" className="aa-sec aa-pad" style={{ paddingTop: 0 }}>
        <div className="aa-in">
          <div className="aa-meta">
            <span className="aa-label">Industrias</span>
            <span className="aa-label">8 sectores</span>
            <span className="aa-label">Casos reales</span>
          </div>

          <div style={{ marginTop: 'clamp(22px,3cqi,36px)', marginBottom: 32 }}>
            <h2 className="aa-h2">Conozco los retos de tu industria.</h2>
            <p className="aa-lede" style={{ marginTop: 14, maxWidth: 680 }}>
              Cada industria tiene sus propios cuellos de botella. Explora qué se puede automatizar o predecir en la tuya, con flujogramas y casos concretos.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
            {INDUSTRIES.map((ind) => (
              <a
                key={ind.slug}
                href={`/industrias/${ind.slug}`}
                className="kanral-bcard"
                style={{
                  padding: 24,
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 16,
                }}
              >
                <div className="kanral-bcard-bubbles" style={{ height: 96 }}>
                  <PaletteBubbles colors={colors} />
                </div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div
                    className="kanral-bcard-num"
                    style={{
                      fontFamily: 'var(--aa-display)',
                      fontSize: '2.2rem',
                      fontWeight: 800,
                      color: 'var(--aa-blue)',
                      marginBottom: 10,
                      transition: 'color 0.25s ease',
                    }}
                  >
                    #{ind.code}
                  </div>
                  <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.25rem', margin: '0 0 8px' }}>{ind.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aa-muted)', lineHeight: 1.5 }}>{ind.tagline}</p>
                </div>
                <span className="aa-btn aa-btn-ghost" style={{ justifyContent: 'space-between', width: '100%' }}>
                  Ver casos y flujo <ArrowRight size={15} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Fundadores */}
      <section className="aa-sec aa-pad" data-section="join" style={{ paddingTop: 0 }}>
        <div className="aa-in">
          <div className="aa-meta">
          <span className="aa-label">Liderazgo</span>
          <span className="aa-label">Co-Fundadores</span>
          <span className="aa-label">Haz clic para ver dossier</span>
        </div>

        <div style={{ marginTop: 'clamp(22px,3cqi,36px)', marginBottom: 32 }}>
          <h2 className="aa-h2">Quiénes están detrás de Kanral.</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
          {FOUNDERS.map((f) => (
            <button
              key={f.code}
              type="button"
              className="kanral-bcard"
              onClick={() => setSelectedFounder(f)}
              style={{
                textAlign: 'left',
                padding: 28,
                color: 'inherit',
                cursor: 'pointer',
                display: 'flex',
                gap: 24,
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <img
                src={f.photo}
                alt={f.name}
                style={{
                  width: 136,
                  height: 136,
                  borderRadius: 16,
                  objectFit: 'cover',
                  border: '2px solid var(--aa-blue)',
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 200 }}>
                <div className="aa-label" style={{ color: 'var(--aa-blue)' }}>
                  #{f.code} · {f.role}
                </div>
                <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.6rem', margin: '6px 0 8px' }}>{f.name}</h3>
                <p style={{ margin: '0 0 12px', fontSize: '0.92rem', color: 'var(--aa-muted)', lineHeight: 1.5 }}>{f.bio}</p>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--aa-blue)' }}>+ ABRIR DOSSIER</span>
              </div>
            </button>
          ))}
        </div>
        </div>
      </section>

      {/* Modal de Herramienta Interactiva */}
      {activeTool && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveTool(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(7, 11, 24, 0.75)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 520,
              width: '100%',
              background: 'var(--aa-paper)',
              border: '1px solid var(--aa-line)',
              borderRadius: 18,
              padding: 28,
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTool(null)}
              aria-label="Cerrar"
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'transparent',
                border: '1px solid var(--aa-line)',
                borderRadius: 999,
                width: 34,
                height: 34,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'inherit',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>

            {activeTool === 'geo' && (
              <div>
                <div className="aa-label" style={{ color: 'var(--aa-blue)' }}>Auditoría GEO</div>
                <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.5rem', margin: '6px 0 14px' }}>Evalúa tu visibilidad en IA</h3>
                <form onSubmit={runGeoAudit} style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
                  <input
                    type="url"
                    required
                    placeholder="https://tuempresa.com"
                    value={geoUrl}
                    onChange={(e) => setGeoUrl(e.target.value)}
                    className="aa-field"
                    style={{ flex: 1 }}
                  />
                  <button type="submit" className="aa-btn aa-btn-primary">Analizar</button>
                </form>
                {geoResult && (
                  <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--aa-line)' }}>
                    <div style={{ fontFamily: 'var(--aa-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--aa-blue)' }}>
                      {geoResult.score} / 100
                    </div>
                    <ul style={{ margin: '10px 0 0', paddingLeft: 18, fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {geoResult.tips.map((t, i) => <li key={i}>{t}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTool === 'maturity' && (
              <div>
                <div className="aa-label" style={{ color: 'var(--aa-blue)' }}>Diagnóstico de Madurez</div>
                <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.5rem', margin: '6px 0 14px' }}>¿En qué etapa está tu equipo?</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 16 }}>
                  {maturityLabels.map((label, idx) => (
                    <button key={label} type="button" onClick={() => setMaturityLevel(idx)} className="aa-btn aa-btn-ghost" style={{ borderColor: maturityLevel === idx ? 'var(--aa-blue)' : undefined }}>
                      {label}
                    </button>
                  ))}
                </div>
                <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--aa-line)' }}>
                  <strong>Nivel: {maturityLabels[maturityLevel]}</strong>
                  <p style={{ margin: '8px 0 0', fontSize: '0.9rem', color: 'var(--aa-muted)' }}>
                    {maturityLevel < 2
                      ? 'Centraliza tus datos operativos y automatiza 1 flujo repetitivo de alto impacto antes de escalar.'
                      : 'Conecta tus APIs internas con agentes de IA supervisados para multiplicar la capacidad del equipo.'}
                  </p>
                </div>
              </div>
            )}

            {activeTool === 'roi' && (
              <div>
                <div className="aa-label" style={{ color: 'var(--aa-blue)' }}>Calculadora de ROI</div>
                <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.5rem', margin: '6px 0 14px' }}>Estima tu ahorro mensual</h3>
                <label style={{ display: 'block', marginBottom: 14, fontSize: '0.9rem' }}>
                  Personas en el equipo: <strong>{teamSize}</strong>
                  <input type="range" min={1} max={50} value={teamSize} onChange={(e) => setTeamSize(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--aa-blue)' }} />
                </label>
                <label style={{ display: 'block', marginBottom: 16, fontSize: '0.9rem' }}>
                  Horas manuales por persona/semana: <strong>{hoursPerWeek}h</strong>
                  <input type="range" min={1} max={25} value={hoursPerWeek} onChange={(e) => setHoursPerWeek(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--aa-blue)' }} />
                </label>
                <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--aa-line)', display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <div className="aa-label">HORAS LIBERADAS / MES</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--aa-blue)' }}>{savedHoursMonth} hrs</div>
                  </div>
                  <div>
                    <div className="aa-label">AHORRO ESTIMADO</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1fe3c0' }}>${savedMoneyMonth.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            )}

            {activeTool === 'recommender' && (
              <div>
                <div className="aa-label" style={{ color: 'var(--aa-blue)' }}>Recomendador Kanral</div>
                <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.5rem', margin: '6px 0 14px' }}>¿Cuál es tu prioridad hoy?</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 16 }}>
                  {[
                    { id: 'web', label: 'Vender más online' },
                    { id: 'ops', label: 'Ordenar operación' },
                    { id: 'custom', label: 'Sistema a medida' },
                    { id: 'ai', label: 'Automatizar con IA' },
                  ].map((item) => (
                    <button key={item.id} type="button" onClick={() => setRecGoal(item.id as typeof recGoal)} className="aa-btn aa-btn-ghost" style={{ borderColor: recGoal === item.id ? 'var(--aa-blue)' : undefined }}>
                      {item.label}
                    </button>
                  ))}
                </div>
                <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--aa-line)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--aa-blue)' }}>
                    <CheckCircle2 size={18} /> {recMap[recGoal].title}
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: '0.9rem', color: 'var(--aa-muted)' }}>{recMap[recGoal].desc}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal de Dossier de Fundador */}
      {selectedFounder && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedFounder(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(7, 11, 24, 0.78)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 620,
              width: '100%',
              background: 'var(--aa-paper)',
              border: '1px solid var(--aa-line)',
              borderRadius: 20,
              padding: 32,
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedFounder(null)}
              aria-label="Cerrar"
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'transparent',
                border: '1px solid var(--aa-line)',
                borderRadius: 999,
                width: 34,
                height: 34,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'inherit',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>

            <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
              <img
                src={selectedFounder.photo}
                alt={selectedFounder.name}
                style={{ width: 160, height: 160, borderRadius: 18, objectFit: 'cover', border: '2px solid var(--aa-blue)' }}
              />
              <div>
                <div className="aa-label" style={{ color: 'var(--aa-blue)' }}>#{selectedFounder.code} · {selectedFounder.role}</div>
                <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '2rem', margin: '6px 0 4px' }}>{selectedFounder.name}</h3>
                <div style={{ fontSize: '0.9rem', color: 'var(--aa-muted)' }}>{selectedFounder.fullRole}</div>
              </div>
            </div>

            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', borderLeft: '3px solid var(--aa-blue)', paddingLeft: 14, margin: '0 0 14px' }}>
              {selectedFounder.quote}
            </p>
            <p style={{ fontSize: '0.95rem', color: 'var(--aa-muted)', lineHeight: 1.6, margin: '0 0 18px' }}>
              {selectedFounder.bio}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
              {selectedFounder.stack.map((s) => (
                <span key={s} style={{ fontSize: '0.78rem', padding: '4px 10px', borderRadius: 8, border: '1px solid var(--aa-line)' }}>
                  {s}
                </span>
              ))}
            </div>
            <a href={`mailto:${selectedFounder.email}`} className="aa-btn aa-btn-primary">
              <Mail size={15} /> {selectedFounder.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}




