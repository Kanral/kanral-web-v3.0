import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { INDUSTRIES, type IndustryData } from '../data/industries';

const IMPLEMENTATION_PHASES = [
  { code: '01', title: 'Inmersión en tu operación', desc: 'Mapeamos tus sistemas actuales (ERP, POS, CRM), calidad de datos y cuellos de botella reales.' },
  { code: '02', title: 'Quick wins en 30 días', desc: 'Desplegamos un primer flujo funcional con impacto medible antes de escalar al resto del área.' },
  { code: '03', title: 'Modelos y agentes a medida', desc: 'Entrenamos e integramos modelos predictivos o agentes IA conectados a tu infraestructura.' },
  { code: '04', title: 'Capacitación y autonomía', desc: 'Documentamos, capacitamos a tu equipo y dejamos tableros de monitoreo para operar sin fricción.' },
];

export default function IndustryPageApp({ industry }: { industry: IndustryData }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('11-50 personas');
  const [roleLevel, setRoleLevel] = useState('Gerente / Head');
  const [processNote, setProcessNote] = useState('');
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: `¿Cuánto tiempo toma ver resultados en ${industry.name}?`,
      a: 'Nuestros primeros quick wins entran en producción en 3 a 4 semanas, integrados con tus herramientas actuales sin detener tu operación.',
    },
    {
      q: '¿Necesito tener toda mi data perfecta antes de empezar?',
      a: 'No. Parte de la fase de inmersión incluye auditar y estructurar los datos mínimos viables para que el modelo o agente funcione desde el día uno.',
    },
    {
      q: '¿Cómo se integra con nuestro ERP, CRM o sistemas internos?',
      a: 'Construimos conectores vía API, webhooks o bases de datos existentes, manteniendo control de accesos y trazabilidad completa.',
    },
  ];

  return (
    <section className="aa-sec aa-pad" style={{ paddingTop: 'clamp(36px, 5cqi, 64px)' }}>
      <div className="aa-in">
        <a href="/#industrias" className="aa-btn aa-btn-ghost" style={{ marginBottom: 28 }}>
          <ArrowLeft size={15} /> Volver a industrias
        </a>

        {/* Hero */}
        <div style={{ marginBottom: 48 }}>
          <div className="aa-label" style={{ color: 'var(--aa-blue)' }}>
            INDUSTRIA #{industry.code} · KANRAL STUDIO
          </div>
          <h1
            style={{
              fontFamily: 'var(--aa-display)',
              fontSize: 'clamp(2.4rem, 5cqi, 4.2rem)',
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              margin: '10px 0 14px',
            }}
          >
            IA y Software para {industry.name}
          </h1>
          <p className="aa-lede" style={{ maxWidth: 740, margin: 0 }}>
            {industry.tagline} {industry.summary}
          </p>
        </div>

        {/* Flujograma Visual */}
        <div
          style={{
            border: '1px solid var(--aa-line)',
            borderRadius: 18,
            padding: 28,
            marginBottom: 48,
            background: 'var(--aa-paper)',
          }}
        >
          <div className="aa-label" style={{ color: 'var(--aa-blue)', marginBottom: 18 }}>
            FLUJOGRAMA DE AUTOMATIZACIÓN EN {industry.name.toUpperCase()}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
            {industry.flowSteps.map((step, idx) => (
              <div
                key={step}
                style={{
                  padding: '18px 16px',
                  borderRadius: 14,
                  border: `1px solid ${idx === 1 ? 'var(--aa-blue)' : 'var(--aa-line)'}`,
                  background: idx === 1 ? 'color-mix(in srgb, var(--aa-blue) 12%, var(--aa-paper))' : 'transparent',
                }}
              >
                <div className="aa-label" style={{ color: 'var(--aa-blue)', marginBottom: 6 }}>
                  PASO 0{idx + 1}
                </div>
                <div style={{ fontFamily: 'var(--aa-display)', fontWeight: 700, fontSize: '1.05rem' }}>{step}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Casos Concretos */}
        <div style={{ marginBottom: 56 }}>
          <div className="aa-label" style={{ color: 'var(--aa-blue)', marginBottom: 16 }}>
            SOLUCIONES Y CASOS CONCRETOS
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
            {industry.cases.map((c) => (
              <div
                key={c.title}
                style={{
                  border: '1px solid var(--aa-line)',
                  borderRadius: 18,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div>
                  <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.25rem', margin: '0 0 10px' }}>{c.title}</h3>
                  <p style={{ margin: '0 0 8px', fontSize: '0.9rem', color: 'var(--aa-muted)' }}>
                    <strong>Reto:</strong> {c.problem}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aa-muted)' }}>
                    <strong>Solución:</strong> {c.solution}
                  </p>
                </div>
                <div
                  style={{
                    paddingTop: 12,
                    borderTop: '1px solid var(--aa-line)',
                    fontFamily: 'var(--aa-display)',
                    fontWeight: 800,
                    color: 'var(--aa-blue)',
                    fontSize: '1.05rem',
                  }}
                >
                  {c.impact}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabla: Por dónde se empieza */}
        <div style={{ marginBottom: 56 }}>
          <div className="aa-label" style={{ color: 'var(--aa-blue)', marginBottom: 12 }}>
            POR DÓNDE SE EMPIEZA
          </div>
          <h2 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.75rem', margin: '0 0 18px' }}>
            Qué necesitas tener y cuál es la señal para empezar
          </h2>
          <div style={{ border: '1px solid var(--aa-line)', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.2fr 1.2fr', gap: 12, padding: '14px 18px', borderBottom: '1px solid var(--aa-line)', fontFamily: 'var(--aa-mono)', fontSize: '0.72rem', color: 'var(--aa-blue)' }}>
              <span>SOLUCIÓN</span>
              <span>LO QUE YA TIENES QUE TENER</span>
              <span>SEÑAL DE QUE TE TOCA EMPEZAR</span>
            </div>
            {industry.cases.map((c) => (
              <div key={c.title} style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.2fr 1.2fr', gap: 12, padding: '14px 18px', borderBottom: '1px solid var(--aa-line)', fontSize: '0.9rem' }}>
                <strong style={{ fontFamily: 'var(--aa-display)' }}>{c.title}</strong>
                <span style={{ color: 'var(--aa-muted)' }}>{c.solution}</span>
                <span style={{ color: 'var(--aa-muted)' }}>{c.problem}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Cómo lo implementamos */}
        <div style={{ marginBottom: 56 }}>
          <div className="aa-label" style={{ color: 'var(--aa-blue)', marginBottom: 16 }}>
            CÓMO LO IMPLEMENTAMOS EN TU OPERACIÓN
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {IMPLEMENTATION_PHASES.map((p) => (
              <div key={p.code} style={{ border: '1px solid var(--aa-line)', borderRadius: 16, padding: 22 }}>
                <div style={{ fontFamily: 'var(--aa-display)', fontSize: '1.6rem', fontWeight: 800, color: 'var(--aa-blue)', marginBottom: 8 }}>
                  #{p.code}
                </div>
                <h3 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.15rem', margin: '0 0 8px' }}>{p.title}</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aa-muted)', lineHeight: 1.5 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div style={{ marginBottom: 56 }}>
          <div className="aa-label" style={{ color: 'var(--aa-blue)', marginBottom: 16 }}>
            PREGUNTAS FRECUENTES
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {faqs.map((item, idx) => (
              <div key={item.q} style={{ border: '1px solid var(--aa-line)', borderRadius: 14, overflow: 'hidden' }}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    background: 'transparent',
                    border: 'none',
                    color: 'inherit',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    fontFamily: 'var(--aa-display)',
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    textAlign: 'left',
                  }}
                >
                  {item.q}
                  <ChevronDown size={18} style={{ transform: openFaq === idx ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>
                {openFaq === idx && (
                  <div style={{ padding: '0 20px 18px', color: 'var(--aa-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Formulario B2B Completo */}
        <div
          style={{
            border: '1px solid var(--aa-blue)',
            borderRadius: 18,
            padding: 32,
            maxWidth: 760,
          }}
        >
          <div className="aa-label" style={{ color: 'var(--aa-blue)' }}>DIAGNÓSTICO PARA {industry.name.toUpperCase()}</div>
          <h2 style={{ fontFamily: 'var(--aa-display)', fontSize: '1.85rem', margin: '8px 0 8px' }}>
            Cuéntame el proceso que quieres resolver
          </h2>
          <p style={{ margin: '0 0 22px', color: 'var(--aa-muted)', fontSize: '0.95rem' }}>
            Completa tus datos y te respondemos con un plan concreto para tu operación en {industry.name}.
          </p>

          {sent ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#1fe3c0', fontWeight: 700, fontSize: '1.08rem' }}>
              <CheckCircle2 size={22} /> ¡Gracias, {name}! Recibimos tu solicitud para {company}. Te contactaremos a {email}.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}
            >
              <input type="text" required placeholder="Nombre completo *" value={name} onChange={(e) => setName(e.target.value)} className="aa-field" />
              <input type="email" required placeholder="Correo corporativo *" value={email} onChange={(e) => setEmail(e.target.value)} className="aa-field" />
              <input type="text" required placeholder="Empresa *" value={company} onChange={(e) => setCompany(e.target.value)} className="aa-field" />
              <select value={teamSize} onChange={(e) => setTeamSize(e.target.value)} className="aa-field" style={{ background: 'var(--aa-paper)', color: 'var(--aa-ink)' }}>
                <option value="1-10 personas">1-10 personas</option>
                <option value="11-50 personas">11-50 personas</option>
                <option value="51-200 personas">51-200 personas</option>
                <option value="200+ personas">200+ personas</option>
              </select>
              <select value={roleLevel} onChange={(e) => setRoleLevel(e.target.value)} className="aa-field" style={{ background: 'var(--aa-paper)', color: 'var(--aa-ink)' }}>
                <option value="Director / C-Level">Director / C-Level</option>
                <option value="Gerente / Head">Gerente / Head</option>
                <option value="Jefatura / Líder">Jefatura / Líder</option>
                <option value="Otro">Otro</option>
              </select>
              <textarea
                rows={3}
                placeholder={`¿Qué proceso de ${industry.name} quieres automatizar o predecir?`}
                value={processNote}
                onChange={(e) => setProcessNote(e.target.value)}
                className="aa-field"
                style={{ gridColumn: '1 / -1' }}
              />
              <button type="submit" className="aa-btn aa-btn-primary" style={{ justifySelf: 'start' }}>
                Solicitar diagnóstico <ArrowRight size={15} />
              </button>
            </form>
          )}
        </div>

        {/* Otras industrias */}
        <div style={{ marginTop: 56, paddingTop: 36, borderTop: '1px solid var(--aa-line)' }}>
          <div className="aa-label" style={{ color: 'var(--aa-blue)', marginBottom: 14 }}>
            OTRAS INDUSTRIAS DONDE IMPLEMENTAMOS IA
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
            {INDUSTRIES.filter((i) => i.slug !== industry.slug).slice(0, 4).map((other) => (
              <a
                key={other.slug}
                href={`/industrias/${other.slug}`}
                style={{
                  border: '1px solid var(--aa-line)',
                  borderRadius: 14,
                  padding: 16,
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <span className="aa-label" style={{ color: 'var(--aa-blue)' }}>#{other.code}</span>
                <strong style={{ fontFamily: 'var(--aa-display)', fontSize: '1.05rem' }}>{other.name}</strong>
                <span style={{ fontSize: '0.82rem', color: 'var(--aa-muted)' }}>{other.tagline}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
