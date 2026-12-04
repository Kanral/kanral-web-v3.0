export interface IndustryCase {
  title: string;
  problem: string;
  solution: string;
  impact: string;
}

export interface IndustryData {
  slug: string;
  code: string;
  name: string;
  tagline: string;
  summary: string;
  flowSteps: [string, string, string, string];
  cases: IndustryCase[];
}

export const INDUSTRIES: IndustryData[] = [
  {
    slug: 'ia-banca-finanzas',
    code: '01',
    name: 'Banca y finanzas',
    tagline: 'Scoring de riesgo, detección de fraude y automatización del cierre.',
    summary: 'Reducimos tiempos de evaluación crediticia y conciliación contable mediante modelos predictivos y agentes documentales auditables.',
    flowSteps: ['Core bancario & ERP', 'Scoring & Detección IA', 'Validación automática', 'Aprobación / Alerta'],
    cases: [
      { title: 'Scoring de riesgo crediticio', problem: 'Evaluación manual lenta con alta tasa de falsos rechazos.', solution: 'Modelo ML sobre historial transaccional y comportamiento.', impact: '-65% tiempo de aprobación' },
      { title: 'Detección de fraude en tiempo real', problem: 'Reglas estáticas que no detectan patrones nuevos.', solution: 'Detección de anomalías en milisegundos por transacción.', impact: '-42% pérdidas por fraude' },
      { title: 'Automatización de cierre contable', problem: 'Cruce manual de miles de comprobantes y extractos.', solution: 'Extracción OCR + conciliación automática en ERP.', impact: 'Cierre en 1 día vs 5 días' },
    ],
  },
  {
    slug: 'ia-mineria',
    code: '02',
    name: 'Minería',
    tagline: 'Mantenimiento predictivo, seguridad operativa y optimización de planta.',
    summary: 'Conectamos telemetría de equipos y sensores de planta para anticipar fallas críticas y reducir paradas no programadas.',
    flowSteps: ['Sensores & Telemetría', 'Predicción de fallas IA', 'Alerta temprana', 'Orden de mantenimiento'],
    cases: [
      { title: 'Mantenimiento predictivo de flota', problem: 'Paradas imprevistas de camiones y chancadoras.', solution: 'Análisis de vibración, temperatura y aceite con ML.', impact: '-30% paradas no planificadas' },
      { title: 'Seguridad operativa con visión', problem: 'Riesgos en zonas ciegas y falta de EPP.', solution: 'Detección automática en cámaras de faena en tiempo real.', impact: '+90% cumplimiento EPP' },
      { title: 'Optimización de consumo energético', problem: 'Picos de demanda eléctrica en molienda.', solution: 'Ajuste dinámico de carga según dureza de mineral.', impact: '-12% costo energético' },
    ],
  },
  {
    slug: 'ia-retail',
    code: '03',
    name: 'Retail y ecommerce',
    tagline: 'Predicción de demanda, pricing dinámico y personalización.',
    summary: 'Aumentamos la rotación de inventario y el ticket promedio conectando tu catálogo, historial de ventas y comportamiento web.',
    flowSteps: ['POS & E-commerce', 'Forecast & Pricing IA', 'Recomendación 1:1', 'Más conversión'],
    cases: [
      { title: 'Predicción de demanda por SKU', problem: 'Sobrestock en unas tiendas y quiebre en otras.', solution: 'Forecast semanal por tienda, talla y estacionalidad.', impact: '-24% capital inmovilizado' },
      { title: 'Pricing dinámico', problem: 'Márgenes perdidos por descuentos genéricos.', solution: 'Elasticidad de precio automática por categoría.', impact: '+8% margen bruto' },
      { title: 'Asistente de compra conversacional', problem: 'Clientes abandonan por no encontrar el producto exacto.', solution: 'Buscador semántico y recomendador en WhatsApp/Web.', impact: '+22% tasa de conversión' },
    ],
  },
  {
    slug: 'ia-logistica',
    code: '04',
    name: 'Logística y supply chain',
    tagline: 'Rutas, inventario y predicción de quiebres de stock.',
    summary: 'Optimizamos la última milla y la planificación de almacenes para entregar a tiempo con menor costo por kilómetro.',
    flowSteps: ['Pedidos & GPS', 'Ruteo & Stock IA', 'Despacho óptimo', 'Entrega a tiempo'],
    cases: [
      { title: 'Ruteo dinámico de última milla', problem: 'Rutas fijas ineficientes ante tráfico y ventanas horarias.', solution: 'Algoritmo de optimización en tiempo real por flota.', impact: '-18% costo de combustible' },
      { title: 'Predicción de quiebres de stock', problem: 'Reposición reactiva cuando ya se perdió la venta.', solution: 'Alertas tempranas de reposición por centro de distribución.', impact: '+96% nivel de servicio' },
      { title: 'Automatización de guías y POD', problem: 'Digitación manual de guías de remisión.', solution: 'Lectura automática y sincronización con WMS/TMS.', impact: '-80% errores de digitación' },
    ],
  },
  {
    slug: 'ia-consumo-masivo',
    code: '05',
    name: 'Consumo masivo',
    tagline: 'Forecast, ejecución en punto de venta y análisis de trade.',
    summary: 'Visibilidad real de lo que pasa en góndola y distribuidores para maximizar la efectividad de cada promoción.',
    flowSteps: ['Sell-out & Fotos PDV', 'Visión & Forecast IA', 'Alertas de ejecución', 'Mayor rotación'],
    cases: [
      { title: 'Auditoría de góndola con fotos', problem: 'Mercaderistas reportan manualmente en Excel.', solution: 'Reconocimiento de marca, precio y quiebre desde foto.', impact: '10x velocidad de auditoría' },
      { title: 'ROI de promociones Trade', problem: 'No se sabe qué descuento realmente generó volumen incremental.', solution: 'Modelado de elasticidad y canibalización por canal.', impact: '+15% retorno en trade' },
      { title: 'Forecast colaborativo', problem: 'Desconexión entre ventas, trade y producción.', solution: 'Modelo único de demanda ajustado semanalmente.', impact: '+19% precisión de forecast' },
    ],
  },
  {
    slug: 'ia-telecomunicaciones',
    code: '06',
    name: 'Telecomunicaciones',
    tagline: 'Reducción de churn, atención automatizada y análisis de red.',
    summary: 'Anticipamos la fuga de clientes y resolvemos el 70% de consultas técnicas en segundos sin saturar el call center.',
    flowSteps: ['Tickets & Uso de red', 'Modelo Churn & Agente', 'Retención proactiva', 'Menor fuga'],
    cases: [
      { title: 'Predicción temprana de Churn', problem: 'Se actúa cuando el cliente ya pidió la baja.', solution: 'Score semanal de riesgo de fuga con oferta sugerida.', impact: '-22% tasa de cancelación' },
      { title: 'Agente técnico en WhatsApp', problem: 'Largas colas por consultas de facturación o reinicio.', solution: 'Agente conectado a OSS/BSS que resuelve y escala.', impact: '-60% llamadas al call center' },
      { title: 'Detección de anomalías en red', problem: 'Degradación detectada recién tras reclamos masivos.', solution: 'Monitoreo predictivo de nodos y latencia.', impact: '-40% tiempo de resolución' },
    ],
  },
  {
    slug: 'ia-salud',
    code: '07',
    name: 'Salud',
    tagline: 'Gestión de citas, historia clínica y apoyo al diagnóstico.',
    summary: 'Liberamos tiempo médico y administrativo automatizando agendamiento, recordatorios y resumen estructurado de historias.',
    flowSteps: ['Paciente & Agenda', 'Triaje & Resumen IA', 'Historia estructurada', 'Atención ágil'],
    cases: [
      { title: 'Reducción de inasistencia a citas', problem: '25% de pacientes no asiste sin avisar.', solution: 'Confirmación y reprogramación automática por WhatsApp.', impact: '-45% ausentismo' },
      { title: 'Resumen clínico automatizado', problem: 'Médicos pasan más tiempo escribiendo que mirando al paciente.', solution: 'Transcripción y estructuración automática en historia clínica.', impact: '+40% tiempo con paciente' },
      { title: 'Triaje y orientación inicial', problem: 'Saturación de recepción con dudas administrativas.', solution: 'Asistente 24/7 para preparación de exámenes y cobertura.', impact: 'Atención inmediata 24/7' },
    ],
  },
  {
    slug: 'ia-energia',
    code: '08',
    name: 'Energía',
    tagline: 'Predicción de demanda, mantenimiento y operaciones distribuidas.',
    summary: 'Modelamos generación y consumo en tiempo real para operar redes y activos distribuidos con máxima confiabilidad.',
    flowSteps: ['Medidores & Clima', 'Predicción de carga IA', 'Balanceo óptimo', 'Eficiencia de red'],
    cases: [
      { title: 'Predicción de demanda eléctrica', problem: 'Desvíos costosos entre energía comprada y consumida.', solution: 'Forecast horario integrando clima y calendario industrial.', impact: '-15% desvíos de despacho' },
      { title: 'Mantenimiento de activos remotos', problem: 'Inspecciones manuales costosas en subestaciones.', solution: 'Análisis térmico y predictivo de transformadores.', impact: '-28% costo de O&M' },
      { title: 'Detección de pérdidas no técnicas', problem: 'Pérdidas comerciales difíciles de localizar.', solution: 'Clustering de patrones anómalos de consumo.', impact: '+3x efectividad en campo' },
    ],
  },
];
