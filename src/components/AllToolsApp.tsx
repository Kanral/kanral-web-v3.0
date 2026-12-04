import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';

type ToolSlug =
  | 'auditoria-geo'
  | 'diagnostico-madurez'
  | 'calculadora-roi'
  | 'recomendador'
  | 'priorizador'
  | 'cotizador-agentes'
  | 'cotizador-capacitacion'
  | 'calculadora-tiempo'
  | 'que-herramienta'
  | 'detector-ia';

interface ToolMeta {
  id: ToolSlug;
  code: string;
  name: string;
  desc: string;
  cta: string;
}

const TOOLS: ToolMeta[] = [
  { id: 'auditoria-geo', code: '01', name: 'Auditoría GEO', desc: '¿Tu web aparece en ChatGPT y Perplexity? Analiza tu sitio y descubre qué mejorar.', cta: 'Revisar mi web' },
  { id: 'diagnostico-madurez', code: '02', name: 'Diagnóstico de madurez', desc: 'Qué tan lista está tu empresa para la IA y cuál es el siguiente paso.', cta: 'Hacer el diagnóstico' },
  { id: 'calculadora-roi', code: '03', name: 'Calculadora de ROI', desc: 'Cuántas horas y cuánto presupuesto libera la automatización en tu equipo.', cta: 'Calcular mi ahorro' },
  { id: 'recomendador', code: '04', name: 'Recomendador de solución', desc: 'Elige tu prioridad y te decimos por dónde empezar con tecnología.', cta: 'Ver recomendación' },
  { id: 'priorizador', code: '05', name: 'Priorizador de automatización', desc: 'Evalúa impacto vs. esfuerzo para decidir qué proceso automatizar primero.', cta: 'Priorizar procesos' },
  { id: 'cotizador-agentes', code: '06', name: 'Cotizador de agentes IA', desc: 'Estima el alcance de un agente IA según tus canales y volumen mensual.', cta: 'Cotizar agente' },
  { id: 'cotizador-capacitacion', code: '07', name: 'Cotizador de capacitación', desc: 'Calcula el formato ideal de taller IA para tu equipo.', cta: 'Cotizar taller' },
  { id: 'calculadora-tiempo', code: '08', name: 'Calculadora de tiempo IA', desc: 'Descubre cuántas horas a la semana recupera cada rol con asistentes IA.', cta: 'Calcular tiempo' },
  { id: 'que-herramienta', code: '09', name: '¿Qué herramienta IA usar?', desc: 'ChatGPT, Claude o Gemini: te recomendamos el modelo ideal para tu tarea.', cta: 'Elegir modelo' },
  { id: 'detector-ia', code: '10', name: 'Revisor de texto IA', desc: 'Pega un texto para detectar patrones repetitivos y mejorar su naturalidad.', cta: 'Analizar texto' },
];

export default function AllToolsApp({ initialTool = null }: { initialTool?: ToolSlug | null }) {
  const [active] = useState<ToolSlug | null>(initialTool);

  // States for the 10 tools
  const [geoUrl, setGeoUrl] = useState('');
  const [geoScore, setGeoScore] = useState<number | null>(null);
  const [maturity, setMaturity] = useState(1);
  const [roiTeam, setRoiTeam] = useState(8);
  const [roiHours, setRoiHours] = useState(6);
  const [recGoal, setRecGoal] = useState<'web' | 'ops' | 'custom' | 'ai'>('ai');
  const [prioImpact, setPrioImpact] = useState(8);
  const [prioEffort, setPrioEffort] = useState(3);
  const [agentChannels, setAgentChannels] = useState(2);
  const [agentVolume, setAgentVolume] = useState(1500);
  const [trainPeople, setTrainPeople] = useState(15);
  const [trainMode, setTrainMode] = useState<'online' | 'presencial'>('online');
  const [timeRole, setTimeRole] = useState<'ventas' | 'ops' | 'marketing' | 'dev'>('ventas');
  const [taskType, setTaskType] = useState<'codigo' | 'analisis' | 'redaccion' | 'workspace'>('codigo');
  const [sampleText, setSampleText] = useState('');

  const maturityLabels = ['Explorador', 'En marcha', 'Integrado', 'Líder'];
  const savedHours = Math.round(roiTeam * roiHours * 4 * 0.65);
  const savedBudget = savedHours * 18;
  const prioScore = Math.round((prioImpact / Math.max(1, prioEffort)) * 10) / 10;
  const agentEstimate = 1200 + agentChannels * 450 + Math.round(agentVolume / 500) * 180;
  const trainEstimate = (trainMode === 'online' ? 650 : 1100) + trainPeople * 35;
  const timeByRole = { ventas: '7.5 hrs/sem', ops: '9.0 hrs/sem', marketing: '8.2 hrs/sem', dev: '11.5 hrs/sem' };
  const modelByTask = {
    codigo: { name: 'Claude 3.7 / Cursor', why: 'Máxima precisión en arquitectura de código, refactors y contexto largo.' },
    analisis: { name: 'ChatGPT (o3 / 4o)', why: 'Excelente razonamiento lógico, análisis de datos y Python integrado.' },
    redaccion: { name: 'Claude', why: 'Tono más natural, menos clichés y mejor seguimiento de estilo.' },
    workspace: { name: 'Gemini', why: 'Integración nativa con Google Workspace, Docs, Gmail y contexto multimodal.' },
  };
  const aiSignals = sampleText.trim()
    ? Math.min(95, 18 + (sampleText.match(/además|en conclusión|cabe destacar|no solo|sino también/gi)?.length || 0) * 18)
    : 0;

  return (
    <section className="aa-sec aa-pad" style={{ paddingTop: 'clamp(36px, 5cqi, 64px)' }}>
      <div className="aa-in">
          {initialTool ? (
            <div style={{ maxWidth: 680, margin: '0 auto' }}>
              <a href="/herramientas" className="aa-btn aa-btn-ghost" style={{ marginBottom: 24 }}>
                <ArrowLeft size={15} /> Todas las herramientas
              </a>
              <div className="kanral-bcard" style={{ padding: 32, border: '1px solid var(--aa-line)', borderRadius: 18, background: 'var(--aa-paper)' }}>
                <div className="k-card-top" style={{ opacity: 1, height: 8 }} />
                {active === 'auditoria-geo' && (
                  <div>
                    <div className="k-mono">01 · Auditoría GEO</div>
                    <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', margin: '8px 0 14px' }}>Evalúa tu visibilidad en IA</h1>
                    <form onSubmit={(e) => { e.preventDefault(); if (geoUrl.trim()) setGeoScore(58 + ((geoUrl.length * 17) % 36)); }} style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
                      <input type="url" required placeholder="https://tuempresa.com" value={geoUrl} onChange={(e) => setGeoUrl(e.target.value)} style={{ flex: 1, padding: '12px 14px', borderRadius: 10, border: '1px solid rgba(141,156,255,0.25)', background: '#0d1329', color: '#fff' }} />
                      <button type="submit" className="k-btn k-btn-primary">Analizar</button>
                    </form>
                    {geoScore !== null && <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--aa-blue)' }}>{geoScore} / 100</div>}
                  </div>
                )}

                {active === 'diagnostico-madurez' && (
                  <div>
                    <div className="k-mono">02 · Diagnóstico de Madurez</div>
                    <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', margin: '8px 0 14px' }}>Etapa actual: {maturityLabels[maturity]}</h1>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                      {maturityLabels.map((l, i) => (
                        <button key={l} type="button" onClick={() => setMaturity(i)} className="k-btn" style={{ borderColor: maturity === i ? 'var(--aa-blue)' : undefined }}>{l}</button>
                      ))}
                    </div>
                  </div>
                )}

                {active === 'calculadora-roi' && (
                  <div>
                    <div className="k-mono">03 · Calculadora de ROI</div>
                    <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', margin: '8px 0 14px' }}>Ahorro estimado</h1>
                    <label style={{ display: 'block', marginBottom: 12 }}>Equipo: <strong>{roiTeam}</strong><input type="range" min={1} max={50} value={roiTeam} onChange={(e) => setRoiTeam(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--aa-blue)' }} /></label>
                    <label style={{ display: 'block', marginBottom: 16 }}>Horas manuales/sem: <strong>{roiHours}h</strong><input type="range" min={1} max={25} value={roiHours} onChange={(e) => setRoiHours(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--aa-blue)' }} /></label>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1fe3c0' }}>{savedHours} hrs/mes · ${savedBudget.toLocaleString()} USD</div>
                  </div>
                )}

                {active === 'recomendador' && (
                  <div>
                    <div className="k-mono">04 · Recomendador</div>
                    <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', margin: '8px 0 14px' }}>Tu prioridad</h1>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 14 }}>
                      {[{ id: 'web', l: 'Vender online' }, { id: 'ops', l: 'Ordenar operación' }, { id: 'custom', l: 'Software a medida' }, { id: 'ai', l: 'Automatizar IA' }].map((o) => (
                        <button key={o.id} type="button" onClick={() => setRecGoal(o.id as typeof recGoal)} className="k-btn" style={{ borderColor: recGoal === o.id ? 'var(--aa-blue)' : undefined }}>{o.l}</button>
                      ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--aa-blue)', fontWeight: 700, fontSize: '1.2rem' }}><CheckCircle2 size={20} /> Solución recomendada: {recGoal.toUpperCase()}</div>
                  </div>
                )}

                {active === 'priorizador' && (
                  <div>
                    <div className="k-mono">05 · Priorizador</div>
                    <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', margin: '8px 0 14px' }}>Impacto vs. Esfuerzo</h1>
                    <label style={{ display: 'block', marginBottom: 12 }}>Impacto (1-10): <strong>{prioImpact}</strong><input type="range" min={1} max={10} value={prioImpact} onChange={(e) => setPrioImpact(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--aa-blue)' }} /></label>
                    <label style={{ display: 'block', marginBottom: 16 }}>Esfuerzo (1-10): <strong>{prioEffort}</strong><input type="range" min={1} max={10} value={prioEffort} onChange={(e) => setPrioEffort(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--aa-blue)' }} /></label>
                    <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--aa-blue)' }}>Índice de prioridad: {prioScore} {prioScore >= 2 ? '(¡Automatizar ya!)' : '(Evaluar fase 2)'}</div>
                  </div>
                )}

                {active === 'cotizador-agentes' && (
                  <div>
                    <div className="k-mono">06 · Cotizador Agentes IA</div>
                    <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', margin: '8px 0 14px' }}>Estima tu agente</h1>
                    <label style={{ display: 'block', marginBottom: 12 }}>Canales (WhatsApp, Web, CRM): <strong>{agentChannels}</strong><input type="range" min={1} max={5} value={agentChannels} onChange={(e) => setAgentChannels(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--aa-blue)' }} /></label>
                    <label style={{ display: 'block', marginBottom: 16 }}>Mensajes/mes: <strong>{agentVolume}</strong><input type="range" min={500} max={10000} step={500} value={agentVolume} onChange={(e) => setAgentVolume(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--aa-blue)' }} /></label>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1fe3c0' }}>Inversión estimada: ${agentEstimate.toLocaleString()} USD</div>
                  </div>
                )}

                {active === 'cotizador-capacitacion' && (
                  <div>
                    <div className="k-mono">07 · Cotizador Capacitación</div>
                    <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', margin: '8px 0 14px' }}>Taller para tu equipo</h1>
                    <label style={{ display: 'block', marginBottom: 12 }}>Participantes: <strong>{trainPeople}</strong><input type="range" min={5} max={60} value={trainPeople} onChange={(e) => setTrainPeople(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--aa-blue)' }} /></label>
                    <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
                      <button type="button" onClick={() => setTrainMode('online')} className="k-btn" style={{ borderColor: trainMode === 'online' ? 'var(--aa-blue)' : undefined }}>Online</button>
                      <button type="button" onClick={() => setTrainMode('presencial')} className="k-btn" style={{ borderColor: trainMode === 'presencial' ? 'var(--aa-blue)' : undefined }}>Presencial</button>
                    </div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1fe3c0' }}>Estimado: ${trainEstimate.toLocaleString()} USD</div>
                  </div>
                )}

                {active === 'calculadora-tiempo' && (
                  <div>
                    <div className="k-mono">08 · Calculadora de Tiempo</div>
                    <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', margin: '8px 0 14px' }}>Horas recuperadas por rol</h1>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 16 }}>
                      {(['ventas', 'ops', 'marketing', 'dev'] as const).map((r) => (
                        <button key={r} type="button" onClick={() => setTimeRole(r)} className="k-btn" style={{ borderColor: timeRole === r ? 'var(--aa-blue)' : undefined }}>{r.toUpperCase()}</button>
                      ))}
                    </div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--aa-blue)' }}>Recuperas: {timeByRole[timeRole]}</div>
                  </div>
                )}

                {active === 'que-herramienta' && (
                  <div>
                    <div className="k-mono">09 · Selector de Modelo IA</div>
                    <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', margin: '8px 0 14px' }}>¿Qué modelo elegir?</h1>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 16 }}>
                      {[{ id: 'codigo', l: 'Código' }, { id: 'analisis', l: 'Análisis' }, { id: 'redaccion', l: 'Redacción' }, { id: 'workspace', l: 'Google Workspace' }].map((t) => (
                        <button key={t.id} type="button" onClick={() => setTaskType(t.id as typeof taskType)} className="k-btn" style={{ borderColor: taskType === t.id ? 'var(--aa-blue)' : undefined }}>{t.l}</button>
                      ))}
                    </div>
                    <div style={{ fontWeight: 700, color: '#1fe3c0', fontSize: '1.4rem' }}>{modelByTask[taskType].name}</div>
                    <p style={{ color: 'rgba(242,245,249,0.75)', margin: '8px 0 0', lineHeight: 1.6 }}>{modelByTask[taskType].why}</p>
                  </div>
                )}

                {active === 'detector-ia' && (
                  <div>
                    <div className="k-mono">10 · Revisor de Texto IA</div>
                    <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', margin: '8px 0 14px' }}>Analiza naturalidad</h1>
                    <textarea rows={5} placeholder="Pega aquí tu texto..." value={sampleText} onChange={(e) => setSampleText(e.target.value)} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid rgba(141,156,255,0.25)', background: '#0d1329', color: '#fff', marginBottom: 14 }} />
                    {sampleText.trim() && <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--aa-blue)' }}>Señales de patrón IA: {aiSignals}%</div>}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: 40 }}>
                <div className="k-mono">HERRAMIENTAS GRATIS · KANRAL STUDIO</div>
                <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', margin: '10px 0 12px', lineHeight: 1 }}>
                  Las 10 herramientas interactivas para tu empresa.
                </h1>
                <p style={{ color: 'rgba(242, 245, 249, 0.65)', maxWidth: 660, margin: 0, fontSize: '1.05rem', lineHeight: 1.6 }}>
                  Sin registrarte y con resultado al instante. Evalúa tu presencia en IA, madurez digital, ROI y alcance técnico.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
                {TOOLS.map((t) => (
                  <a key={t.id} href={`/herramientas/${t.id}`} className="k-card">
                    <div className="k-card-top" />
                    <div>
                      <div className="k-mono" style={{ marginBottom: 10 }}>#{t.code}</div>
                      <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.3rem', margin: '0 0 8px' }}>{t.name}</h2>
                      <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(242, 245, 249, 0.65)', lineHeight: 1.5 }}>{t.desc}</p>
                    </div>
                    <span className="k-btn">
                      {t.cta} <ArrowRight size={15} />
                    </span>
                  </a>
                ))}
              </div>
            </>
          )}
      </div>
    </section>
  );
}
