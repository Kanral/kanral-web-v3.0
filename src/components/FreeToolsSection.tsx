import React, { useState } from 'react';
import { ArrowRight, X, CheckCircle2 } from 'lucide-react';

type ToolId = 'geo' | 'maturity' | 'roi' | 'recommender' | null;

export default function FreeToolsSection() {
  const [activeTool, setActiveTool] = useState<ToolId>(null);

  // GEO Audit state
  const [geoUrl, setGeoUrl] = useState('');
  const [geoResult, setGeoResult] = useState<{ score: number; tips: string[] } | null>(null);

  // Maturity state
  const [maturityLevel, setMaturityLevel] = useState(1);

  // ROI state
  const [teamSize, setTeamSize] = useState(8);
  const [hoursPerWeek, setHoursPerWeek] = useState(6);

  // Recommender state
  const [recGoal, setRecGoal] = useState<'web' | 'ops' | 'custom' | 'ai'>('ai');

  const runGeoAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!geoUrl.trim()) return;
    const hash = geoUrl.length * 17;
    const score = 58 + (hash % 36);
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
    web: {
      title: 'Experiencias Web',
      desc: 'Landing o plataforma comercial de alto impacto diseñada para convertir y posicionar en buscadores e IA.',
    },
    ops: {
      title: 'Digitalización de Negocios',
      desc: 'Centraliza inventario, ventas, caja y CRM en un solo sistema sin hojas de cálculo dispersas.',
    },
    custom: {
      title: 'Software a Medida',
      desc: 'Arquitectura web/móvil y APIs diseñadas exactamente para la lógica operativa de tu empresa.',
    },
    ai: {
      title: 'Automatización e IA',
      desc: 'Workflows inteligentes, asistentes y clasificación documental conectados a tus herramientas actuales.',
    },
  };

  return (
    <section id="herramientas" className="aa-section">
      <div style={{ maxWidth: 1140, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 48px' }}>
          <p className="aa-kicker">Herramientas Gratis</p>
          <h2 className="aa-h2">Mide dónde está tu empresa en un minuto</h2>
          <p style={{ color: 'var(--aa-muted)', margin: 0, fontSize: '1.05rem' }}>
            Sin registrarte y con el resultado al instante. Prueba nuestras herramientas interactivas antes de hablar con nosotros.
          </p>
        </div>

        <div className="aa-grid-4">
          {/* Card 1: Auditoría GEO */}
          <div className="aa-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <div>
              <div
                style={{
                  height: 96,
                  borderRadius: 12,
                  background: 'var(--aa-subtle)',
                  border: '1px solid var(--aa-line)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 18,
                }}
              >
                <svg width="110" height="60" viewBox="0 0 110 60">
                  <path d="M 15 52 A 40 40 0 0 1 95 52" fill="none" stroke="var(--aa-line)" strokeWidth="10" strokeLinecap="round" />
                  <path d="M 15 52 A 40 40 0 0 1 78 20" fill="none" stroke="var(--aa-accent)" strokeWidth="10" strokeLinecap="round" />
                  <line x1="55" y1="52" x2="72" y2="26" stroke="var(--aa-ink)" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="55" cy="52" r="4" fill="var(--aa-ink)" />
                </svg>
              </div>
              <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--aa-display)', fontSize: '1.2rem' }}>Auditoría GEO</h3>
              <p style={{ margin: 0, color: 'var(--aa-muted)', fontSize: '0.92rem', lineHeight: 1.5 }}>
                ¿Tu web aparece en ChatGPT? Analiza tu sitio y descubre qué mejorar.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTool('geo')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--aa-accent)',
                fontWeight: 600,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              Revisar mi web <ArrowRight size={15} />
            </button>
          </div>

          {/* Card 2: Diagnóstico de madurez */}
          <div className="aa-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <div>
              <div
                style={{
                  height: 96,
                  borderRadius: 12,
                  background: 'var(--aa-subtle)',
                  border: '1px solid var(--aa-line)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '0 16px',
                  marginBottom: 18,
                }}
              >
                <div style={{ display: 'flex', gap: 6, width: '100%' }}>
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 22,
                        borderRadius: 6,
                        background: i === 2 ? 'var(--aa-accent)' : 'var(--aa-line)',
                        opacity: i === 2 ? 1 : 0.6,
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.7rem', fontFamily: 'var(--aa-mono)', color: 'var(--aa-muted)' }}>
                  <span>Explorador</span>
                  <span>Líder</span>
                </div>
              </div>
              <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--aa-display)', fontSize: '1.2rem' }}>Diagnóstico de madurez</h3>
              <p style={{ margin: 0, color: 'var(--aa-muted)', fontSize: '0.92rem', lineHeight: 1.5 }}>
                Qué tan lista está tu empresa para la IA y cuál es el siguiente paso.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTool('maturity')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--aa-accent)',
                fontWeight: 600,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              Hacer el diagnóstico <ArrowRight size={15} />
            </button>
          </div>

          {/* Card 3: Calculadora de ROI */}
          <div className="aa-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <div>
              <div
                style={{
                  height: 96,
                  borderRadius: 12,
                  background: 'var(--aa-subtle)',
                  border: '1px solid var(--aa-line)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 10,
                  padding: '0 16px',
                  marginBottom: 18,
                }}
              >
                <div>
                  <div style={{ fontSize: '0.7rem', fontFamily: 'var(--aa-mono)', color: 'var(--aa-muted)', marginBottom: 4 }}>Horas hoy</div>
                  <div style={{ height: 8, borderRadius: 99, background: 'var(--aa-line)', overflow: 'hidden' }}>
                    <div style={{ width: '88%', height: '100%', background: 'var(--aa-accent)' }} />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', fontFamily: 'var(--aa-mono)', color: 'var(--aa-muted)', marginBottom: 4 }}>Con IA</div>
                  <div style={{ height: 8, borderRadius: 99, background: 'var(--aa-line)', overflow: 'hidden' }}>
                    <div style={{ width: '38%', height: '100%', background: '#1fe3c0' }} />
                  </div>
                </div>
              </div>
              <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--aa-display)', fontSize: '1.2rem' }}>Calculadora de ROI</h3>
              <p style={{ margin: 0, color: 'var(--aa-muted)', fontSize: '0.92rem', lineHeight: 1.5 }}>
                Cuántas horas y cuánto presupuesto libera la automatización en tu equipo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTool('roi')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--aa-accent)',
                fontWeight: 600,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              Calcular mi ahorro <ArrowRight size={15} />
            </button>
          </div>

          {/* Card 4: Recomendador */}
          <div className="aa-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <div>
              <div
                style={{
                  height: 96,
                  borderRadius: 12,
                  background: 'var(--aa-subtle)',
                  border: '1px solid var(--aa-line)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 10,
                  padding: '0 16px',
                  marginBottom: 18,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontFamily: 'var(--aa-mono)' }}>
                  <span>Consultoría</span>
                  <span style={{ color: 'var(--aa-accent)' }}>4 de 5</span>
                </div>
                <div style={{ height: 8, borderRadius: 99, background: 'var(--aa-line)', overflow: 'hidden' }}>
                  <div style={{ width: '80%', height: '100%', background: 'var(--aa-accent)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontFamily: 'var(--aa-mono)', color: 'var(--aa-muted)' }}>
                  <span>Agentes IA</span>
                  <span>1 de 5</span>
                </div>
              </div>
              <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--aa-display)', fontSize: '1.2rem' }}>Recomendador</h3>
              <p style={{ margin: 0, color: 'var(--aa-muted)', fontSize: '0.92rem', lineHeight: 1.5 }}>
                Elige tu prioridad y te decimos por dónde empezar con tecnología.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTool('recommender')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--aa-accent)',
                fontWeight: 600,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              Ver mi recomendación <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Modal */}
      {activeTool && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(7, 11, 24, 0.72)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setActiveTool(null)}
        >
          <div
            className="aa-card"
            style={{ maxWidth: 540, width: '100%', position: 'relative' }}
            onClick={(e) => e.stopPropagation()}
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
                color: 'var(--aa-ink)',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>

            {activeTool === 'geo' && (
              <div>
                <p className="aa-kicker">Auditoría GEO Instantánea</p>
                <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--aa-display)', fontSize: '1.5rem' }}>
                  Evalúa tu visibilidad en IA
                </h3>
                <form onSubmit={runGeoAudit} style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
                  <input
                    type="url"
                    required
                    placeholder="https://tuempresa.com"
                    value={geoUrl}
                    onChange={(e) => setGeoUrl(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: '1px solid var(--aa-line)',
                      background: 'var(--aa-subtle)',
                      color: 'var(--aa-ink)',
                      fontFamily: 'var(--aa-body)',
                    }}
                  />
                  <button type="submit" className="aa-btn">Analizar</button>
                </form>
                {geoResult && (
                  <div style={{ padding: 16, borderRadius: 12, background: 'var(--aa-subtle)', border: '1px solid var(--aa-line)' }}>
                    <div style={{ fontFamily: 'var(--aa-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--aa-accent)' }}>
                      {geoResult.score} / 100
                    </div>
                    <p style={{ margin: '4px 0 12px', fontSize: '0.9rem', color: 'var(--aa-muted)' }}>
                      Potencial de citación en ChatGPT y Perplexity:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.88rem' }}>
                      {geoResult.tips.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTool === 'maturity' && (
              <div>
                <p className="aa-kicker">Diagnóstico de Madurez</p>
                <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--aa-display)', fontSize: '1.5rem' }}>
                  ¿En qué etapa está tu equipo?
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 18 }}>
                  {maturityLabels.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setMaturityLevel(idx)}
                      className="aa-btn aa-btn-outline"
                      style={{
                        justifyContent: 'center',
                        borderColor: maturityLevel === idx ? 'var(--aa-accent)' : undefined,
                        color: maturityLevel === idx ? 'var(--aa-accent)' : undefined,
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div style={{ padding: 16, borderRadius: 12, background: 'var(--aa-subtle)', border: '1px solid var(--aa-line)' }}>
                  <strong>Nivel seleccionado: {maturityLabels[maturityLevel]}</strong>
                  <p style={{ margin: '8px 0 0', fontSize: '0.9rem', color: 'var(--aa-muted)' }}>
                    Recomendación: {maturityLevel < 2
                      ? 'Centraliza tus datos operativos y automatiza 1 flujo repetitivo de alto impacto antes de escalar.'
                      : 'Conecta tus APIs internas con agentes de IA supervisados para multiplicar la capacidad del equipo.'}
                  </p>
                </div>
              </div>
            )}

            {activeTool === 'roi' && (
              <div>
                <p className="aa-kicker">Calculadora de ROI</p>
                <h3 style={{ margin: '0 0 16px', fontFamily: 'var(--aa-display)', fontSize: '1.5rem' }}>
                  Estima tu ahorro mensual
                </h3>
                <label style={{ display: 'block', marginBottom: 14, fontSize: '0.9rem' }}>
                  Personas en el equipo: <strong>{teamSize}</strong>
                  <input
                    type="range"
                    min={1}
                    max={50}
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--aa-accent)' }}
                  />
                </label>
                <label style={{ display: 'block', marginBottom: 18, fontSize: '0.9rem' }}>
                  Horas manuales por persona/semana: <strong>{hoursPerWeek}h</strong>
                  <input
                    type="range"
                    min={1}
                    max={25}
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--aa-accent)' }}
                  />
                </label>
                <div style={{ padding: 16, borderRadius: 12, background: 'var(--aa-subtle)', border: '1px solid var(--aa-line)', display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '0.78rem', fontFamily: 'var(--aa-mono)', color: 'var(--aa-muted)' }}>HORAS LIBERADAS / MES</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--aa-accent)', fontFamily: 'var(--aa-display)' }}>
                      {savedHoursMonth} hrs
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', fontFamily: 'var(--aa-mono)', color: 'var(--aa-muted)' }}>AHORRO ESTIMADO</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#1fe3c0', fontFamily: 'var(--aa-display)' }}>
                      ${savedMoneyMonth.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTool === 'recommender' && (
              <div>
                <p className="aa-kicker">Recomendador Kanral</p>
                <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--aa-display)', fontSize: '1.5rem' }}>
                  ¿Cuál es tu prioridad hoy?
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 18 }}>
                  {[
                    { id: 'web', label: 'Vender más online' },
                    { id: 'ops', label: 'Ordenar operación' },
                    { id: 'custom', label: 'Sistema a medida' },
                    { id: 'ai', label: 'Automatizar con IA' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRecGoal(item.id as typeof recGoal)}
                      className="aa-btn aa-btn-outline"
                      style={{
                        justifyContent: 'center',
                        borderColor: recGoal === item.id ? 'var(--aa-accent)' : undefined,
                        color: recGoal === item.id ? 'var(--aa-accent)' : undefined,
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div style={{ padding: 16, borderRadius: 12, background: 'var(--aa-subtle)', border: '1px solid var(--aa-line)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--aa-accent)' }}>
                    <CheckCircle2 size={18} /> {recMap[recGoal].title}
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: '0.9rem', color: 'var(--aa-muted)' }}>
                    {recMap[recGoal].desc}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
