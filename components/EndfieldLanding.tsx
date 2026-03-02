'use client';

import Link from 'next/link';
import EndfieldEffects from './EndfieldEffects';

export default function EndfieldLanding() {
  return (
    <>
      {/* All canvas/cursor/progress/minimap effects */}
      <EndfieldEffects />

      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
      <nav>
        <div className="nav-logo">
          END<em>FIELD</em>
        </div>
        <div className="nav-right">
          <Link href="/docs" className="nav-link">Docs</Link>
          <Link href="https://github.com" className="nav-link" target="_blank" rel="noopener noreferrer">GitHub</Link>
          <div className="nav-status">
            <div className="blink" />
            ONLINE — 2024
          </div>
        </div>
      </nav>

      {/* ── SCROLL ROOT ─────────────────────────────────────────────────────── */}
      <div id="scroll-root">

        {/* HERO */}
        <section id="hero">
          <div className="hero-ticker">
            <div className="hero-ticker-inner">
              <span className="hero-ticker-item">ENDFIELD</span>
              <span className="hero-ticker-item">TOPOLOGY</span>
              <span className="hero-ticker-item">SPATIAL</span>
              <span className="hero-ticker-item">CONTROL</span>
              <span className="hero-ticker-item">ENDFIELD</span>
              <span className="hero-ticker-item">TOPOLOGY</span>
              <span className="hero-ticker-item">SPATIAL</span>
              <span className="hero-ticker-item">CONTROL</span>
            </div>
          </div>
          <div className="hero-content">
            <div className="hero-tag">Infrastructure Visualization Platform</div>
            <h1 className="hero-title">
              INFRA<br />
              <span className="out">HAS</span><br />
              <span className="hl">SHAPE.</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-sub">
                Infrastructure was always there.<br />
                You just couldn&apos;t <strong>see it.</strong><br />
                <strong>Control it.</strong> <strong>Understand it.</strong>
              </p>
              <div className="hero-cta">
                <button className="btn-main"><span>Request Early Access</span></button>
              </div>
              <div className="hero-stats">
                <div className="stat"><div className="stat-val">16ms</div>Render Cycle</div>
                <div className="stat"><div className="stat-val">∞</div>Graph Depth</div>
              </div>
            </div>
          </div>
          <div className="scroll-hint">
            <div className="scroll-line" />
            SCROLL TO EXPLORE
          </div>
        </section>

        <div className="h-rule" />

        {/* CONTROL */}
        <section id="control">
          <div className="s-tag rv"><span className="s-tag-n">01 —</span> Control</div>
          <div className="ctrl-grid">
            <div className="ctrl-left">
              <h2 className="s-head rv rv1">
                THE ERA<br />
                <span className="out">OF BLIND</span><br />
                <span className="hl">DEPLOY</span><br />
                IS OVER.
              </h2>
              <div className="vs-block rv rv2">
                <div className="vs-col">
                  <div className="vs-label">Before</div>
                  <div className="vs-item">YAML and hope</div>
                  <div className="vs-item">Inference &amp; guesswork</div>
                  <div className="vs-item">Dashboards &amp; tables</div>
                  <div className="vs-item">Eventual consistency</div>
                  <div className="vs-item">Threshold-based noise</div>
                </div>
                <div className="vs-sep">vs</div>
                <div className="vs-col">
                  <div className="vs-label">After</div>
                  <div className="vs-item">Graph-native control</div>
                  <div className="vs-item">Topology-aware logic</div>
                  <div className="vs-item">Spatial graph model</div>
                  <div className="vs-item">Real-time propagation</div>
                  <div className="vs-item">Signal intelligence</div>
                </div>
              </div>
            </div>
            <div className="ctrl-right">
              <div className="ctrl-quote rv rv1">
                &ldquo;Graph-native control for the <em>21st-century</em> stack.&rdquo;
              </div>
              <p className="ctrl-body rv rv2">
                Engineers shipping into systems they couldn&apos;t model. Debugging by inference.
                Understanding by accident. Every service, every dependency, every edge — visible,
                interactive, real-time.
              </p>
            </div>
          </div>
        </section>

        <div className="h-rule-bold" />

        {/* MANIFESTO BREAK */}
        <div className="manifesto-break rv">
          <div className="mb-text">
            YOU DON&apos;T<br />
            <span className="hl">DEPLOY</span><br />
            <span className="out">SYSTEMS.</span>
          </div>
          <div className="mb-text" style={{ marginTop: 8, opacity: 0.5 }}>
            YOU ORCHESTRATE<br />
            <span className="hl">REALITY.</span>
          </div>
        </div>

        <div className="h-rule" />

        {/* TOPOLOGY */}
        <section id="topology">
          <div className="s-tag rv"><span className="s-tag-n">02 —</span> Topology</div>
          <h2 className="s-head rv rv1">
            STRUCTURE<br />
            <span className="hl">IS THE</span><br />
            <span className="out">INTERFACE.</span>
          </h2>
          <div className="topo-grid">
            <div className="topo-cell rv">
              <div className="tc-num">01</div>
              <div className="tc-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" strokeWidth="1.2">
                  <circle cx="16" cy="16" r="4" />
                  <circle cx="4" cy="4" r="2.5" /><circle cx="28" cy="4" r="2.5" />
                  <circle cx="4" cy="28" r="2.5" /><circle cx="28" cy="28" r="2.5" />
                  <line x1="16" y1="12" x2="6.5" y2="6.5" /><line x1="16" y1="12" x2="25.5" y2="6.5" />
                  <line x1="16" y1="20" x2="6.5" y2="25.5" /><line x1="16" y1="20" x2="25.5" y2="25.5" />
                </svg>
              </div>
              <div className="tc-title">Services</div>
              <div className="tc-desc">Every microservice as a node. Edges are your actual call paths. Latency lives on connections, not in tables.</div>
              <div className="tc-tag">service_mesh_graph</div>
            </div>
            <div className="topo-cell rv rv1">
              <div className="tc-num">02</div>
              <div className="tc-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" strokeWidth="1.2">
                  <rect x="1" y="7" width="30" height="18" rx="1" />
                  <rect x="5" y="11" width="9" height="10" rx=".5" />
                  <rect x="18" y="11" width="9" height="10" rx=".5" />
                  <line x1="14" y1="16" x2="18" y2="16" />
                </svg>
              </div>
              <div className="tc-title">Namespaces</div>
              <div className="tc-desc">Logical boundaries rendered spatially. See isolation. See bleed. See ownership at a glance.</div>
              <div className="tc-tag">namespace_boundary</div>
            </div>
            <div className="topo-cell rv rv2">
              <div className="tc-num">03</div>
              <div className="tc-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" strokeWidth="1.2">
                  <polygon points="16,2 30,26 2,26" />
                  <polygon points="16,10 25,26 7,26" />
                  <circle cx="16" cy="2" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <div className="tc-title">Environments</div>
              <div className="tc-desc">Dev, staging, prod — not as tabs, but as topological layers you can compare and navigate.</div>
              <div className="tc-tag">env_layer_diff</div>
            </div>
            <div className="topo-cell rv">
              <div className="tc-num">04</div>
              <div className="tc-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" strokeWidth="1.2">
                  <path d="M16 2 L30 16 L16 30 L2 16 Z" />
                  <circle cx="16" cy="16" r="4" />
                  <line x1="16" y1="2" x2="16" y2="12" />
                  <line x1="30" y1="16" x2="20" y2="16" />
                  <line x1="16" y1="20" x2="16" y2="30" />
                  <line x1="2" y1="16" x2="12" y2="16" />
                </svg>
              </div>
              <div className="tc-title">Dependencies</div>
              <div className="tc-desc">Upstream and downstream as geometry. Critical paths emerge. Bottlenecks become visible structure.</div>
              <div className="tc-tag">dependency_graph</div>
            </div>
            <div className="topo-cell rv rv1">
              <div className="tc-num">05</div>
              <div className="tc-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" strokeWidth="1.2">
                  <circle cx="16" cy="16" r="13" strokeDasharray="2 3" />
                  <circle cx="16" cy="16" r="7" />
                  <circle cx="16" cy="16" r="2.5" fill="currentColor" />
                  <line x1="16" y1="3" x2="16" y2="9" />
                  <line x1="16" y1="23" x2="16" y2="29" />
                  <line x1="3" y1="16" x2="9" y2="16" />
                  <line x1="23" y1="16" x2="29" y2="16" />
                </svg>
              </div>
              <div className="tc-title">Clusters</div>
              <div className="tc-desc">Kubernetes clusters as spatial regions. Node pools as sub-graphs. Workload distribution as topology.</div>
              <div className="tc-tag">k8s_cluster_map</div>
            </div>
            <div className="topo-cell rv rv2">
              <div className="tc-num">06</div>
              <div className="tc-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" strokeWidth="1.2" strokeLinecap="round">
                  <polyline points="2,26 10,12 16,18 22,6 30,22" />
                  <circle cx="10" cy="12" r="2" /><circle cx="22" cy="6" r="2" />
                </svg>
              </div>
              <div className="tc-title">Metrics</div>
              <div className="tc-desc">Telemetry as graph attributes. Nodes carry latency. Edges carry throughput. Your infra tells its own story.</div>
              <div className="tc-tag">metric_attributed</div>
            </div>
          </div>
        </section>

        <div className="h-rule" />

        {/* EVOLUTION */}
        <section id="evolution">
          <div>
            <div className="s-tag rv"><span className="s-tag-n">03 —</span> Evolution</div>
            <h2 className="s-head rv rv1">
              THE<br />
              <span className="hl">LINEAGE</span><br />
              <span className="out">OF</span><br />
              CONTROL.
            </h2>
            <div className="tl rv rv2">
              <div className="tl-item">
                <div className="tl-year">2010–2016</div>
                <div className="tl-body">
                  <div className="tl-title">Terminal Age</div>
                  <div className="tl-desc">SSH into servers. Mental models held in human memory. Infrastructure as physical intuition.</div>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-year">2016–2020</div>
                <div className="tl-body">
                  <div className="tl-title">Orchestration Age</div>
                  <div className="tl-desc">Kubernetes. Containers. YAML proliferation. Systems grew beyond human-readable scope.</div>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-year">2020–2024</div>
                <div className="tl-body">
                  <div className="tl-title">Platform Age</div>
                  <div className="tl-desc">Internal developer platforms. Golden paths. Abstraction as product. Still no face. No geometry.</div>
                </div>
              </div>
              <div className="tl-item now">
                <div className="tl-year">NOW</div>
                <div className="tl-body">
                  <div className="tl-title">Spatial Age</div>
                  <div className="tl-desc">Infrastructure as topology. Systems you can see, traverse, and understand. This is where we begin.</div>
                </div>
              </div>
            </div>
          </div>
          <div className="evo-right">
            <div className="evo-quote rv">
              &ldquo;Once you&apos;ve seen your system as a <em>living graph</em> — the old way doesn&apos;t exist anymore.&rdquo;
            </div>
            <div className="metrics-2x2 rv rv1">
              <div className="metric">
                <div className="metric-val">16<em>ms</em></div>
                <div className="metric-lbl">Render Cycle</div>
              </div>
              <div className="metric">
                <div className="metric-val">∞</div>
                <div className="metric-lbl">Graph Depth</div>
              </div>
              <div className="metric">
                <div className="metric-val">0<em>px</em></div>
                <div className="metric-lbl">Wasted Space</div>
              </div>
              <div className="metric">
                <div className="metric-val">α</div>
                <div className="metric-lbl">Early Access</div>
              </div>
            </div>
          </div>
        </section>

        <div className="h-rule-bold" />

        {/* FUTURE */}
        <section id="future">
          <div className="future-ghost">ENDFIELD</div>
          <div className="future-pre rv">05 — Future</div>
          <h2 className="future-title rv rv1">
            INFRA<br />
            <span className="hl">NEVER</span><br />
            <span className="out">GOES BACK.</span>
          </h2>
          <p className="future-body rv rv2">
            Once you&apos;ve felt topology respond to your hands — once you&apos;ve seen your system as a living graph — the old way doesn&apos;t exist anymore.
          </p>
          <div className="cta-row rv rv2">
            <button className="btn-main"><span>Request Early Access</span></button>
            <button className="btn-ghost">Read the Spec →</button>
          </div>
          <div className="future-meta rv rv3">
            ENDFIELD / v0.1.0-alpha / SPATIAL GRAPH ENGINE / TOPOLOGICAL UI LAYER
          </div>
        </section>

        <footer>
          <div className="foot-logo">END<em>FIELD</em></div>
          <div className="foot-copy">© 2024 Endfield Technologies</div>
          <div className="foot-links">
            <Link href="/docs" className="foot-link">Docs</Link>
            <Link href="https://github.com" className="foot-link" target="_blank" rel="noopener noreferrer">GitHub</Link>
            <Link href="/contact" className="foot-link">Contact</Link>
          </div>
        </footer>

      </div>{/* /scroll-root */}
    </>
  );
}
