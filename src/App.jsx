import { useEffect, useRef, useState } from 'react'

/* ---------------- ICONS (inline SVG, recolor via currentColor) ---------------- */
const Icon = {
  pie: (p) => (
    <svg {...p} viewBox="0 0 24 24" fill="none">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
        <path d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
        <path d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
      </g>
    </svg>
  ),
  trend: (p) => (
    <svg {...p} viewBox="0 0 24 24">
      <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
        d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 0 1 5.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
  ),
  cog: (p) => (
    <svg {...p} viewBox="0 0 24 24" fill="none">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
        <path d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93c.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204c.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78c-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107c-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93c-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 0 1-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204c-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78c.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 0 1 .12-1.45l.773-.773a1.125 1.125 0 0 1 1.45-.12l.737.527c.35.25.807.272 1.204.107c.397-.165.71-.505.78-.929l.15-.894Z" />
        <path d="M15 12a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z" />
      </g>
    </svg>
  ),
  cube: (p) => (
    <svg {...p} viewBox="0 0 16 16">
      <path fill="currentColor" d="M8.372 1.349a.75.75 0 0 0-.744 0l-4.81 2.748L8 7.131l5.182-3.034zM14 5.357L8.75 8.43v6.005l4.872-2.784A.75.75 0 0 0 14 11zm-6.75 9.078V8.43L2 5.357V11c0 .27.144.518.378.651z" />
    </svg>
  ),
  link: (p) => (
    <svg {...p} viewBox="0 0 24 24">
      <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
        d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
    </svg>
  ),
  path: (p) => (
    <svg {...p} viewBox="0 0 24 24" fill="currentColor">
      <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
        d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
  ),
  check: (p) => (
    <svg {...p} viewBox="0 0 24 24">
      <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
  ),
  chev: (p) => (
    <svg {...p} viewBox="0 0 24 24">
      <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m19.5 8.25l-7.5 7.5l-7.5-7.5" />
    </svg>
  ),
}

/* ---------------- DATA ---------------- */
const FEATURES = [
  { icon: 'pie', title: 'Predictive Load Balancing', body: 'AI forecasts pipeline load 30 minutes ahead and reroutes jobs before bottlenecks form.' },
  { icon: 'trend', title: 'Real-Time Anomaly Detection', body: 'Statistical drift models flag bad data the instant it enters your stream — not after the report breaks.' },
  { icon: 'cog', title: 'Self-Healing Workflows', body: 'Failed nodes are diagnosed, patched, and retried automatically, with full audit trails.' },
  { icon: 'cube', title: 'Composable Pipeline Blocks', body: 'Drag-free, code-first building blocks that snap together into production DAGs in minutes.' },
  { icon: 'link', title: 'Universal Source Connectors', body: 'Native connectors for 200+ sources — warehouses, APIs, queues — kept in sync automatically.' },
  { icon: 'path', title: 'Continuous Schema Evolution', body: 'Schema changes propagate downstream safely, with auto-generated migration diffs.' },
]

// multi-dimensional rate matrix: [plan][currency] = base monthly rate
const RATE_MATRIX = {
  Starter: { INR: 1499, USD: 19, EUR: 18 },
  Pro: { INR: 4999, USD: 59, EUR: 55 },
  Enterprise: { INR: 14999, USD: 179, EUR: 165 },
}
const ANNUAL_DISCOUNT = 0.2 // flat 20% annual multiplier
const SYMBOL = { INR: '₹', USD: '$', EUR: '€' }
const PLAN_META = {
  Starter: { desc: 'For small teams testing the waters.', features: ['Up to 5 pipelines', 'Email support', 'Community access', 'Basic anomaly alerts'] },
  Pro: { desc: 'For growing data teams that need scale.', features: ['Unlimited pipelines', 'Priority support', 'Self-healing workflows', 'Advanced anomaly detection', 'Audit logs'] },
  Enterprise: { desc: 'For organizations running mission-critical data.', features: ['Dedicated infra', '24/7 white-glove support', 'SOC2 + custom SLAs', 'Custom connectors', 'Onboarding engineer'] },
}
const PLANS = Object.keys(RATE_MATRIX)

function computePrice(plan, currency, cycle) {
  const base = RATE_MATRIX[plan][currency]
  if (cycle === 'monthly') return base
  return Math.round(base * 12 * (1 - ANNUAL_DISCOUNT))
}
function priceFmt(plan, currency, cycle) {
  return `${SYMBOL[currency]}${computePrice(plan, currency, cycle).toLocaleString('en-IN')}`
}

/* ================= LOADER ================= */
function Loader() {
  const [done, setDone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 350)
    return () => clearTimeout(t)
  }, [])
  return (
    <div id="loader" className={done ? 'done' : ''}>
      <div className="loader-mark">NEXORA AI · LOADING</div>
    </div>
  )
}

/* ================= HEADER ================= */
function Header() {
  return (
    <header>
      <nav aria-label="Primary">
        <a className="logo" href="#top">NEX<span>ORA</span></a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#proof">Customers</a>
        </div>
        <button className="cta-btn">Start Free</button>
      </nav>
    </header>
  )
}

/* ================= HERO ================= */
function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      <span className="eyebrow">⚡ Now with autonomous self-healing pipelines</span>
      <h1>Automate your data stack <span className="accent">before you finish coffee</span>.</h1>
      <p>Nexora AI watches, predicts, and repairs your entire data pipeline in real time — so your team ships insights instead of babysitting jobs.</p>
      <div className="hero-ctas">
        <a className="btn-primary" href="#pricing">Get Started Free →</a>
        <a className="btn-ghost" href="#features">Watch Demo</a>
      </div>
      <div className="stats">
        <div><div className="stat-num">12M+</div><div className="stat-label">Pipelines automated</div></div>
        <div><div className="stat-num">99.98%</div><div className="stat-label">Uptime SLA</div></div>
        <div><div className="stat-num">4.2 min</div><div className="stat-label">Avg. incident self-heal</div></div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="proof">
      <div className="wrap">
        <span className="proof-label">TRUSTED BY TEAMS AT</span>
        <div className="logos">
          <span>VERTEXLY</span><span>DATAFORGE</span><span>QUANTSTACK</span><span>ORBITAL</span><span>FLOWBASE</span>
        </div>
      </div>
    </section>
  )
}

/* ================= FEATURE 2: BENTO <-> ACCORDION ================= */
/* Shared active index lives in a ref (not state) so flipping it never
   triggers a parent re-render. Both views are updated imperatively via
   direct DOM class toggles, and the index is preserved across the
   desktop/mobile breakpoint flip (context lock). */
function FeatureGrid() {
  const activeRef = useRef(0)
  const bentoRefs = useRef([])
  const accRefs = useRef([])

  const applyActive = (i) => {
    activeRef.current = i
    bentoRefs.current.forEach((el, idx) => el && el.classList.toggle('active', idx === i))
    accRefs.current.forEach((el, idx) => el && el.classList.toggle('open', idx === i))
  }

  useEffect(() => {
    applyActive(0)
    const mq = window.matchMedia('(max-width:780px)')
    let lastMobile = mq.matches
    const onResize = () => {
      const isMobile = mq.matches
      if (isMobile !== lastMobile) {
        lastMobile = isMobile
        // re-apply same index to whichever view just became visible
        applyActive(activeRef.current)
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <div className="bento" role="list">
        {FEATURES.map((f, i) => (
          <div
            key={i}
            ref={(el) => (bentoRefs.current[i] = el)}
            className={`bento-node${i === 0 ? ' active' : ''}`}
            role="listitem"
            tabIndex={0}
            onClick={() => applyActive(i)}
            onKeyDown={(e) => e.key === 'Enter' && applyActive(i)}
          >
            <div className="bento-icon">{Icon[f.icon]({ className: 'icon' })}</div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </div>
        ))}
      </div>

      <div className="accordion" role="list">
        {FEATURES.map((f, i) => (
          <div
            key={i}
            ref={(el) => (accRefs.current[i] = el)}
            className={`acc-item${i === 0 ? ' open' : ''}`}
            role="listitem"
          >
            <div className="acc-trig" onClick={() => applyActive(i)}>
              <div className="acc-trig-left">
                <div className="acc-icon">{Icon[f.icon]({ className: 'icon' })}</div>
                <h3>{f.title}</h3>
              </div>
              <span className="acc-chevron">{Icon.chev({ className: 'icon' })}</span>
            </div>
            <div className="acc-panel"><p>{f.body}</p></div>
          </div>
        ))}
      </div>
    </>
  )
}

function FeaturesSection() {
  return (
    <section className="section" id="features" aria-labelledby="features-heading">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">CORE ENGINE</div>
          <h2 id="features-heading">Built for engineers who hate babysitting jobs</h2>
          <p>Six autonomous modules work together to plan, run, and repair your data pipeline — with zero manual intervention.</p>
        </div>
        <FeatureGrid />
      </div>
    </section>
  )
}

/* ================= FEATURE 1: PRICING MATRIX ================= */
/* cycle & currency live outside React state entirely (plain refs).
   Toggling them never calls setState, so neither this component nor any
   parent/sibling re-renders — only the targeted price text nodes and the
   control's own active classes are mutated directly via refs. */
function PricingSection() {
  const cycleRef = useRef('monthly')
  const currencyRef = useRef('INR')

  const priceRefs = useRef({})   // plan -> span el
  const cycleLabelRefs = useRef({})
  const subRefs = useRef({})

  const trackRef = useRef(null)
  const lblMonthlyRef = useRef(null)
  const lblAnnualRef = useRef(null)
  const currBtnRefs = useRef({})

  const updatePricesOnly = () => {
    const cycle = cycleRef.current
    const currency = currencyRef.current
    PLANS.forEach((plan) => {
      if (priceRefs.current[plan]) priceRefs.current[plan].textContent = priceFmt(plan, currency, cycle)
      if (cycleLabelRefs.current[plan]) cycleLabelRefs.current[plan].textContent = cycle === 'monthly' ? '/ month' : '/ year'
      if (subRefs.current[plan]) subRefs.current[plan].textContent = cycle === 'annual' ? 'Billed annually · 20% off' : ''
    })
  }

  const toggleBilling = () => {
    cycleRef.current = cycleRef.current === 'monthly' ? 'annual' : 'monthly'
    trackRef.current.classList.toggle('annual', cycleRef.current === 'annual')
    lblMonthlyRef.current.classList.toggle('active', cycleRef.current === 'monthly')
    lblAnnualRef.current.classList.toggle('active', cycleRef.current === 'annual')
    updatePricesOnly()
  }

  const selectCurrency = (cur) => {
    currencyRef.current = cur
    Object.entries(currBtnRefs.current).forEach(([key, el]) => el && el.classList.toggle('active', key === cur))
    updatePricesOnly()
  }

  return (
    <section className="section" id="pricing" aria-labelledby="pricing-heading">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">MATRIX PRICING</div>
          <h2 id="pricing-heading">Simple plans. Three currencies.</h2>
          <p>Switch billing cycle or currency instantly — prices update with zero layout shift.</p>
        </div>

        <div className="billing-toggle">
          <span ref={lblMonthlyRef} className="toggle-label active">Monthly</span>
          <button ref={trackRef} className="toggle-track" aria-label="Toggle annual billing" onClick={toggleBilling}>
            <span className="toggle-thumb"></span>
          </button>
          <span ref={lblAnnualRef} className="toggle-label">Annual</span>
          <span className="save-badge">SAVE 20%</span>
        </div>

        <div className="currency-row" role="group" aria-label="Currency selector">
          {Object.keys(SYMBOL).map((cur) => (
            <button
              key={cur}
              ref={(el) => (currBtnRefs.current[cur] = el)}
              className={`curr-btn${cur === 'INR' ? ' active' : ''}`}
              onClick={() => selectCurrency(cur)}
            >
              {SYMBOL[cur]} {cur}
            </button>
          ))}
        </div>

        <div className="pricing-grid">
          {PLANS.map((plan) => (
            <article key={plan} className={`plan${plan === 'Pro' ? ' featured' : ''}`}>
              <h3>{plan}</h3>
              <p className="plan-desc">{PLAN_META[plan].desc}</p>
              <div className="price-line">
                <span ref={(el) => (priceRefs.current[plan] = el)} className="price-amt">
                  {priceFmt(plan, 'INR', 'monthly')}
                </span>
                <span ref={(el) => (cycleLabelRefs.current[plan] = el)} className="price-cycle">/ month</span>
              </div>
              <div ref={(el) => (subRefs.current[plan] = el)} className="price-sub"></div>
              <ul>
                {PLAN_META[plan].features.map((f) => (
                  <li key={f}>{Icon.check({ className: 'icon' })}<span>{f}</span></li>
                ))}
              </ul>
              <a className="plan-cta" href="#">Choose {plan}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const items = [
    { initials: 'RK', name: 'Riya Kapoor', role: 'Head of Data, Vertexly', quote: 'Nexora caught a schema drift at 3am and fixed it before our dashboards even noticed. Genuinely magic.' },
    { initials: 'JM', name: 'Jonas Müller', role: 'CTO, Dataforge', quote: 'We cut our on-call data incidents by 80% in the first month. The matrix pricing also made budgeting painless across regions.' },
    { initials: 'AS', name: 'Aisha Shah', role: 'VP Engineering, Orbital', quote: 'The bento feature grid sold the whole team in the demo — and the product backs up every claim.' },
  ]
  return (
    <section className="section" id="proof" aria-labelledby="proof-heading">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">SOCIAL PROOF</div>
          <h2 id="proof-heading">Teams ship 3x faster with Nexora</h2>
        </div>
        <div className="testimonials">
          {items.map((t) => (
            <article className="tcard" key={t.initials}>
              <p>{t.quote}</p>
              <div className="tcard-who">
                <div className="tcard-avatar">{t.initials}</div>
                <div>
                  <div className="tcard-name">{t.name}</div>
                  <div className="tcard-role">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <p>© 2026 Nexora AI. All rights reserved.</p>
      <div className="foot-links">
        <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Status</a><a href="#">Contact</a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Loader />
      <Header />
      <main id="top">
        <Hero />
        <Proof />
        <FeaturesSection />
        <PricingSection />
        <Testimonials />
      </main>
      <Footer />
    </>
  )
}
