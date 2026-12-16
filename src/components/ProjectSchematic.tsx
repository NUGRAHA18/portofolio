import type { SchematicVariant } from "@/data/projects";

interface ProjectSchematicProps {
  variant: SchematicVariant;
  compact?: boolean;
  className?: string;
}

export function ProjectSchematic({
  variant,
  compact = false,
  className = "",
}: ProjectSchematicProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-subtle bg-canvas zine-dot-bg ${className}`}
    >
      {!compact && (
        <div className="flex items-center justify-between border-b border-subtle bg-panel/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
          <span>SCHEMATIC // {variant.toUpperCase()}</span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" />
            <span>SYSTEM VIEW</span>
          </span>
        </div>
      )}

      <div className={compact ? "p-2.5" : "p-4 sm:p-6"}>
        {variant === "agent-pipeline" && <AgentPipelineSvg />}
        {variant === "knowledge-graph" && <KnowledgeGraphSvg />}
        {variant === "iot-telemetry" && <IotTelemetrySvg />}
        {variant === "analytics-matrix" && <AnalyticsMatrixSvg />}
        {variant === "proxy-gateway" && <ProxyGatewaySvg />}
        {variant === "pathfinding-grid" && <PathfindingGridSvg />}
      </div>
    </div>
  );
}

function AgentPipelineSvg() {
  return (
    <svg
      viewBox="0 0 480 210"
      className="h-auto w-full text-ink"
      role="img"
      aria-label="Multi-stage claim verification agent pipeline diagram"
    >
      <path d="M98 105 H132" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
      <path d="M222 105 H256" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
      <path d="M346 105 H380" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
      <path d="M301 62 V38 H177 V62" stroke="#9AE62E" strokeWidth="2" fill="none" />

      <rect x="12" y="72" width="86" height="66" rx="8" fill="var(--bg-panel)" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
      <text x="20" y="90" fontSize="8" fontFamily="monospace" fill="#38BDF8">01 INPUT</text>
      <text x="20" y="109" fontSize="11" fontFamily="sans-serif" fontWeight="600" fill="currentColor">Claim</text>
      <text x="20" y="123" fontSize="10" fontFamily="sans-serif" fill="var(--ink-secondary)">Parser</text>

      <rect x="132" y="64" width="90" height="82" rx="8" fill="var(--bg-panel)" stroke="#8B5CF6" strokeWidth="1.6" />
      <text x="140" y="82" fontSize="8" fontFamily="monospace" fill="#8B5CF6">02 DECOMPOSE</text>
      <text x="140" y="103" fontSize="11" fontFamily="sans-serif" fontWeight="600" fill="currentColor">Sub-claims</text>
      <line x1="140" y1="114" x2="212" y2="114" stroke="var(--border-subtle)" strokeWidth="1.5" />
      <line x1="140" y1="124" x2="196" y2="124" stroke="var(--border-subtle)" strokeWidth="1.5" />
      <line x1="140" y1="134" x2="205" y2="134" stroke="var(--border-subtle)" strokeWidth="1.5" />

      <rect x="256" y="64" width="90" height="82" rx="8" fill="var(--bg-panel)" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
      <text x="264" y="82" fontSize="8" fontFamily="monospace" fill="#FACC15">03 RETRIEVE</text>
      <text x="264" y="103" fontSize="11" fontFamily="sans-serif" fontWeight="600" fill="currentColor">Evidence</text>
      <text x="264" y="119" fontSize="10" fontFamily="sans-serif" fill="var(--ink-secondary)">Cross-Check</text>
      <rect x="264" y="128" width="46" height="6" rx="3" fill="#38BDF8" fillOpacity="0.4" />

      <rect x="380" y="72" width="88" height="66" rx="8" fill="#9AE62E" />
      <text x="388" y="90" fontSize="8" fontFamily="monospace" fill="#0A0B0F" fontWeight="700">04 OUTPUT</text>
      <text x="388" y="109" fontSize="11" fontFamily="sans-serif" fontWeight="700" fill="#0A0B0F">Grounded</text>
      <text x="388" y="123" fontSize="10" fontFamily="sans-serif" fill="#181A22">Verdict</text>

      <text x="195" y="30" fontSize="8" fontFamily="monospace" fill="var(--accent-lime-text)">CITATION VERIFICATION LOOP</text>
      <circle cx="177" cy="64" r="3" fill="#9AE62E" />
      <circle cx="301" cy="64" r="3" fill="#9AE62E" />
    </svg>
  );
}

function KnowledgeGraphSvg() {
  return (
    <svg
      viewBox="0 0 480 210"
      className="h-auto w-full text-ink"
      role="img"
      aria-label="Bidirectional project and knowledge graph schematic"
    >
      <line x1="120" y1="58" x2="240" y2="105" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
      <line x1="120" y1="152" x2="240" y2="105" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
      <line x1="240" y1="105" x2="365" y2="54" stroke="#8B5CF6" strokeWidth="2" />
      <line x1="240" y1="105" x2="365" y2="156" stroke="#38BDF8" strokeWidth="1.8" />
      <line x1="120" y1="58" x2="120" y2="152" stroke="var(--ink-muted)" strokeDasharray="4 3" strokeWidth="1.2" />

      <rect x="192" y="79" width="96" height="52" rx="10" fill="#8B5CF6" />
      <text x="202" y="98" fontSize="8" fontFamily="monospace" fill="#FACC15">CORE ENTITY</text>
      <text x="202" y="116" fontSize="11" fontFamily="sans-serif" fontWeight="700" fill="#FFFFFF">Project Log</text>

      <rect x="34" y="36" width="110" height="44" rx="8" fill="var(--bg-panel)" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
      <text x="44" y="54" fontSize="8" fontFamily="monospace" fill="#38BDF8">NOTE_A</text>
      <text x="44" y="69" fontSize="10" fontFamily="sans-serif" fill="currentColor">Architecture</text>

      <rect x="34" y="130" width="110" height="44" rx="8" fill="var(--bg-panel)" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
      <text x="44" y="148" fontSize="8" fontFamily="monospace" fill="var(--ink-muted)">NOTE_B</text>
      <text x="44" y="163" fontSize="10" fontFamily="sans-serif" fill="currentColor">References</text>

      <rect x="336" y="32" width="112" height="44" rx="8" fill="var(--bg-panel)" stroke="#9AE62E" strokeWidth="1.8" />
      <text x="346" y="50" fontSize="8" fontFamily="monospace" fill="var(--accent-lime-text)">BACKLINK</text>
      <text x="346" y="65" fontSize="10" fontFamily="sans-serif" fill="currentColor">Task Ledger</text>

      <rect x="336" y="134" width="112" height="44" rx="8" fill="var(--bg-panel)" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="346" y="152" fontSize="8" fontFamily="monospace" fill="#38BDF8">INDEX</text>
      <text x="346" y="167" fontSize="10" fontFamily="sans-serif" fill="currentColor">Tag Taxonomy</text>
    </svg>
  );
}

function IotTelemetrySvg() {
  return (
    <svg
      viewBox="0 0 480 210"
      className="h-auto w-full text-ink"
      role="img"
      aria-label="IoT hydroponics sensor telemetry loop schematic"
    >
      <polyline
        points="26,158 64,152 102,130 140,142 178,108 216,118 254,96 292,102 330,84 368,94 406,72 454,78"
        fill="none"
        stroke="#9AE62E"
        strokeWidth="2.4"
      />
      <line x1="26" y1="168" x2="454" y2="168" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
      <line x1="26" y1="54" x2="26" y2="168" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />

      <rect x="38" y="24" width="118" height="44" rx="8" fill="var(--bg-panel)" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="48" y="40" fontSize="8" fontFamily="monospace" fill="#38BDF8">PROBE // EC</text>
      <text x="48" y="57" fontSize="12" fontFamily="monospace" fontWeight="600" fill="currentColor">1.8—2.2 mS</text>

      <rect x="180" y="24" width="118" height="44" rx="8" fill="var(--bg-panel)" stroke="#FACC15" strokeWidth="1.5" />
      <text x="190" y="40" fontSize="8" fontFamily="monospace" fill="#FACC15">PROBE // pH</text>
      <text x="190" y="57" fontSize="12" fontFamily="monospace" fontWeight="600" fill="currentColor">5.8—6.3</text>

      <rect x="322" y="24" width="128" height="44" rx="8" fill="#8B5CF6" />
      <text x="332" y="40" fontSize="8" fontFamily="monospace" fill="#9AE62E">MQTT STREAM</text>
      <text x="332" y="57" fontSize="11" fontFamily="monospace" fill="#FFFFFF">ESP32 → BROKER</text>

      <text x="32" y="186" fontSize="8" fontFamily="monospace" fill="var(--ink-muted)">T-00</text>
      <text x="208" y="186" fontSize="8" fontFamily="monospace" fill="var(--ink-secondary)">MEDIAN FILTER WINDOW</text>
      <text x="424" y="186" fontSize="8" fontFamily="monospace" fill="var(--ink-muted)">T-N</text>
    </svg>
  );
}

function AnalyticsMatrixSvg() {
  const rows = [
    [0.2, 0.7, 0.9, 0.4, 0.8, 0.9, 0.3, 0.6],
    [0.5, 0.8, 0.3, 0.7, 0.9, 0.5, 0.8, 0.2],
    [0.1, 0.4, 0.8, 0.9, 0.6, 0.7, 0.4, 0.9],
    [0.6, 0.9, 0.5, 0.2, 0.7, 0.8, 0.9, 0.5],
  ];

  return (
    <svg
      viewBox="0 0 480 210"
      className="h-auto w-full text-ink"
      role="img"
      aria-label="LMS cohort engagement matrix schematic"
    >
      <text x="24" y="34" fontSize="9" fontFamily="monospace" fill="#38BDF8">
        COHORT ENGAGEMENT MATRIX // W01—W08
      </text>
      {rows.map((row, rIdx) =>
        row.map((val, cIdx) => {
          const x = 24 + cIdx * 54;
          const y = 48 + rIdx * 32;
          const fill =
            val >= 0.85
              ? "#9AE62E"
              : val >= 0.65
                ? "#8B5CF6"
                : val >= 0.4
                  ? "#38BDF8"
                  : "var(--bg-panel)";
          return (
            <rect
              key={`${rIdx}-${cIdx}`}
              x={x}
              y={y}
              width="46"
              height="24"
              rx="4"
              fill={fill}
              fillOpacity={val < 0.4 ? 1 : 0.85}
              stroke="var(--border-subtle)"
              strokeWidth="1"
            />
          );
        })
      )}
      <line x1="24" y1="186" x2="450" y2="186" stroke="var(--border-subtle)" strokeWidth="1" />
      <text x="24" y="200" fontSize="8" fontFamily="monospace" fill="var(--ink-secondary)">
        ANONYMIZED EVENT ROLLUP · SUBMISSION CLUSTERS HIGHLIGHTED
      </text>
    </svg>
  );
}

function ProxyGatewaySvg() {
  return (
    <svg
      viewBox="0 0 480 210"
      className="h-auto w-full text-ink"
      role="img"
      aria-label="Rate limiting gateway proxy diagram"
    >
      <path d="M108 105 H176" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
      <path d="M294 105 H364" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
      <path d="M235 142 V176 H364" stroke="#9AE62E" strokeDasharray="4 3" strokeWidth="1.6" fill="none" />

      <rect x="20" y="76" width="88" height="58" rx="8" fill="var(--bg-panel)" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
      <text x="30" y="96" fontSize="8" fontFamily="monospace" fill="#38BDF8">INGRESS</text>
      <text x="30" y="114" fontSize="11" fontFamily="sans-serif" fontWeight="600" fill="currentColor">Client HTTP</text>

      <rect x="176" y="64" width="118" height="78" rx="10" fill="#8B5CF6" />
      <text x="188" y="86" fontSize="8" fontFamily="monospace" fill="#9AE62E">TOKEN BUCKET</text>
      <text x="188" y="106" fontSize="11" fontFamily="sans-serif" fontWeight="700" fill="#FFFFFF">QueryGate</text>
      <text x="188" y="124" fontSize="9" fontFamily="monospace" fill="#E9D5FF">Redis Atomic</text>

      <rect x="364" y="76" width="96" height="58" rx="8" fill="var(--bg-panel)" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
      <text x="374" y="96" fontSize="8" fontFamily="monospace" fill="var(--ink-muted)">UPSTREAM</text>
      <text x="374" y="114" fontSize="11" fontFamily="sans-serif" fontWeight="600" fill="currentColor">Service API</text>

      <rect x="364" y="158" width="96" height="32" rx="6" fill="var(--bg-panel)" stroke="#9AE62E" strokeWidth="1.4" />
      <text x="374" y="178" fontSize="9" fontFamily="monospace" fill="var(--accent-lime-text)">OTEL LOGS</text>
    </svg>
  );
}

function PathfindingGridSvg() {
  const cols = 12;
  const rows = 5;
  const walls = new Set(["2-1", "2-2", "2-3", "5-2", "5-3", "5-4", "8-0", "8-1", "8-2"]);
  const path = new Set(["0-2", "1-2", "1-3", "1-4", "2-4", "3-4", "4-4", "4-1", "3-1", "3-2", "3-3", "5-1", "6-1", "6-2", "6-3", "7-3", "8-3", "9-3", "10-3", "10-2"]);

  return (
    <svg
      viewBox="0 0 480 210"
      className="h-auto w-full text-ink"
      role="img"
      aria-label="Weighted grid pathfinding frontier schematic"
    >
      <text x="24" y="28" fontSize="8" fontFamily="monospace" fill="#38BDF8">
        TOPOLOGY // A* HEURISTIC VS DIJKSTRA FRONTIER
      </text>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const key = `${c}-${r}`;
          const isStart = c === 0 && r === 2;
          const isEnd = c === 10 && r === 2;
          const isWall = walls.has(key);
          const isPath = path.has(key) && !isWall;
          let fill = "var(--bg-panel)";
          if (isWall) fill = "#8B5CF6";
          else if (isStart || isEnd) fill = "#9AE62E";
          else if (isPath) fill = "#38BDF8";

          return (
            <rect
              key={key}
              x={24 + c * 36}
              y={40 + r * 28}
              width="32"
              height="24"
              rx="4"
              fill={fill}
              fillOpacity={isPath ? 0.35 : 1}
              stroke="var(--border-subtle)"
              strokeWidth="1"
            />
          );
        })
      )}
      <text x="24" y="196" fontSize="8" fontFamily="monospace" fill="var(--ink-secondary)">
        [LIME] START/END · [PURPLE] WALL · [CYAN] FRONTIER
      </text>
    </svg>
  );
}
