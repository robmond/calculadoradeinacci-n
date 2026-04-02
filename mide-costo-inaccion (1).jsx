import { useState } from "react";

// ============================================
// TABLA MAESTRA DE DATOS POR SECTOR
// Fuentes: Banco Central de Chile, CORFO, INE
// ============================================
const SECTOR_DATA = {
  agroalimentario: {
    label: "Agroalimentario",
    icon: "🌾",
    growth: { 2023: 1.2, 2024: 7.4, 2025: 6.3 },
    avgGrowth: 4.97,
    corfoInstruments: [
      { name: "Innova Región", maxAmount: 67500000, cofunding: 70 },
      { name: "Crea y Valida I+D+i", maxAmount: 200000000, cofunding: 60 },
      { name: "Capital Humano Innovación", maxAmount: 40000000, cofunding: 70 },
      { name: "PATI (Absorción Tecnológica)", maxAmount: 25000000, cofunding: 80 },
    ],
    avgFundingPerCompany: 85000000,
    innovationRate: 12.5,
  },
  manufactura: {
    label: "Manufactura",
    icon: "🏭",
    growth: { 2023: 0.5, 2024: 2.7, 2025: 3.1 },
    avgGrowth: 2.1,
    corfoInstruments: [
      { name: "Consolida y Expande", maxAmount: 180000000, cofunding: 50 },
      { name: "Innova Alta Tecnología", maxAmount: 300000000, cofunding: 50 },
      { name: "Capital Humano Innovación", maxAmount: 40000000, cofunding: 70 },
      { name: "Ley I+D (rebaja tributaria)", maxAmount: null, cofunding: 52.55 },
    ],
    avgFundingPerCompany: 120000000,
    innovationRate: 14.2,
  },
  comercio: {
    label: "Comercio / Retail",
    icon: "🛒",
    growth: { 2023: -2.8, 2024: 1.5, 2025: 6.1 },
    avgGrowth: 1.6,
    corfoInstruments: [
      { name: "Innova Región", maxAmount: 67500000, cofunding: 70 },
      { name: "PATI (Absorción Tecnológica)", maxAmount: 25000000, cofunding: 80 },
      { name: "Consolida y Expande", maxAmount: 180000000, cofunding: 50 },
    ],
    avgFundingPerCompany: 55000000,
    innovationRate: 8.3,
  },
  servicios: {
    label: "Servicios profesionales",
    icon: "💼",
    growth: { 2023: 1.8, 2024: 2.6, 2025: 2.6 },
    avgGrowth: 2.33,
    corfoInstruments: [
      { name: "Capital Humano Innovación", maxAmount: 40000000, cofunding: 70 },
      { name: "Crea y Valida I+D+i", maxAmount: 200000000, cofunding: 60 },
      { name: "PATI (Absorción Tecnológica)", maxAmount: 25000000, cofunding: 80 },
    ],
    avgFundingPerCompany: 45000000,
    innovationRate: 11.8,
  },
  tecnologia: {
    label: "Tecnología / Software",
    icon: "💻",
    growth: { 2023: 2.0, 2024: 2.2, 2025: 2.2 },
    avgGrowth: 2.13,
    corfoInstruments: [
      { name: "Innova Alta Tecnología", maxAmount: 300000000, cofunding: 50 },
      { name: "Crea y Valida I+D+i", maxAmount: 200000000, cofunding: 60 },
      { name: "Consolida y Expande", maxAmount: 180000000, cofunding: 50 },
      { name: "Ley I+D (rebaja tributaria)", maxAmount: null, cofunding: 52.55 },
    ],
    avgFundingPerCompany: 95000000,
    innovationRate: 22.1,
  },
  logistica: {
    label: "Logística / Transporte",
    icon: "🚛",
    growth: { 2023: 2.0, 2024: 2.5, 2025: 3.4 },
    avgGrowth: 2.63,
    corfoInstruments: [
      { name: "PATI (Absorción Tecnológica)", maxAmount: 25000000, cofunding: 80 },
      { name: "Capital Humano Innovación", maxAmount: 40000000, cofunding: 70 },
      { name: "Innova Región", maxAmount: 67500000, cofunding: 70 },
    ],
    avgFundingPerCompany: 40000000,
    innovationRate: 9.1,
  },
  construccion: {
    label: "Construcción",
    icon: "🏗️",
    growth: { 2023: -1.5, 2024: 0.8, 2025: 1.2 },
    avgGrowth: 0.17,
    corfoInstruments: [
      { name: "Innova Región", maxAmount: 67500000, cofunding: 70 },
      { name: "PATI (Absorción Tecnológica)", maxAmount: 25000000, cofunding: 80 },
      { name: "Capital Humano Innovación", maxAmount: 40000000, cofunding: 70 },
    ],
    avgFundingPerCompany: 35000000,
    innovationRate: 6.7,
  },
  salud: {
    label: "Salud",
    icon: "🏥",
    growth: { 2023: 2.5, 2024: 3.0, 2025: 3.9 },
    avgGrowth: 3.13,
    corfoInstruments: [
      { name: "Innova Alta Tecnología", maxAmount: 300000000, cofunding: 50 },
      { name: "Crea y Valida I+D+i", maxAmount: 200000000, cofunding: 60 },
      { name: "Capital Humano Innovación", maxAmount: 40000000, cofunding: 70 },
    ],
    avgFundingPerCompany: 75000000,
    innovationRate: 15.6,
  },
};

const REVENUE_RANGES = [
  { label: "Menos de $500M CLP", value: 350000000, display: "< $500M" },
  { label: "$500M – $1.500M CLP", value: 1000000000, display: "$500M–1.500M" },
  { label: "$1.500M – $5.000M CLP", value: 3250000000, display: "$1.500M–5.000M" },
  { label: "$5.000M – $15.000M CLP", value: 10000000000, display: "$5.000M–15.000M" },
  { label: "Más de $15.000M CLP", value: 20000000000, display: "> $15.000M" },
];

const GROWTH_OPTIONS = [
  { label: "Se contrajo", value: -2, color: "#ef4444" },
  { label: "Estable (0–2%)", value: 1, color: "#f59e0b" },
  { label: "Moderado (3–5%)", value: 4, color: "#84cc16" },
  { label: "Bueno (6–10%)", value: 8, color: "#22c55e" },
  { label: "Fuerte (>10%)", value: 12, color: "#10b981" },
];

const INITIATIVES_OPTIONS = [
  { label: "Ninguna", value: 0 },
  { label: "1–2 veces", value: 1.5 },
  { label: "3–5 veces", value: 4 },
  { label: "Más de 5", value: 7 },
];

const FUNDING_OPTIONS = [
  { label: "Sí, adjudicamos", value: "adjudicado" },
  { label: "Sí, pero no nos adjudicaron", value: "rechazado" },
  { label: "No postulamos", value: "no_postulo" },
  { label: "No sabía que existían fondos", value: "no_sabia" },
];

const TEAM_OPTIONS = [
  { label: "Nadie", value: 0 },
  { label: "1 persona parcial", value: 1 },
  { label: "2–3 personas parciales", value: 2 },
  { label: "Equipo o área dedicada", value: 3 },
];

function formatCLP(n) {
  if (n >= 1000000000) return `$${(n / 1000000000).toFixed(1)}MM`;
  if (n >= 1000000) return `$${Math.round(n / 1000000)}M`;
  return `$${Math.round(n).toLocaleString("es-CL")}`;
}

function AnimatedNumber({ value, prefix = "", suffix = "" }) {
  const [display, setDisplay] = useState(0);
  const ref = useState(null);

  useState(() => {
    let start = 0;
    const end = value;
    const duration = 1200;
    const startTime = Date.now();

    function tick() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + (end - start) * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }
    tick();
  }, [value]);

  return (
    <span>
      {prefix}
      {display >= 1000000000
        ? `$${(display / 1000000000).toFixed(1)}MM`
        : display >= 1000000
        ? `$${Math.round(display / 1000000).toLocaleString("es-CL")}M`
        : `$${display.toLocaleString("es-CL")}`}
      {suffix}
    </span>
  );
}

export default function CostoInaccion() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const setAnswer = (key, val) => setAnswers((p) => ({ ...p, [key]: val }));

  const questions = [
    // Step 0: Sector
    () => (
      <div>
        <h2 style={styles.questionTitle}>¿En qué industria opera tu empresa?</h2>
        <p style={styles.questionSub}>Esto determina contra qué benchmark te comparamos</p>
        <div style={styles.sectorGrid}>
          {Object.entries(SECTOR_DATA).map(([key, s]) => (
            <button
              key={key}
              onClick={() => { setAnswer("sector", key); next(); }}
              style={{
                ...styles.sectorBtn,
                ...(answers.sector === key ? styles.sectorBtnActive : {}),
              }}
            >
              <span style={{ fontSize: 28 }}>{s.icon}</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{s.label}</span>
            </button>
          ))}
        </div>
      </div>
    ),
    // Step 1: Revenue
    () => (
      <div>
        <h2 style={styles.questionTitle}>¿Cuál fue tu facturación aproximada el último año?</h2>
        <p style={styles.questionSub}>Usamos rangos, no necesitamos el número exacto</p>
        <div style={styles.optionList}>
          {REVENUE_RANGES.map((r, i) => (
            <button
              key={i}
              onClick={() => { setAnswer("revenue", r.value); setAnswer("revenueLabel", r.display); next(); }}
              style={{
                ...styles.optionBtn,
                ...(answers.revenue === r.value ? styles.optionBtnActive : {}),
              }}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
    ),
    // Step 2: Growth
    () => (
      <div>
        <h2 style={styles.questionTitle}>¿Cuánto creció tu empresa en promedio anual los últimos 3 años?</h2>
        <p style={styles.questionSub}>Tu percepción es suficiente</p>
        <div style={styles.optionList}>
          {GROWTH_OPTIONS.map((g, i) => (
            <button
              key={i}
              onClick={() => { setAnswer("growth", g.value); next(); }}
              style={{
                ...styles.optionBtn,
                ...(answers.growth === g.value ? styles.optionBtnActive : {}),
              }}
            >
              <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: g.color, marginRight: 10 }} />
              {g.label}
            </button>
          ))}
        </div>
      </div>
    ),
    // Step 3: Initiatives
    () => (
      <div>
        <h2 style={styles.questionTitle}>¿Cuántas veces en los últimos 2 años discutieron innovar y finalmente no se ejecutó?</h2>
        <p style={styles.questionSub}>Reuniones, ideas, proyectos que se quedaron en conversación</p>
        <div style={styles.optionList}>
          {INITIATIVES_OPTIONS.map((o, i) => (
            <button
              key={i}
              onClick={() => { setAnswer("initiatives", o.value); next(); }}
              style={{
                ...styles.optionBtn,
                ...(answers.initiatives === o.value ? styles.optionBtnActive : {}),
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    ),
    // Step 4: Funding
    () => (
      <div>
        <h2 style={styles.questionTitle}>¿Han postulado a fondos públicos de innovación en los últimos 2 años?</h2>
        <p style={styles.questionSub}>CORFO, ANID, fondos sectoriales, Ley I+D</p>
        <div style={styles.optionList}>
          {FUNDING_OPTIONS.map((o, i) => (
            <button
              key={i}
              onClick={() => { setAnswer("funding", o.value); next(); }}
              style={{
                ...styles.optionBtn,
                ...(answers.funding === o.value ? styles.optionBtnActive : {}),
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    ),
    // Step 5: Team
    () => (
      <div>
        <h2 style={styles.questionTitle}>¿Cuántas personas tienen dedicación a innovación?</h2>
        <p style={styles.questionSub}>Incluye dedicación parcial</p>
        <div style={styles.optionList}>
          {TEAM_OPTIONS.map((o, i) => (
            <button
              key={i}
              onClick={() => { setAnswer("team", o.value); calculate(); }}
              style={{
                ...styles.optionBtn,
                ...(answers.team === o.value ? styles.optionBtnActive : {}),
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    ),
  ];

  function next() {
    if (step < questions.length - 1) setStep(step + 1);
  }

  function calculate() {
    setShowResults(true);
  }

  function restart() {
    setStep(0);
    setAnswers({});
    setShowResults(false);
  }

  // ============ CALCULATIONS ============
  function getResults() {
    const sector = SECTOR_DATA[answers.sector] || SECTOR_DATA.manufactura;
    const revenue = answers.revenue || 1000000000;
    const companyGrowth = answers.growth || 1;
    const sectorGrowth = sector.avgGrowth;
    const gap = Math.max(0, sectorGrowth - companyGrowth);

    // Capa 1: Brecha de crecimiento acumulada (3 años)
    let accumulatedGap = 0;
    let companyRev = revenue;
    let sectorRev = revenue;
    for (let y = 0; y < 3; y++) {
      companyRev *= 1 + companyGrowth / 100;
      sectorRev *= 1 + sectorGrowth / 100;
    }
    accumulatedGap = Math.max(0, sectorRev - companyRev);

    // Capa 2: Financiamiento no capturado
    let missedFunding = 0;
    if (answers.funding === "no_postulo" || answers.funding === "no_sabia") {
      missedFunding = sector.avgFundingPerCompany * 2;
    }

    // Capa 3: Proyección 3 años futuros
    let futureCompany = companyRev;
    let futureSector = sectorRev;
    for (let y = 0; y < 3; y++) {
      futureCompany *= 1 + companyGrowth / 100;
      futureSector *= 1 + sectorGrowth / 100;
    }
    const futureGap = Math.max(0, futureSector - futureCompany);

    // Costo de iniciativas no ejecutadas
    const costPerInitiative = revenue * 0.008;
    const initiativesCost = (answers.initiatives || 0) * costPerInitiative;

    // Costo total
    const totalCost = accumulatedGap + missedFunding + initiativesCost;
    const futureTotalCost = futureGap + missedFunding * 1.5;

    // Chart data
    const chartData = [];
    let cRev = revenue;
    let sRev = revenue;
    for (let y = -3; y <= 3; y++) {
      if (y <= 0) {
        chartData.push({ year: 2023 + y + 3, company: cRev, sector: sRev, past: true });
        cRev *= 1 + companyGrowth / 100;
        sRev *= 1 + sectorGrowth / 100;
      } else {
        cRev *= 1 + companyGrowth / 100;
        sRev *= 1 + sectorGrowth / 100;
        chartData.push({ year: 2026 + y, company: cRev, sector: sRev, past: false });
      }
    }

    return {
      sector, gap, accumulatedGap, missedFunding, futureGap,
      initiativesCost, totalCost, futureTotalCost, chartData,
      sectorGrowth, companyGrowth,
    };
  }

  if (showResults) {
    const r = getResults();
    const maxVal = Math.max(...r.chartData.map(d => Math.max(d.company, d.sector)));

    return (
      <div style={styles.container}>
        <div style={styles.resultsHeader}>
          <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 3, color: "#94a3b8", marginBottom: 8 }}>Resultado</div>
          <h1 style={styles.resultsTitle}>El costo de no innovar</h1>
          <p style={styles.resultsSub}>
            {r.sector.icon} {r.sector.label} · Facturación {answers.revenueLabel}
          </p>
        </div>

        {/* Main metric */}
        <div style={styles.mainMetric}>
          <div style={{ fontSize: 13, color: "#f87171", textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>
            Costo estimado de la inacción
          </div>
          <div style={styles.mainNumber}>
            {formatCLP(r.totalCost)}
          </div>
          <div style={{ fontSize: 14, color: "#94a3b8", marginTop: 4 }}>
            acumulado en los últimos 3 años
          </div>
        </div>

        {/* Three pillars */}
        <div style={styles.pillarsGrid}>
          <div style={styles.pillar}>
            <div style={styles.pillarIcon}>📉</div>
            <div style={styles.pillarAmount}>{formatCLP(r.accumulatedGap)}</div>
            <div style={styles.pillarLabel}>Brecha de crecimiento</div>
            <div style={styles.pillarDesc}>
              Tu sector creció {r.sectorGrowth.toFixed(1)}% promedio anual. Tú creciste ~{r.companyGrowth}%.
              La diferencia acumulada en 3 años son ingresos que no entraron.
            </div>
          </div>

          <div style={styles.pillar}>
            <div style={styles.pillarIcon}>💰</div>
            <div style={styles.pillarAmount}>{formatCLP(r.missedFunding)}</div>
            <div style={styles.pillarLabel}>Financiamiento no capturado</div>
            <div style={styles.pillarDesc}>
              {r.missedFunding > 0
                ? `Para tu perfil había ${r.sector.corfoInstruments.length} instrumentos CORFO disponibles en los últimos 2 años.`
                : "Has postulado a fondos — eso te posiciona mejor que el 89% de las empresas medianas."}
            </div>
          </div>

          <div style={styles.pillar}>
            <div style={styles.pillarIcon}>⏱️</div>
            <div style={styles.pillarAmount}>{formatCLP(r.initiativesCost)}</div>
            <div style={styles.pillarLabel}>Iniciativas no ejecutadas</div>
            <div style={styles.pillarDesc}>
              {r.initiativesCost > 0
                ? "Cada iniciativa discutida y no ejecutada tiene un costo en horas, momentum y ventanas de mercado perdidas."
                : "No reportas iniciativas sin ejecutar — buen síntoma de disciplina o de que aún no comenzó la conversación."}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div style={styles.chartSection}>
          <h3 style={styles.chartTitle}>Proyección: la brecha se agranda</h3>
          <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 20 }}>
            Si mantienes tu ritmo actual, en 3 años más la brecha acumulada será de <strong style={{ color: "#f87171" }}>{formatCLP(r.futureTotalCost)}</strong>
          </p>
          <div style={styles.chart}>
            {r.chartData.map((d, i) => {
              const sH = (d.sector / maxVal) * 180;
              const cH = (d.company / maxVal) * 180;
              return (
                <div key={i} style={styles.chartCol}>
                  <div style={styles.chartBars}>
                    <div style={{ ...styles.chartBar, height: sH, background: d.past ? "rgba(59,130,246,0.5)" : "rgba(59,130,246,0.25)", borderTop: "2px solid #3b82f6" }} />
                    <div style={{ ...styles.chartBar, height: cH, background: d.past ? "rgba(248,113,113,0.4)" : "rgba(248,113,113,0.2)", borderTop: "2px solid #f87171", marginLeft: 2 }} />
                  </div>
                  <div style={{ fontSize: 11, color: d.past ? "#94a3b8" : "#64748b", marginTop: 6, fontWeight: d.year === 2026 ? 700 : 400 }}>
                    {d.year}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={styles.legend}>
            <span style={styles.legendItem}><span style={{ ...styles.legendDot, background: "#3b82f6" }} /> Promedio del sector</span>
            <span style={styles.legendItem}><span style={{ ...styles.legendDot, background: "#f87171" }} /> Tu empresa</span>
          </div>
        </div>

        {/* CORFO instruments */}
        {r.missedFunding > 0 && (
          <div style={styles.fundingSection}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0", marginBottom: 12 }}>
              Instrumentos CORFO disponibles para tu perfil
            </h3>
            <div style={styles.instrumentGrid}>
              {r.sector.corfoInstruments.map((inst, i) => (
                <div key={i} style={styles.instrumentCard}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>{inst.name}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>
                    {inst.maxAmount ? `Hasta ${formatCLP(inst.maxAmount)}` : "Rebaja tributaria"} · Cofinancia {inst.cofunding}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Team insight */}
        {answers.team === 0 && (
          <div style={styles.insightBox}>
            <div style={{ fontSize: 20, marginBottom: 8 }}>🔍</div>
            <div style={{ fontSize: 14, color: "#fbbf24", fontWeight: 600, marginBottom: 4 }}>
              No tienes a nadie mirando el futuro de tu empresa
            </div>
            <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>
              En tu sector, el {r.sector.innovationRate}% de las empresas invierte activamente en innovación.
              Sin una función dedicada — aunque sea parcial — cada señal de mercado, cada movimiento de competidores
              y cada fondo disponible pasa desapercibido.
            </div>
          </div>
        )}

        {/* CTA */}
        <div style={styles.ctaSection}>
          <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2, color: "#94a3b8", marginBottom: 12 }}>
            Siguiente paso
          </div>
          <h3 style={{ fontSize: 22, fontWeight: 700, color: "#e2e8f0", marginBottom: 8 }}>
            ¿Quieres saber exactamente cuánto puedes invertir?
          </h3>
          <p style={{ fontSize: 14, color: "#94a3b8", marginBottom: 24, lineHeight: 1.6, maxWidth: 500 }}>
            MIDE™ instala en tu empresa la capacidad de decidir dónde innovar, con qué urgencia y con qué presupuesto.
            En 12 semanas, sin crear estructura interna.
          </p>
          <button style={styles.ctaBtn} onClick={() => window.open && window.open("https://robmond.github.io/calculadoradeinacci-n/", "_blank")}>
            Agenda una sesión exploratoria →
          </button>
          <button style={styles.restartBtn} onClick={restart}>
            Volver a calcular
          </button>
        </div>

        <div style={styles.footer}>
          <div>MIDE™ por Zenit · Spherical</div>
          <div style={{ fontSize: 11, color: "#475569", marginTop: 4 }}>
            Fuentes: Banco Central de Chile (Cuentas Nacionales 2023-2025), CORFO (Cuenta Pública 2024), INE (Encuesta de Innovación 2021-2022)
          </div>
        </div>
      </div>
    );
  }

  // ============ QUESTIONNAIRE ============
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.brand}>MIDE™</div>
        <div style={styles.brandSub}>Zenit · Spherical</div>
      </div>

      <div style={styles.heroSection}>
        <h1 style={styles.heroTitle}>
          ¿Cuánto te está costando<br />
          <span style={{ color: "#f87171" }}>no innovar?</span>
        </h1>
        <p style={styles.heroSub}>
          6 preguntas. 3 minutos. Un número que no vas a poder ignorar.
        </p>
      </div>

      {/* Progress */}
      <div style={styles.progress}>
        <div style={{ ...styles.progressBar, width: `${((step + 1) / questions.length) * 100}%` }} />
      </div>
      <div style={{ fontSize: 12, color: "#64748b", textAlign: "right", marginBottom: 24 }}>
        {step + 1} de {questions.length}
      </div>

      {/* Question */}
      <div style={styles.questionCard}>
        {questions[step]()}
      </div>

      {/* Back */}
      {step > 0 && (
        <button onClick={() => setStep(step - 1)} style={styles.backBtn}>
          ← Anterior
        </button>
      )}
    </div>
  );
}

// ============ STYLES ============
const styles = {
  container: {
    fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
    background: "#0f172a",
    color: "#e2e8f0",
    minHeight: "100vh",
    padding: "32px 24px",
    maxWidth: 640,
    margin: "0 auto",
  },
  header: {
    textAlign: "center",
    marginBottom: 8,
  },
  brand: {
    fontSize: 14,
    fontWeight: 800,
    letterSpacing: 4,
    color: "#94a3b8",
  },
  brandSub: {
    fontSize: 11,
    color: "#475569",
    letterSpacing: 1,
  },
  heroSection: {
    textAlign: "center",
    padding: "40px 0 32px",
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 800,
    lineHeight: 1.2,
    margin: 0,
    color: "#f1f5f9",
  },
  heroSub: {
    fontSize: 15,
    color: "#94a3b8",
    marginTop: 12,
  },
  progress: {
    height: 3,
    background: "#1e293b",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
    borderRadius: 2,
    transition: "width 0.4s ease",
  },
  questionCard: {
    background: "#1e293b",
    borderRadius: 16,
    padding: "32px 24px",
    border: "1px solid #334155",
  },
  questionTitle: {
    fontSize: 20,
    fontWeight: 700,
    margin: "0 0 6px",
    lineHeight: 1.3,
  },
  questionSub: {
    fontSize: 13,
    color: "#94a3b8",
    margin: "0 0 24px",
  },
  sectorGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 10,
  },
  sectorBtn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    padding: "16px 8px",
    background: "#0f172a",
    border: "1px solid #334155",
    borderRadius: 12,
    color: "#e2e8f0",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  sectorBtnActive: {
    borderColor: "#3b82f6",
    background: "rgba(59,130,246,0.1)",
  },
  optionList: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  optionBtn: {
    display: "flex",
    alignItems: "center",
    padding: "14px 18px",
    background: "#0f172a",
    border: "1px solid #334155",
    borderRadius: 10,
    color: "#e2e8f0",
    fontSize: 14,
    cursor: "pointer",
    transition: "all 0.2s",
    textAlign: "left",
  },
  optionBtnActive: {
    borderColor: "#3b82f6",
    background: "rgba(59,130,246,0.1)",
  },
  backBtn: {
    marginTop: 16,
    background: "none",
    border: "none",
    color: "#64748b",
    fontSize: 13,
    cursor: "pointer",
    padding: "8px 0",
  },
  // Results
  resultsHeader: {
    textAlign: "center",
    marginBottom: 32,
    paddingTop: 16,
  },
  resultsTitle: {
    fontSize: 28,
    fontWeight: 800,
    margin: 0,
    color: "#f1f5f9",
  },
  resultsSub: {
    fontSize: 14,
    color: "#94a3b8",
    marginTop: 8,
  },
  mainMetric: {
    textAlign: "center",
    padding: "32px 24px",
    background: "linear-gradient(135deg, rgba(248,113,113,0.08), rgba(239,68,68,0.04))",
    border: "1px solid rgba(248,113,113,0.2)",
    borderRadius: 16,
    marginBottom: 24,
  },
  mainNumber: {
    fontSize: 44,
    fontWeight: 800,
    color: "#f87171",
    letterSpacing: -1,
  },
  pillarsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: 12,
    marginBottom: 24,
  },
  pillar: {
    background: "#1e293b",
    borderRadius: 12,
    padding: "20px 18px",
    border: "1px solid #334155",
  },
  pillarIcon: { fontSize: 22, marginBottom: 8 },
  pillarAmount: { fontSize: 24, fontWeight: 800, color: "#f1f5f9" },
  pillarLabel: { fontSize: 13, fontWeight: 600, color: "#94a3b8", marginTop: 2 },
  pillarDesc: { fontSize: 12, color: "#64748b", marginTop: 8, lineHeight: 1.5 },
  chartSection: {
    background: "#1e293b",
    borderRadius: 16,
    padding: "24px 18px",
    border: "1px solid #334155",
    marginBottom: 24,
  },
  chartTitle: { fontSize: 16, fontWeight: 700, margin: "0 0 4px", color: "#e2e8f0" },
  chart: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: 220,
    padding: "16px 0 0",
  },
  chartCol: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    flex: 1,
  },
  chartBars: {
    display: "flex",
    alignItems: "flex-end",
    gap: 1,
    height: 200,
  },
  chartBar: {
    width: 18,
    borderRadius: "3px 3px 0 0",
    transition: "height 0.6s ease",
  },
  legend: {
    display: "flex",
    justifyContent: "center",
    gap: 20,
    marginTop: 16,
    fontSize: 12,
    color: "#94a3b8",
  },
  legendItem: { display: "flex", alignItems: "center", gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: "50%", display: "inline-block" },
  fundingSection: {
    background: "#1e293b",
    borderRadius: 12,
    padding: "20px 18px",
    border: "1px solid #334155",
    marginBottom: 24,
  },
  instrumentGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 8,
  },
  instrumentCard: {
    background: "#0f172a",
    borderRadius: 8,
    padding: "12px",
    border: "1px solid #334155",
  },
  insightBox: {
    background: "rgba(251,191,36,0.06)",
    border: "1px solid rgba(251,191,36,0.2)",
    borderRadius: 12,
    padding: "20px 18px",
    marginBottom: 24,
    textAlign: "center",
  },
  ctaSection: {
    textAlign: "center",
    padding: "32px 16px",
    background: "linear-gradient(135deg, rgba(59,130,246,0.06), rgba(139,92,246,0.04))",
    border: "1px solid rgba(59,130,246,0.15)",
    borderRadius: 16,
    marginBottom: 24,
  },
  ctaBtn: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    padding: "14px 32px",
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    display: "inline-block",
  },
  restartBtn: {
    display: "block",
    margin: "16px auto 0",
    background: "none",
    border: "none",
    color: "#64748b",
    fontSize: 13,
    cursor: "pointer",
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    color: "#64748b",
    paddingTop: 24,
    borderTop: "1px solid #1e293b",
  },
};
