import React, { useEffect, useState } from 'react';
import { Moon, Sun, ArrowUpRight, Mail } from 'lucide-react';
import KanralCompassMark from './KanralCompassMark';
import { BubbleCanvas, BubbleWordmark } from './BubbleCanvas';
import CountUpStat from './CountUpStat';
import FreeToolsSection from './FreeToolsSection';

type PaletteKey = 'cobalt' | 'aurora' | 'nebula' | 'solar';

const PALETTES: Record<
  PaletteKey,
  { name: string; accent: string; accentDark: string; frame: string; frameDark: string; colors: string[] }
> = {
  cobalt: {
    name: 'Cobalt',
    accent: '#2233ff',
    accentDark: '#7f93ff',
    frame: '#8d9cff',
    frameDark: '#1b2878',
    colors: ['#2f47ff', '#1a2cff', '#3d63ff', '#1e88ff', '#27b4f5', '#12d0ff', '#1fe3c0', '#41ef96', '#7f93ff', '#b5c3ff'],
  },
  aurora: {
    name: 'Aurora',
    accent: '#00876a',
    accentDark: '#25e0a7',
    frame: '#86dcc2',
    frameDark: '#0b4436',
    colors: ['#00a884', '#007a63', '#00c49a', '#25e0a7', '#7ef5c4', '#00b3c7', '#1f8fff', '#a8f0d8'],
  },
  nebula: {
    name: 'Nebula',
    accent: '#6a22ff',
    accentDark: '#b8a4ff',
    frame: '#c3a8ff',
    frameDark: '#2a118f',
    colors: ['#6f3cff', '#4b1fd6', '#8f5bff', '#c04dff', '#ff4fd2', '#3d6bff', '#b8a4ff', '#7cd3ff'],
  },
  solar: {
    name: 'Solar',
    accent: '#e23d00',
    accentDark: '#ff8f6b',
    frame: '#ffb48c',
    frameDark: '#691b00',
    colors: ['#ff5a1f', '#e23d00', '#ff7a00', '#ffa400', '#ffd23f', '#ff3d6e', '#ff8f6b', '#ffe08a'],
  },
};

const SERVICES = [
  {
    id: '01',
    category: 'Experiencias Web',
    title: 'Presencia digital a la altura de tu marca.',
    description:
      'Sitios web, plataformas comerciales y experiencias digitales que comunican mejor tu propuesta y convierten visitas en oportunidades.',
    items: ['Landing pages', 'Sitios corporativos', 'E-commerce', 'SEO & GEO técnico'],
  },
  {
    id: '02',
    category: 'Digitalización de Negocios',
    title: 'Menos desorden. Más control operativo.',
    description:
      'Transformamos procesos manuales y dispersos en herramientas digitales que centralizan información y simplifican tareas.',
    items: ['Inventario y ventas', 'Caja', 'CRM y clientes', 'Reportes'],
  },
  {
    id: '03',
    category: 'Software a Medida',
    title: 'Cuando las soluciones genéricas no alcanzan.',
    description:
      'Sistemas, aplicaciones y plataformas adaptados a la lógica de tu negocio, tus usuarios y tus objetivos.',
    items: ['Apps web y móviles', 'Backend y APIs', 'Integraciones', 'Sistemas internos'],
  },
  {
    id: '04',
    category: 'Automatización e IA',
    title: 'Haz que la tecnología trabaje contigo.',
    description:
      'Conectamos herramientas, automatizamos tareas e incorporamos inteligencia artificial donde realmente aporta valor.',
    items: ['Workflows', 'Asistentes inteligentes', 'Clasificación documental', 'Búsqueda inteligente'],
  },
];

const FOUNDERS = [
  {
    code: '01',
    name: 'Rodrigo López',
    role: 'CO-CEO & CTO',
    bio: 'Lidera la estrategia tecnológica, arquitectura y desarrollo de productos. Especializado en ingeniería Full Stack, microservicios e integración de IA.',
    stack: ['Full Stack', 'React / Flutter', 'NestJS / Python', 'AI Integration', 'Cloud & DevOps'],
    photo: '/team/rodrigo.webp',
    email: 'rodrigo.lopez@kanral.com',
  },
  {
    code: '02',
    name: 'Víctor Meneses',
    role: 'CO-CEO & COO',
    bio: 'Lidera la gestión operativa, estrategia comercial y desarrollo de producto, asegurando que cada solución resuelva problemas reales de negocio.',
    stack: ['Product Strategy', 'Operations', 'Growth & B2B', 'UX Systems'],
    photo: '/team/victor.webp',
    email: 'victor.meneses@kanral.com',
  },
];

export default function KanralPosterApp() {
  const [paletteKey, setPaletteKey] = useState<PaletteKey>('cobalt');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [pops, setPops] = useState(0);

  const pal = PALETTES[paletteKey];

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.setProperty('--aa-accent', theme === 'dark' ? pal.accentDark : pal.accent);
    root.style.setProperty('--aa-frame', theme === 'dark' ? pal.frameDark : pal.frame);
  }, [theme, pal]);

  return (
    <div className="aa-frame">
      <div className="aa-sheet">
        {/* Sticky Navigation */}
        <header className="aa-nav">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <KanralCompassMark size={40} accent="var(--aa-accent)" />
            <img
              src={theme === 'dark' ? '/brand/kanral-wordmark-light.svg' : '/brand/kanral-wordmark-dark.svg'}
              alt="Kanral"
              style={{ height: 22, width: 'auto', display: 'block' }}
            />
          </div>

          <nav className="aa-nav-links" aria-label="Navegación principal">
            <a className="aa-nav-link" href="#nosotros">Nosotros</a>
            <a className="aa-nav-link" href="#servicios">Servicios</a>
            <a className="aa-nav-link" href="#herramientas">Herramientas</a>
            <a className="aa-nav-link" href="#equipo">Equipo</a>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div className="aa-swatches" role="radiogroup" aria-label="Paleta de color">
              {(Object.keys(PALETTES) as PaletteKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  className="aa-swatch"
                  title={PALETTES[k].name}
                  aria-label={PALETTES[k].name}
                  aria-checked={paletteKey === k}
                  onClick={() => setPaletteKey(k)}
                  style={{ background: PALETTES[k].accent }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Cambiar tema"
              style={{
                background: 'var(--aa-subtle)',
                border: '1px solid var(--aa-line)',
                color: 'var(--aa-ink)',
                borderRadius: 999,
                width: 36,
                height: 36,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a href="#contacto" className="aa-btn">
              Hablemos <ArrowUpRight size={16} />
            </a>
          </div>
        </header>

        {/* Hero Section */}
        <section className="aa-section" style={{ paddingTop: 32 }}>
          <BubbleWordmark word="KANRAL" colors={pal.colors} onPop={() => setPops((p) => p + 1)} />

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 12,
              fontFamily: 'var(--aa-mono)',
              fontSize: '0.75rem',
              color: 'var(--aa-muted)',
            }}
          >
            <span>SWISS POSTER EDITION · {pal.name.toUpperCase()}</span>
            <span>HAZ CLIC EN LAS BURBUJAS {pops > 0 ? `(${pops} POP)` : ''}</span>
          </div>

          <div className="aa-grid-2" style={{ marginTop: 42, alignItems: 'end' }}>
            <div>
              <p className="aa-kicker">Estudio de Software &amp; IA</p>
              <h1
                style={{
                  fontFamily: 'var(--aa-display)',
                  fontSize: 'clamp(2.4rem, 5.2vw, 4.4rem)',
                  lineHeight: 0.98,
                  letterSpacing: '-0.03em',
                  margin: 0,
                }}
              >
                Ideas que merecen ir más allá.{' '}
                <span style={{ color: 'var(--aa-accent)' }}>Tecnología que las hace posibles.</span>
              </h1>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.65, color: 'var(--aa-muted)' }}>
                Desarrollamos experiencias digitales, software a medida y soluciones inteligentes que transforman ideas y resuelven desafíos reales.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a href="#herramientas" className="aa-btn">
                  Probar herramientas gratis <ArrowUpRight size={16} />
                </a>
                <a href="#servicios" className="aa-btn aa-btn-outline">
                  Ver servicios
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Manifesto & Scroll Count-Up Stats */}
        <section id="nosotros" className="aa-section">
          <div className="aa-grid-2" style={{ marginBottom: 48 }}>
            <div>
              <p className="aa-kicker">Nuestra manera de pensar</p>
              <h2 className="aa-h2">La tecnología es el medio. Lo que hacemos posible es lo que importa.</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, color: 'var(--aa-muted)', fontSize: '1.05rem', lineHeight: 1.65 }}>
              <p style={{ margin: 0 }}>
                Creemos que una buena solución comienza entendiendo lo que realmente necesita una persona o un negocio.
              </p>
              <p style={{ margin: 0, color: 'var(--aa-ink)', fontWeight: 500, borderLeft: '3px solid var(--aa-accent)', paddingLeft: 16 }}>
                Diseñamos y construimos con intención, combinando creatividad, ingeniería y criterio.
              </p>
            </div>
          </div>

          <div className="aa-grid-4">
            <CountUpStat value={25} prefix="+" label="PROYECTOS ENTREGADOS" />
            <CountUpStat value={98} suffix="%" label="SATISFACCIÓN DE CLIENTES" />
            <CountUpStat value={4} suffix="x" label="VELOCIDAD DE ENTREGA" />
            <CountUpStat value={100} suffix="%" label="CÓDIGO A MEDIDA" />
          </div>
        </section>

        {/* Bubble Band */}
        <div className="aa-band" style={{ background: pal.colors[0] }}>
          <BubbleCanvas colors={pal.colors} seed={4096} count={55} />
          <h2 className="aa-band-title">
            DISEÑO.<br />INGENIERÍA.<br />CRITERIO.
          </h2>
        </div>

        {/* Crossing Ribbon */}
        <div className="aa-ribbon-wrap">
          <div className="aa-ribbon">
            <div className="aa-ribbon-track">
              KANRAL STUDIO · EXPERIENCIAS WEB · DIGITALIZACIÓN · SOFTWARE A MEDIDA · AUTOMATIZACIÓN E IA · KANRAL STUDIO · EXPERIENCIAS WEB · DIGITALIZACIÓN · SOFTWARE A MEDIDA · AUTOMATIZACIÓN E IA ·&nbsp;
            </div>
          </div>
        </div>

        {/* Services Section */}
        <section id="servicios" className="aa-section">
          <p className="aa-kicker">Qué hacemos</p>
          <h2 className="aa-h2" style={{ maxWidth: 680, marginBottom: 40 }}>
            Soluciones pensadas para operar mejor y crecer sin fricción.
          </h2>

          <div className="aa-grid-4">
            {SERVICES.map((srv) => (
              <div key={srv.id} className="aa-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
                <div>
                  <div style={{ fontFamily: 'var(--aa-mono)', fontSize: '0.75rem', color: 'var(--aa-accent)', marginBottom: 10 }}>
                    {srv.id} / {srv.category.toUpperCase()}
                  </div>
                  <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.3rem', margin: '0 0 10px', lineHeight: 1.2 }}>
                    {srv.title}
                  </h3>
                  <p style={{ margin: '0 0 16px', fontSize: '0.92rem', color: 'var(--aa-muted)', lineHeight: 1.55 }}>
                    {srv.description}
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {srv.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontFamily: 'var(--aa-mono)',
                        fontSize: '0.7rem',
                        padding: '4px 8px',
                        borderRadius: 6,
                        background: 'var(--aa-subtle)',
                        border: '1px solid var(--aa-line)',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Free Interactive Tools Section */}
        <FreeToolsSection />

        {/* Founders Section */}
        <section id="equipo" className="aa-section">
          <p className="aa-kicker">Liderazgo</p>
          <h2 className="aa-h2" style={{ marginBottom: 40 }}>Quiénes están detrás de Kanral</h2>

          <div className="aa-grid-2">
            {FOUNDERS.map((f) => (
              <div key={f.code} className="aa-card" style={{ display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap' }}>
                <img
                  src={f.photo}
                  alt={f.name}
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 14,
                    objectFit: 'cover',
                    border: '2px solid var(--aa-accent)',
                  }}
                />
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div style={{ fontFamily: 'var(--aa-mono)', fontSize: '0.75rem', color: 'var(--aa-accent)' }}>
                    {f.code} · {f.role}
                  </div>
                  <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.45rem', margin: '4px 0 8px' }}>
                    {f.name}
                  </h3>
                  <p style={{ margin: '0 0 12px', fontSize: '0.92rem', color: 'var(--aa-muted)', lineHeight: 1.5 }}>
                    {f.bio}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {f.stack.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontFamily: 'var(--aa-mono)',
                          fontSize: '0.7rem',
                          padding: '3px 8px',
                          borderRadius: 6,
                          background: 'var(--aa-subtle)',
                          border: '1px solid var(--aa-line)',
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Footer */}
        <footer id="contacto" className="aa-band" style={{ background: pal.colors[0] }}>
          <BubbleCanvas colors={pal.colors} seed={9001} count={45} />
          <div style={{ position: 'relative', zIndex: 2, maxWidth: 1140, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 24 }}>
            <div>
              <p style={{ fontFamily: 'var(--aa-mono)', fontSize: '0.78rem', letterSpacing: '0.12em', margin: '0 0 8px', opacity: 0.9 }}>
                ¿LISTO PARA CONSTRUIR?
              </p>
              <h2 style={{ fontFamily: 'var(--aa-display)', fontSize: 'clamp(2rem, 4vw, 3.2rem)', margin: 0, lineHeight: 1 }}>
                Hablemos de tu próximo proyecto.
              </h2>
            </div>
            <a
              href="mailto:hola@kanral.com"
              className="aa-btn"
              style={{ background: '#ffffff', color: '#0b1026', borderColor: '#ffffff' }}
            >
              <Mail size={16} /> hola@kanral.com
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
