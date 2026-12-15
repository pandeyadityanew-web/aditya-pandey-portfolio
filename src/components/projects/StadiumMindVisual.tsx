import { Bot, Compass, Siren, Users } from "lucide-react";
import { SignalDot } from "@/components/ui/SignalDot";

const agents = [
  { name: "Ingress Agent", role: "Gate load & queue balance" },
  { name: "Routing Agent", role: "Step-free & multilingual paths" },
  { name: "Dispatch Agent", role: "Emergency response routing" },
];

export function StadiumMindVisual() {
  return (
    <div className="rounded-lg border border-bone/15 bg-ink p-5 sm:p-7">
      {/* Console Top Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-bone/12 pb-4">
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase text-bone">
          <SignalDot live size="xs" />
          <span>STADIUMMIND // OPERATIONS CONSOLE</span>
        </div>
        <span className="rounded border border-signal/40 bg-signal/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-signal">
          SIMULATED TELEMETRY · DEMO SCENARIO
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Stadium Schematic SVG */}
        <div className="rounded-md border border-bone/12 bg-ink-elevated p-4 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase text-fog">
            <span>ARENA BOWL SCHEMATIC // SECTOR ROUTING</span>
            <span>STEP-FREE + INGRESS</span>
          </div>

          <svg
            viewBox="0 0 420 220"
            fill="none"
            className="w-full text-bone"
            role="img"
            aria-label="Illustrative stadium schematic showing gate ingress, step-free navigation route, and emergency dispatch path"
          >
            {/* Outer concourse */}
            <rect
              x="20"
              y="18"
              width="380"
              height="184"
              rx="74"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            {/* Seating bowl */}
            <rect
              x="58"
              y="46"
              width="304"
              height="128"
              rx="48"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            {/* Inner pitch */}
            <rect
              x="116"
              y="76"
              width="188"
              height="68"
              rx="8"
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
            <line
              x1="210"
              y1="76"
              x2="210"
              y2="144"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <circle
              cx="210"
              cy="110"
              r="14"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="1"
            />

            {/* Step-free navigation route */}
            <path
              d="M42 110H92C102 110 106 58 136 58H264"
              stroke="#ECE8DC"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="3 3"
            />
            {/* Emergency dispatch route */}
            <path
              d="M378 110H328C316 110 310 162 280 162H224"
              stroke="#FF4B1F"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Gate & Crowd Markers */}
            <circle cx="42" cy="110" r="5" fill="#ECE8DC" />
            <text
              x="34"
              y="132"
              fill="#8C8A80"
              fontSize="9"
              fontFamily="monospace"
            >
              GATE A
            </text>

            <circle cx="378" cy="110" r="5" fill="#FF4B1F" />
            <text
              x="352"
              y="132"
              fill="#FF4B1F"
              fontSize="9"
              fontFamily="monospace"
            >
              MED-01
            </text>

            {/* Crowd movement nodes */}
            <circle cx="136" cy="58" r="4" fill="#ECE8DC" />
            <circle cx="264" cy="58" r="4" fill="#ECE8DC" />
            <circle cx="224" cy="162" r="4.5" fill="#FF4B1F" />
          </svg>

          <div className="mt-3 flex flex-wrap gap-4 border-t border-bone/10 pt-3 font-mono text-[10px] tracking-[0.1em] uppercase text-fog">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-4 rounded-full bg-bone" />
              Step-Free Fan Route
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-4 rounded-full bg-signal" />
              Emergency Dispatch Path
            </span>
          </div>
        </div>

        {/* Right: Multi-Agent & Workflow Telemetry */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          {/* AI Agent Connections */}
          <div className="rounded-md border border-bone/12 bg-ink-elevated p-4">
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-fog">
              <Bot className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              <span>MULTI-AGENT ORCHESTRATION</span>
            </div>
            <div className="space-y-2.5">
              {agents.map((agent) => (
                <div
                  key={agent.name}
                  className="flex items-center justify-between border-b border-bone/8 pb-2 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="text-xs font-medium text-bone">{agent.name}</p>
                    <p className="font-mono text-[10px] text-fog">
                      {agent.role}
                    </p>
                  </div>
                  <SignalDot size="xs" />
                </div>
              ))}
            </div>
          </div>

          {/* Operational Subsystems */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded border border-bone/12 bg-ink-elevated p-3">
              <Users className="mb-1.5 h-3.5 w-3.5 text-bone/75" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase text-fog">Ingress</p>
              <p className="mt-0.5 text-xs font-medium text-bone">
                Load Sim
              </p>
            </div>
            <div className="rounded border border-bone/12 bg-ink-elevated p-3">
              <Compass className="mb-1.5 h-3.5 w-3.5 text-bone/75" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase text-fog">Routing</p>
              <p className="mt-0.5 text-xs font-medium text-bone">
                Multilingual
              </p>
            </div>
            <div className="rounded border border-signal/35 bg-signal/10 p-3">
              <Siren className="mb-1.5 h-3.5 w-3.5 text-signal" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase text-fog">Incident</p>
              <p className="mt-0.5 text-xs font-medium text-bone">
                Dispatch
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
